import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
const CHROME_PATH =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SCREENSHOT_DIR =
  process.env.SCREENSHOT_DIR ||
  '/Users/abhishekpathak/.gemini/antigravity/scratch/teamwork_tmp/3394647f-eb29-4902-8d2f-db663317984b/screenshots';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function isUrlReachable(url) {
  try {
    const res = await fetch(url, { redirect: 'manual' });
    return res.status >= 200 && res.status < 500;
  } catch {
    return false;
  }
}

async function startPreviewIfNeeded(baseUrl) {
  if (await isUrlReachable(baseUrl)) {
    return { proc: null, started: false };
  }

  const parsed = new URL(baseUrl);
  const port = parsed.port || '4173';
  const host = parsed.hostname || '127.0.0.1';

  const proc = spawn(
    'npm',
    ['run', 'preview', '--', '--port', port, '--strictPort', '--host', host],
    {
      cwd: REPO_ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32',
    }
  );

  let startupLogs = '';
  proc.stdout.on('data', (chunk) => {
    startupLogs += chunk.toString();
  });
  proc.stderr.on('data', (chunk) => {
    startupLogs += chunk.toString();
  });

  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(
        `vite preview exited early with code ${proc.exitCode}.\nLogs:\n${startupLogs}`
      );
    }
    if (await isUrlReachable(baseUrl)) {
      return { proc, started: true };
    }
    await sleep(250);
  }

  stopProcessTree(proc);
  throw new Error(`Timed out waiting for preview server at ${baseUrl}.\nLogs:\n${startupLogs}`);
}

function stopProcessTree(proc) {
  if (!proc) return;
  try {
    proc.stdout?.destroy();
    proc.stderr?.destroy();
  } catch {
    // Ignore
  }
  if (proc.exitCode !== null) return;
  try {
    if (process.platform !== 'win32' && proc.pid) {
      process.kill(-proc.pid, 'SIGTERM');
    } else {
      proc.kill('SIGTERM');
    }
  } catch {
    try {
      proc.kill('SIGKILL');
    } catch {
      // Ignore already exited process
    }
  }
}

