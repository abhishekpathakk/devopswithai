import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const SITE_URL = 'https://www.devopswithai.in';

const SUB_ROUTES = [
  '/about',
  '/modernization-lab',
  '/industrial-training',
  '/student-portal',
  '/careers',
  '/case-studies',
  '/privacy-policy',
  '/terms-of-service',
  '/services/app-development',
  '/services/modernization',
  '/services/rapid-mvp',
  '/services/devops-cloud',
  '/services/ai',
  '/services/mlops',
  '/services/dataops',
  '/services/db-migration',
  '/services/cloud-migration',
];

const ALL_ROUTE_DIST_FILES = [
  { route: '/', file: 'index.html' },
  ...SUB_ROUTES.map((route) => ({
    route,
    file: path.join(route.slice(1), 'index.html'),
  })),
];

describe('Challenger Regression Checks (SSR Visibility, Bundle Splitting & Amplify Config)', () => {
  it('SSR HTML for all 18 routes must not hide visible HTML elements with inline opacity:0', () => {
    const violations = [];

    for (const { route, file } of ALL_ROUTE_DIST_FILES) {
      const html = fs.readFileSync(path.join(DIST_DIR, file), 'utf8');
      const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
      assert.ok(mainMatch, `${route}: missing <main>`);

      // Match HTML elements with inline style containing opacity:0 (excluding opacity:0.8 etc.)
      const tagRegex = /<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*style="([^"]*)"[^>]*>/gi;
      let match;
      while ((match = tagRegex.exec(mainMatch[1])) !== null) {
        const tag = match[1].toLowerCase();
        const style = match[2];
        if (/(?:^|;)\s*opacity\s*:\s*0(?:\.0+)?\s*(?:;|$)/i.test(style)) {
          const classMatch = match[0].match(/class="([^"]*)"/i);
          violations.push(`${route} <${tag}${classMatch ? ` class="${classMatch[1]}"` : ''} style="${style}">`);
        }
      }
    }

    assert.equal(
      violations.length,
      0,
      `Found ${violations.length} SSR HTML elements serialized with opacity:0:\n${violations.join('\n')}`
    );
  });

  it('fuse.js is isolated to lazy SearchModal-*.js and excluded from initial chunks and modulepreloads', () => {
    const assetsDir = path.join(DIST_DIR, 'assets');
    const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));

    const searchChunks = jsFiles.filter((f) => f.startsWith('SearchModal-'));
    assert.equal(searchChunks.length, 1, `Expected 1 SearchModal chunk, found ${searchChunks.length}`);

    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(assetsDir, file), 'utf8');
      const hasFuse = /\bFuse\b/.test(content) && content.includes('ignoreLocation');
      if (file.startsWith('SearchModal-')) {
        assert.ok(hasFuse, `${file} should contain Fuse search implementation`);
      } else {
        assert.ok(!hasFuse, `Initial/vendor chunk ${file} must NOT bundle fuse.js`);
      }
    }

    const indexHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
    assert.ok(
      !/SearchModal-[^"']+\.js/i.test(indexHtml),
      'dist/index.html must not preload or eagerly reference SearchModal chunk'
    );
  });

  it('aws/amplify-config.json covers all 17 sub-route 301 trailing-slash redirects and 200 rewrites', () => {
    const cfg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'aws/amplify-config.json'), 'utf8'));
    const rules = cfg.customRules || [];

    for (const route of SUB_ROUTES) {
      const redirectRule = rules.find(
        (r) => r.source === `${route}/` && r.target === route && r.status === '301'
      );
      assert.ok(redirectRule, `Missing 301 trailing-slash rule for ${route}/`);

      const rewriteRule = rules.find(
        (r) => r.source === route && r.target === `${route}/index.html` && r.status === '200'
      );
      assert.ok(rewriteRule, `Missing 200 rewrite rule for ${route}`);
    }
  });
});

const LIVE_ENABLED = process.env.LIVE_AUDIT === '1';

describe('Challenger Live HTTP Edge & Boundary Regression Checks', { skip: !LIVE_ENABLED }, () => {
  it('all 17 trailing-slash sub-routes return 301 to canonical path without redirect loops', async () => {
    const results = await Promise.all(
      SUB_ROUTES.map(async (route) => {
        const res = await fetch(`${SITE_URL}${route}/`, { redirect: 'manual' });
        return { route, status: res.status, location: res.headers.get('location') };
      })
    );

    for (const { route, status, location } of results) {
      assert.equal(status, 301, `Expected 301 for ${route}/, got ${status}`);
      assert.equal(location, route, `Expected Location "${route}" for ${route}/, got "${location}"`);
    }
  });

  it('unknown extensionless and nested routes return HTTP 404 directly (no 301 redirect or 200 soft-404)', async () => {
    const unknownPaths = [
      '/nonexistent-page-xyz',
      '/nonexistent-page-xyz/',
      '/services/nonexistent-xyz',
      '/services/',
      '/services',
      '/about/extra',
      '/assets/nonexistent.js',
    ];

    for (const missingPath of unknownPaths) {
      const res = await fetch(`${SITE_URL}${missingPath}`, { redirect: 'manual' });
      const body = await res.text();
      assert.equal(
        res.status,
        404,
        `Expected direct HTTP 404 for ${missingPath}, got HTTP ${res.status} (Location: ${res.headers.get('location') || 'none'})`
      );
      assert.match(body, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i);
    }
  });
});
