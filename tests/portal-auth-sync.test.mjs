import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  hydratePortalState,
  loginStudent,
  signOutStudent,
  signUpStudent,
} from '../src/utils/portalStorage.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
  };
}

describe('Portal Auth -> Navbar Account Bar Sync Regression', () => {
  it('reproduces early dwai-portal-change during signUpStudent and verifies post-signup sync hydrates currentUser', () => {
    const storage = createMemoryStorage();
    const originalWindow = globalThis.window;
    const target = new EventTarget();
    const observedUsersOnEvents = [];

    globalThis.window = {
      dispatchEvent: (evt) => {
        if (evt?.type === 'dwai-portal-change') {
          observedUsersOnEvents.push(hydratePortalState(storage).currentUser?.email ?? null);
        }
        return target.dispatchEvent(evt);
      },
    };

    try {
      const signup = signUpStudent(
        {
          name: 'Sync Regression Tester',
          email: 'sync.tester@devopswithai.in',
          password: 'Password123',
          track: 'Kubernetes & SRE',
        },
        storage,
      );
      assert.equal(signup.ok, true);

      // signUpStudent emits dwai-portal-change inside saveUserProgress BEFORE writeSession,
      // so App.jsx sees null unless handleAuthSuccess dispatches a post-auth dwai-portal-change.
      assert.deepEqual(observedUsersOnEvents, [null]);

      // Simulate StudentPortal.handleAuthSuccess dispatching dwai-portal-change after signUpStudent returns.
      globalThis.window.dispatchEvent(new Event('dwai-portal-change'));
      assert.deepEqual(observedUsersOnEvents, [null, 'sync.tester@devopswithai.in']);

      signOutStudent(storage);
      assert.equal(observedUsersOnEvents.at(-1), null);

      const login = loginStudent('sync.tester@devopswithai.in', 'Password123', storage);
      assert.equal(login.ok, true);
      assert.equal(observedUsersOnEvents.at(-1), 'sync.tester@devopswithai.in');
    } finally {
      if (originalWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = originalWindow;
      }
    }
  });

  it('StudentPortal.handleAuthSuccess dispatches dwai-portal-change and App.jsx listens + keys PortalAccountBar by user id', () => {
    const portalSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/pages/StudentPortal.jsx'), 'utf8');
    const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/App.jsx'), 'utf8');

    const authHandlerMatch = portalSrc.match(
      /const\s+handleAuthSuccess\s*=\s*\([^)]*\)\s*=>\s*\{([\s\S]*?)\n\s*\};/,
    );
    assert.ok(authHandlerMatch, 'Expected handleAuthSuccess in src/pages/StudentPortal.jsx');
    assert.match(
      authHandlerMatch[1],
      /window\.dispatchEvent\(\s*new\s+Event\(\s*['"]dwai-portal-change['"]\s*\)\s*\)/,
      'handleAuthSuccess must dispatch dwai-portal-change so App.jsx mounts PortalAccountBar immediately after signup',
    );

    assert.match(
      appSrc,
      /window\.addEventListener\(\s*['"]dwai-portal-change['"]\s*,\s*syncPortal\s*\)/,
      'App.jsx must listen to dwai-portal-change',
    );
    assert.match(
      appSrc,
      /<PortalAccountBar[\s\S]*?key=\{portalState\.currentUser\.id\}/,
      'App.jsx must key PortalAccountBar by portalState.currentUser.id',
    );
  });
});