async function waitForExit(proc, timeoutMs = 3000) {
  if (!proc || proc.exitCode !== null) return;
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      try {
        if (process.platform !== 'win32' && proc.pid) {
          process.kill(-proc.pid, 'SIGKILL');
        } else {
          proc.kill('SIGKILL');
        }
      } catch {
        // Ignore
      }
      resolve();
    }, timeoutMs);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function launchChrome(chromePath, userDataDir) {
  if (!fs.existsSync(chromePath)) {
    throw new Error(`Google Chrome binary not found at: ${chromePath}`);
  }

  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-sync',
    '--metrics-recording-only',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ];

  const proc = spawn(chromePath, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: process.platform !== 'win32',
  });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = '';
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Chrome DevTools WS URL.\nStderr:\n${stderrBuf}`));
    }, 15_000);

    proc.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely with code ${code}.\nStderr:\n${stderrBuf}`));
    });

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
  });

  return { proc, browserWsUrl: wsUrl };
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;

      const onOpen = () => {
        ws.removeEventListener('error', onError);
        resolve();
      };
      const onError = (err) => {
        ws.removeEventListener('open', onOpen);
        reject(err instanceof Error ? err : new Error(String(err?.message || err)));
      };

      ws.addEventListener('open', onOpen);
      ws.addEventListener('error', onError);

      ws.addEventListener('message', (event) => {
        const msg = JSON.parse(String(event.data));
        if (typeof msg.id === 'number') {
          const entry = this.pending.get(msg.id);
          if (!entry) return;
          this.pending.delete(msg.id);
          clearTimeout(entry.timer);
          if (msg.error) {
            entry.reject(
              new Error(`CDP error for ${entry.method}: ${msg.error.message} (${msg.error.code})`)
            );
          } else {
            entry.resolve(msg.result || {});
          }
          return;
        }

        if (msg.method) {
          const handlers = this.listeners.get(msg.method);
          if (handlers) {
            for (const handler of handlers) {
              handler(msg.params || {});
            }
          }
        }
      });

      ws.addEventListener('close', () => {
        for (const [id, entry] of this.pending.entries()) {
          clearTimeout(entry.timer);
          entry.reject(new Error(`CDP WebSocket closed while waiting for ${entry.method}`));
          this.pending.delete(id);
        }
      });
    });
  }

  on(method, handler) {
    if (!this.listeners.has(method)) {
      this.listeners.set(method, new Set());
    }
    this.listeners.get(method).add(handler);
    return () => this.listeners.get(method)?.delete(handler);
  }

  send(method, params = {}, timeoutMs = 20_000) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`CDP socket not open when calling ${method}`));
    }

    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout after ${timeoutMs}ms calling ${method}`));
      }, timeoutMs);

      this.pending.set(id, { method, resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async close() {
    if (!this.ws) return;
    if (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING) {
      this.ws.close();
    }
  }
}

class PageDriver {
  constructor(cdp) {
    this.cdp = cdp;
    this.viewport = { width: 1440, height: 900, mobile: false };
    this.consoleErrors = [];
    this.pageExceptions = [];
    this.logErrors = [];
    this.networkFailures = [];
  }

  async init(baseOrigin) {
    this.cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || [])
          .map((arg) => arg.value ?? arg.description ?? JSON.stringify(arg))
          .join(' ');
        this.consoleErrors.push(text || 'console.error');
      }
    });

    this.cdp.on('Runtime.exceptionThrown', (params) => {
      const details = params.exceptionDetails || {};
      const desc =
        details.exception?.description ||
        details.text ||
        JSON.stringify(details);
      this.pageExceptions.push(desc);
    });

    this.cdp.on('Log.entryAdded', (params) => {
      if (params.entry?.level === 'error') {
        this.logErrors.push(`${params.entry.source || 'log'}: ${params.entry.text}`);
      }
    });

    this.cdp.on('Network.loadingFailed', (params) => {
      if (!params.canceled) {
        this.networkFailures.push(
          `loadingFailed (${params.type || 'unknown'}): ${params.errorText || 'unknown error'}`
        );
      }
    });

    this.cdp.on('Network.responseReceived', (params) => {
      const { url, status } = params.response || {};
      if (status >= 400 && typeof url === 'string' && url.startsWith(baseOrigin)) {
        this.networkFailures.push(`HTTP ${status} for ${url}`);
      }
    });

    await this.cdp.send('Page.enable');
    await this.cdp.send('Runtime.enable');
    await this.cdp.send('DOM.enable');
    await this.cdp.send('Network.enable');
    await this.cdp.send('Log.enable');
    await this.setViewport(1440, 900, false);
  }

  async setViewport(width, height, mobile = false) {
    this.viewport = { width, height, mobile };
    await this.cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: mobile ? 2 : 1,
      mobile,
    });
    await this.waitForPaint();
  }

  async evaluate(expression) {
    const res = await this.cdp.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      const errText =
        res.exceptionDetails.exception?.description ||
        res.exceptionDetails.text ||
        'Runtime evaluation exception';
      throw new Error(`Page evaluate error: ${errText}`);
    }
    return res.result?.value;
  }

  async waitForPaint() {
    await this.evaluate(`
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      })
    `);
  }

  async waitForFontsAndPaint() {
    await this.evaluate(`
      (async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      })()
    `);
  }

  async goto(url) {
    const loadPromise = new Promise((resolve) => {
      const off = this.cdp.on('Page.loadEventFired', () => {
        off();
        resolve();
      });
      setTimeout(() => {
        off();
        resolve();
      }, 15_000);
    });
    await this.cdp.send('Page.navigate', { url });
    await loadPromise;
    await this.waitForSelector('#root > .app');
    await this.waitForFontsAndPaint();
  }

  async reload() {
    const loadPromise = new Promise((resolve) => {
      const off = this.cdp.on('Page.loadEventFired', () => {
        off();
        resolve();
      });
      setTimeout(() => {
        off();
        resolve();
      }, 15_000);
    });
    await this.cdp.send('Page.reload', { ignoreCache: false });
    await loadPromise;
    await this.waitForSelector('#root > .app');
    await this.waitForFontsAndPaint();
  }

  async waitFor(fnString, args = [], { timeoutMs = 10_000, label = 'condition' } = {}) {
    const deadline = Date.now() + timeoutMs;
    const serializedArgs = JSON.stringify(args);
    while (Date.now() < deadline) {
      const matched = await this.evaluate(`(${fnString})(...${serializedArgs})`);
      if (matched) return matched;
      await sleep(100);
    }
    throw new Error(`Timed out after ${timeoutMs}ms waiting for ${label}`);
  }

  async waitForSelector(selector, { timeoutMs = 10_000 } = {}) {
    return this.waitFor(
      `(sel) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      }`,
      [selector],
      { timeoutMs, label: `visible selector "${selector}"` }
    );
  }

  async waitForDetached(selector, { timeoutMs = 10_000 } = {}) {
    return this.waitFor(
      `(sel) => !document.querySelector(sel)`,
      [selector],
      { timeoutMs, label: `detachment of "${selector}"` }
    );
  }

  async click(selector) {
    await this.waitForSelector(selector);
    const point = await this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      })()
    `);
    assert.ok(point, `Expected clickable element for ${selector}`);
    await this.waitForPaint();

    const updatedPoint = await this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      })()
    `);
    const target = updatedPoint || point;

    await this.cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: target.x,
      y: target.y,
    });
    await this.cdp.send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: target.x,
      y: target.y,
      button: 'left',
      clickCount: 1,
    });
    await this.cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: target.x,
      y: target.y,
      button: 'left',
      clickCount: 1,
    });
    await this.waitForPaint();
  }

  async fill(selector, value) {
    await this.waitForSelector(selector);
    const ok = await this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return false;
        el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
        el.focus();
        const proto = el.tagName === 'TEXTAREA'
          ? HTMLTextAreaElement.prototype
          : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        if (setter) {
          setter.call(el, ${JSON.stringify(value)});
        } else {
          el.value = ${JSON.stringify(value)};
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        return el.value === ${JSON.stringify(value)};
      })()
    `);
    assert.ok(ok, `Failed to fill ${selector}`);
    await this.waitForPaint();
  }

  async select(selector, preferredValue) {
    await this.waitForSelector(selector);
    const chosen = await this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        const options = Array.from(el.options || []);
        const match = options.find((opt) => opt.value === ${JSON.stringify(preferredValue)})
          || options.find((opt) => opt.value && !opt.disabled)
          || options[0];
        if (!match) return null;
        const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')?.set;
        if (setter) {
          setter.call(el, match.value);
        } else {
          el.value = match.value;
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        return el.value;
      })()
    `);
    assert.ok(chosen, `Failed to select option in ${selector}`);
    await this.waitForPaint();
    return chosen;
  }

  async textContent(selector) {
    return this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        return el ? el.textContent : null;
      })()
    `);
  }

  async getAttribute(selector, attr) {
    return this.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        return el ? el.getAttribute(${JSON.stringify(attr)}) : null;
      })()
    `);
  }

  async assertNoHorizontalOverflow(contextLabel) {
    const dims = await this.evaluate(`
      (() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }))()
    `);
    assert.ok(
      dims.scrollWidth <= dims.innerWidth,
      `Horizontal overflow detected (${contextLabel}, viewport ${this.viewport.width}x${this.viewport.height}): scrollWidth=${dims.scrollWidth} > innerWidth=${dims.innerWidth}`
    );
  }

  async assertNoRightEdgeClipping(contextLabel) {
    const violations = await this.evaluate(`
      (() => {
        const innerWidth = window.innerWidth;
        const selectors = [
          '.portal-section',
          '.portal-k8s-locked-blueprint',
          '.portal-table-scroll',
          '.portal-mono-tag',
        ];
        const found = [];
        for (const sel of selectors) {
          for (const el of document.querySelectorAll(sel)) {
            if (sel === '.portal-mono-tag' && el.closest('.portal-table-scroll')) continue;
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) continue;
            if (rect.right > innerWidth) {
              found.push({
                selector: sel,
                className: el.className,
                text: (el.textContent || '').trim().slice(0, 60),
                right: rect.right,
                innerWidth,
              });
            }
          }
        }
        return found;
      })()
    `);
    assert.deepEqual(
      violations,
      [],
      `Right-edge clipping detected (${contextLabel}, viewport ${this.viewport.width}x${this.viewport.height}): ${JSON.stringify(violations)}`
    );
  }

  async assertSingleH1InMain(contextLabel) {
    const info = await this.evaluate(`
      (() => {
        const main = document.querySelector('main');
        const h1s = Array.from(document.querySelectorAll('h1'));
        const mainHeadings = main ? Array.from(main.querySelectorAll('h1, h2, h3, h4, h5, h6')) : [];
        return {
          hasMain: Boolean(main),
          h1Count: h1s.length,
          firstMainHeadingTag: mainHeadings[0]?.tagName || null,
          h1Text: h1s[0]?.textContent?.trim() || '',
        };
      })()
    `);
    assert.equal(info.hasMain, true, `${contextLabel}: <main> must exist`);
    assert.equal(info.h1Count, 1, `${contextLabel}: expected exactly 1 <h1>, got ${info.h1Count}`);
    assert.equal(
      info.firstMainHeadingTag,
      'H1',
      `${contextLabel}: first heading in <main> must be H1, got ${info.firstMainHeadingTag}`
    );
    assert.ok(info.h1Text.length > 0, `${contextLabel}: <h1> text must be non-empty`);
  }

  async captureScreenshot(filename, { fullPage = true } = {}) {
    if (fullPage) {
      await this.evaluate(`window.scrollTo({ top: 0, left: 0, behavior: 'instant' })`);
      await this.waitForPaint();
    }
    await this.waitForFontsAndPaint();
    const outPath = path.join(SCREENSHOT_DIR, filename);

    let params = { format: 'png' };
    if (fullPage) {
      const metrics = await this.cdp.send('Page.getLayoutMetrics');
      const contentHeight = Math.max(
        this.viewport.height,
        Math.ceil(metrics.cssContentSize?.height || this.viewport.height)
      );
      params = {
        format: 'png',
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: this.viewport.width,
          height: Math.min(contentHeight, 24_000),
          scale: 1,
        },
      };
    }

    const { data } = await this.cdp.send('Page.captureScreenshot', params, 30_000);
    fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
    return outPath;
  }

  assertZeroErrors() {
    assert.deepEqual(
      this.consoleErrors,
      [],
      `Expected zero console.error calls, saw: ${JSON.stringify(this.consoleErrors)}`
    );
    assert.deepEqual(
      this.pageExceptions,
      [],
      `Expected zero uncaught page exceptions, saw: ${JSON.stringify(this.pageExceptions)}`
    );
    assert.deepEqual(
      this.logErrors,
      [],
      `Expected zero browser log errors, saw: ${JSON.stringify(this.logErrors)}`
    );
    assert.deepEqual(
      this.networkFailures,
      [],
      `Expected zero network failures, saw: ${JSON.stringify(this.networkFailures)}`
    );
  }
}

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dwai-chrome-e2e-'));

  let previewHandle = { proc: null, started: false };
  let chromeProc = null;
  let browserCdp = null;
  let pageCdp = null;

  const screenshots = [];

  try {
    previewHandle = await startPreviewIfNeeded(BASE_URL);
    const baseOrigin = new URL(BASE_URL).origin;

    const chrome = await launchChrome(CHROME_PATH, userDataDir);
    chromeProc = chrome.proc;

    browserCdp = new CdpClient(chrome.browserWsUrl);
    await browserCdp.connect();

    const { targetId } = await browserCdp.send('Target.createTarget', { url: 'about:blank' });
    const parsedBrowserWs = new URL(chrome.browserWsUrl);
    const pageWsUrl = `ws://${parsedBrowserWs.host}/devtools/page/${targetId}`;

    pageCdp = new CdpClient(pageWsUrl);
    await pageCdp.connect();

    const page = new PageDriver(pageCdp);
    await page.init(baseOrigin);

    // 1. Home -> /student-portal navigation & Logged-out Auth Gate
    await page.goto(`${BASE_URL}/`);
    await page.assertSingleH1InMain('Home /');
    await page.assertNoHorizontalOverflow('Home / desktop');

    await page.click('nav[aria-label="Primary"] a[href="/student-portal"]');
    await page.waitForSelector('[data-testid="portal-auth-gate"]');

    const pathname = await page.evaluate('window.location.pathname');
    assert.equal(pathname, '/student-portal', 'Should navigate to /student-portal');
    await page.assertSingleH1InMain('/student-portal logged-out');
    await page.assertNoHorizontalOverflow('/student-portal logged-out desktop');
    screenshots.push(await page.captureScreenshot('portal-logged-out.png', { fullPage: true }));

    // 2. Sign Up New User
    const uniqueSuffix = Date.now();
    const studentName = 'Aarav Mehta E2E';
    const studentEmail = `aarav.e2e.${uniqueSuffix}@devopswithai.in`;
    const studentPassword = `DevOpsPass#${uniqueSuffix}`;

    await page.click('[data-testid="auth-tab-signup"]');
    await page.fill('[data-testid="auth-name-input"]', studentName);
    await page.fill('[data-testid="auth-email-input"]', studentEmail);
    await page.fill('[data-testid="auth-password-input"]', studentPassword);
    await page.select('[data-testid="auth-track-select"]', 'Kubernetes & SRE');
    await page.click('[data-testid="auth-submit-btn"]');

    await page.waitForSelector('[data-testid="portal-authenticated-view"]');
    await page.waitForDetached('[data-testid="portal-auth-gate"]');
    await page.assertSingleH1InMain('/student-portal authenticated');

    const userBarText = await page.textContent('[data-testid="portal-user-bar"]');
    assert.ok(
      userBarText && userBarText.includes(studentName),
      `Expected portal-user-bar to include "${studentName}", got "${userBarText}"`
    );

    // Verify populated datasets: Leaderboard, Questions, Crack Plan, Locked K8s Lab
    await page.waitForSelector('[data-testid="portal-leaderboard"]');
    await page.waitForSelector('[data-testid="leaderboard-row-you"]');
    const leaderboardCounts = await page.evaluate(`
      (() => {
        const table = document.querySelector('[data-testid="portal-leaderboard"]');
        const rows = table ? table.querySelectorAll('tbody tr, [data-testid^="leaderboard-row-"]') : [];
        const youRow = document.querySelector('[data-testid="leaderboard-row-you"]');
        return {
          rowCount: rows.length,
          youText: youRow ? youRow.textContent : '',
        };
      })()
    `);
    assert.ok(
      leaderboardCounts.rowCount >= 5,
      `Expected populated leaderboard (>= 5 rows), got ${leaderboardCounts.rowCount}`
    );
    assert.ok(
      leaderboardCounts.youText.includes(studentName) ||
        /you/i.test(leaderboardCounts.youText),
      `Expected leaderboard-row-you to represent current student, got "${leaderboardCounts.youText}"`
    );

    await page.waitForSelector('[data-testid="questions-search-input"]');
    const questionIds = await page.evaluate(`
      Array.from(document.querySelectorAll('[data-testid^="question-item-"]'))
        .map((el) => el.getAttribute('data-testid'))
    `);
    assert.ok(
      questionIds.length >= 10,
      `Expected populated interview questions (>= 10), got ${questionIds.length}`
    );

    await page.waitForSelector('[data-testid="crack-plan-readiness"]');
    const milestoneIds = await page.evaluate(`
      Array.from(document.querySelectorAll('[data-testid^="milestone-toggle-"]'))
        .map((el) => el.getAttribute('data-testid'))
    `);
    assert.ok(
      milestoneIds.length >= 4,
      `Expected crack plan milestones (>= 4 visible in active phase), got ${milestoneIds.length}`
    );

    await page.waitForSelector('[data-testid="k8s-lab-section"]');
    const initialK8sState = await page.getAttribute('[data-testid="k8s-lab-section"]', 'data-k8s-state');
    assert.equal(initialK8sState, 'locked', 'New user K8s lab must start locked');
    const lockedK8sText = await page.textContent('[data-testid="k8s-lab-section"]');
    assert.ok(
      /Pay\s+₹2,000/i.test(lockedK8sText || ''),
      `Expected locked K8s lab prompt to mention "Pay ₹2,000", got "${lockedK8sText}"`
    );
    await page.waitForSelector('[data-testid="k8s-activate-btn"]');

    await page.assertNoHorizontalOverflow('/student-portal authenticated locked desktop');
    screenshots.push(
      await page.captureScreenshot('portal-logged-in-locked.png', { fullPage: true })
    );

    // 3. Mobile Viewport (390x844) Locked Check & Screenshot
    await page.setViewport(390, 844, true);
    await page.assertNoHorizontalOverflow('/student-portal authenticated locked mobile');
    await page.assertNoRightEdgeClipping('/student-portal authenticated locked mobile');
    screenshots.push(await page.captureScreenshot('portal-mobile-locked.png', { fullPage: true }));
    await page.setViewport(1440, 900, false);

    // 4. Toggle Crack Plan Milestone & Mark Question Practiced + Reload Persistence
    const readinessBefore = (await page.textContent('[data-testid="crack-plan-readiness"]'))?.trim();
    const firstMilestoneTestId = milestoneIds[0];
    await page.click(`[data-testid="${firstMilestoneTestId}"]`);

    await page.waitFor(
      `(prev) => {
        const el = document.querySelector('[data-testid="crack-plan-readiness"]');
        return el && el.textContent.trim() !== prev;
      }`,
      [readinessBefore],
      { label: 'crack-plan-readiness update after milestone toggle' }
    );

    const firstQuestionTestId = questionIds[0];
    await page.click(`[data-testid="${firstQuestionTestId}"]`);
    const practicedBefore = await page.evaluate(`
      (() => {
        const btn = document.querySelector('[data-testid="question-practiced-btn"]');
        return btn ? { pressed: btn.getAttribute('aria-pressed'), text: btn.textContent?.trim() } : null;
      })()
    `);
    await page.click('[data-testid="question-practiced-btn"]');
    await page.waitFor(
      `(before) => {
        const btn = document.querySelector('[data-testid="question-practiced-btn"]');
        if (!btn) return false;
        const pressed = btn.getAttribute('aria-pressed');
        const text = btn.textContent?.trim();
        return pressed === 'true' || (before && text !== before.text);
      }`,
      [practicedBefore],
      { label: 'question-practiced-btn state change' }
    );

    const readinessAfterToggle = (
      await page.textContent('[data-testid="crack-plan-readiness"]')
    )?.trim();

    // Reload and verify persistence
    await page.reload();
    await page.waitForSelector('[data-testid="portal-authenticated-view"]');
    const userBarAfterReload = await page.textContent('[data-testid="portal-user-bar"]');
    assert.ok(
      userBarAfterReload?.includes(studentName),
      'Student should remain logged in after page reload'
    );

    const readinessAfterReload = (
      await page.textContent('[data-testid="crack-plan-readiness"]')
    )?.trim();
    assert.equal(
      readinessAfterReload,
      readinessAfterToggle,
      'Crack-plan readiness must persist across reload'
    );

    const milestoneCheckedAfterReload = await page.evaluate(`
      (() => {
        const el = document.querySelector(${JSON.stringify(`[data-testid="${firstMilestoneTestId}"]`)});
        if (!el) return false;
        if (el.type === 'checkbox') return Boolean(el.checked);
        return el.getAttribute('aria-pressed') === 'true' ||
          el.getAttribute('aria-checked') === 'true' ||
          el.dataset.completed === 'true';
      })()
    `);
    assert.equal(
      milestoneCheckedAfterReload,
      true,
      `Milestone ${firstMilestoneTestId} must remain toggled after reload`
    );

    await page.click(`[data-testid="${firstQuestionTestId}"]`);
    const practicedAfterReload = await page.evaluate(`
      (() => {
        const btn = document.querySelector('[data-testid="question-practiced-btn"]');
        if (!btn) return false;
        return btn.getAttribute('aria-pressed') === 'true' ||
          btn.dataset.active === 'true' ||
          (/practiced/i.test(btn.textContent || '') && !/mark/i.test(btn.textContent || ''));
      })()
    `);
    assert.equal(
      practicedAfterReload,
      true,
      `Practiced state on ${firstQuestionTestId} must persist after reload`
    );

    // 5. Payment is a manual UPI link; the lab stays locked in-app.
    const activateButton = '[data-testid="k8s-activate-btn"]';
    await page.waitForSelector(activateButton);
    assert.equal(
      await page.evaluate(`document.querySelector(${JSON.stringify(activateButton)})?.getAttribute('href')?.startsWith('upi://pay?') === true`),
      true,
      'K8s activation must be a UPI payment link, not an in-app unlock'
    );
    assert.equal(await page.getAttribute('[data-testid="k8s-lab-section"]', 'data-k8s-state'), 'locked');
    const paymentNotice = await page.textContent('[data-testid="k8s-lab-section"]');
    assert.ok(paymentNotice?.includes('email your UTR'));
    await page.assertNoHorizontalOverflow('/student-portal k8s locked desktop');
    screenshots.push(await page.captureScreenshot('portal-k8s-payment-pending.png', { fullPage: true }));

    await page.setViewport(390, 844, true);
    await page.assertNoHorizontalOverflow('/student-portal k8s locked mobile');
    await page.assertNoRightEdgeClipping('/student-portal k8s locked mobile');
    screenshots.push(await page.captureScreenshot('portal-mobile-k8s-locked.png', { fullPage: true }));
    await page.setViewport(1440, 900, false);

    await page.reload();
    await page.waitForSelector('[data-testid="portal-authenticated-view"]');
    assert.equal(
      await page.getAttribute('[data-testid="k8s-lab-section"]', 'data-k8s-state'),
      'locked',
      'K8s lab must stay locked after reload until payment is integrated'
    );

    // 8. Sign Out (now inside the navbar avatar menu), Invalid Login Rejection, and Returning Login Restoration
    await page.click('[data-testid="portal-avatar-btn"]');
    await page.click('[data-testid="portal-signout-btn"]');
    await page.waitForSelector('[data-testid="portal-auth-gate"]');

    await page.reload();
    await page.waitForSelector('[data-testid="portal-auth-gate"]');
    await page.click('[data-testid="auth-tab-login"]');

    await page.fill('[data-testid="auth-email-input"]', studentEmail);
    await page.fill('[data-testid="auth-password-input"]', 'WrongPassword#999');
    await page.click('[data-testid="auth-submit-btn"]');
    await page.waitForSelector('[data-testid="auth-error"]');
    const authErrorText = await page.textContent('[data-testid="auth-error"]');
    assert.ok(
      authErrorText && authErrorText.trim().length > 0,
      'Invalid password must display an error banner'
    );
    await page.waitForSelector('[data-testid="portal-auth-gate"]');

    // Valid returning login
    await page.fill('[data-testid="auth-email-input"]', studentEmail);
    await page.fill('[data-testid="auth-password-input"]', studentPassword);
    await page.click('[data-testid="auth-submit-btn"]');
    await page.waitForSelector('[data-testid="portal-authenticated-view"]');

    const userBarRelogin = await page.textContent('[data-testid="portal-user-bar"]');
    assert.ok(
      userBarRelogin?.includes(studentName),
      `Expected user name "${studentName}" restored after login`
    );

    const readinessRelogin = (
      await page.textContent('[data-testid="crack-plan-readiness"]')
    )?.trim();
    assert.equal(
      readinessRelogin,
      readinessAfterToggle,
      'Crack-plan progress must be restored after logout -> login'
    );

    await page.click(`[data-testid="${firstQuestionTestId}"]`);
    const practicedRelogin = await page.evaluate(`
      (() => {
        const btn = document.querySelector('[data-testid="question-practiced-btn"]');
        if (!btn) return false;
        return btn.getAttribute('aria-pressed') === 'true' ||
          btn.dataset.active === 'true' ||
          (/practiced/i.test(btn.textContent || '') && !/mark/i.test(btn.textContent || ''));
      })()
    `);
    assert.equal(
      practicedRelogin,
      true,
      'Practiced question state must be restored after logout -> login'
    );

    const k8sStateRelogin = await page.getAttribute(
      '[data-testid="k8s-lab-section"]',
      'data-k8s-state'
    );
    assert.equal(
      k8sStateRelogin,
      'locked',
      'K8s lab must remain locked after logout -> login'
    );

    // Exercise section focus tabs cleanly
    for (const tabId of [
      'portal-tab-leaderboard',
      'portal-tab-questions',
      'portal-tab-crack-plan',
      'portal-tab-k8s-lab',
      'portal-tab-all',
    ]) {
      await page.click(`[data-testid="${tabId}"]`);
    }
    await page.waitForSelector('[data-testid="portal-leaderboard"]');
    await page.waitForSelector('[data-testid="k8s-lab-section"]');

    // 9. Regression Check: Tablet navbar non-clipping & single-line links (769x844, 961x844)
    for (const tabletWidth of [769, 961]) {
      await page.setViewport(tabletWidth, 844, false);
      await page.assertNoHorizontalOverflow(`/student-portal tablet ${tabletWidth}x844`);
      const navMetrics = await page.evaluate(`
        (() => {
          const cta = document.querySelector('.navbar .nav-links .btn-primary');
          const links = Array.from(document.querySelectorAll('.navbar .nav-links .nav-link'));
          return {
            innerWidth: window.innerWidth,
            ctaRight: cta ? cta.getBoundingClientRect().right : null,
            links: links.map((el) => ({
              text: el.textContent?.trim(),
              height: el.getBoundingClientRect().height,
              right: el.getBoundingClientRect().right,
            })),
          };
        })()
      `);
      assert.ok(
        navMetrics.ctaRight !== null && navMetrics.ctaRight <= navMetrics.innerWidth,
        `Tablet ${tabletWidth}px: header CTA right (${navMetrics.ctaRight}) must be <= innerWidth (${navMetrics.innerWidth})`
      );
      assert.ok(navMetrics.links.length > 0, `Tablet ${tabletWidth}px: expected header .nav-link items`);
      for (const link of navMetrics.links) {
        assert.ok(
          link.height <= 32,
          `Tablet ${tabletWidth}px: nav link "${link.text}" wrapped onto multiple lines (height=${link.height}px > 32px)`
        );
      }
    }
    await page.setViewport(1440, 900, false);

    // 10. Regression Check: PortalQuestionsBank filter-synced inspector & empty Reset Filters
    await page.click('[data-testid="question-item-q-aws-eks-502"]');
    const eksInspectorText = await page.textContent('.portal-question-inspector');
    assert.ok(
      eksInspectorText && /Amazon \(AWS\)|EKS/i.test(eksInspectorText),
      'Expected initial inspector to display q-aws-eks-502'
    );

    await page.select('select[aria-label="Filter by topic"]', 'MLOps & GenAI');
    await page.waitFor(
      `() => {
        const text = document.querySelector('.portal-question-inspector')?.textContent || '';
        return text.includes('MLOps & GenAI') && !text.includes('Amazon (AWS)');
      }`,
      [],
      { label: 'inspector sync to MLOps & GenAI topic filter' }
    );

    await page.fill('[data-testid="questions-search-input"]', 'no-such-question-xyz');
    await page.waitFor(
      `() => {
        const text = document.querySelector('.portal-question-inspector')?.textContent || '';
        return !text.includes('MLOps & GenAI') && text.includes('Reset Filters');
      }`,
      [],
      { label: 'inspector clears stale question and shows Reset Filters' }
    );

    await page.click('.portal-question-inspector button');
    await page.waitFor(
      `() => {
        const input = document.querySelector('[data-testid="questions-search-input"]');
        const items = document.querySelectorAll('[data-testid^="question-item-"]');
        return input && input.value === '' && items.length >= 10;
      }`,
      [],
      { label: 'Reset Filters restores full question list' }
    );

    page.assertZeroErrors();

    console.log('PASS: Student Portal E2E & Screenshot Verification');
    console.log(`Base URL: ${BASE_URL}`);
    console.log(`Screenshots (${screenshots.length}):`);
    for (const file of screenshots) {
      console.log(`  - ${file}`);
    }
  } finally {
    await browserCdp?.send('Browser.close').catch(() => {});
    await pageCdp?.close().catch(() => {});
    await browserCdp?.close().catch(() => {});
    stopProcessTree(chromeProc);
    await waitForExit(chromeProc, 3000);
    if (previewHandle.started) {
      stopProcessTree(previewHandle.proc);
      await waitForExit(previewHandle.proc, 3000);
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // Best-effort temp profile cleanup
    }
  }
}

run().catch((err) => {
  console.error('FAIL: Student Portal E2E verification failed');
  console.error(err);
  process.exitCode = 1;
});
