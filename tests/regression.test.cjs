// Static + unit regression checks. Run: node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const exists = (f) => fs.existsSync(path.join(ROOT, f));

test('build version is aligned across build.json, index.html and sw.js', () => {
  const build = JSON.parse(read('build.json')).v;
  const appBuild = /window\.APP_BUILD\s*=\s*'([^']+)'/.exec(read('index.html'))[1];
  const cache = /const CACHE_NAME\s*=\s*'[^']*-(v3_r\d+)'/.exec(read('sw.js'))[1];
  assert.equal(appBuild, build);
  assert.equal(cache, build);
});

test('every local script referenced by index.html exists', () => {
  const html = read('index.html');
  const srcs = [...html.matchAll(/<script[^>]+src="([^"?]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
  const missing = srcs.filter((s) => !/^https?:/.test(s) && !exists(s));
  assert.deepEqual(missing, []);
});

test('every local precache asset in sw.js exists', () => {
  const sw = read('sw.js');
  const block = /PRECACHE_ASSETS\s*=\s*\[([\s\S]*?)\];/.exec(sw)[1];
  const files = [...block.matchAll(/'\.\/([^'?]+)/g)].map((m) => m[1]);
  assert.ok(files.length > 10);
  assert.deepEqual(files.filter((f) => !exists(f)), []);
});

test('no stale self-heal copy remains in pwa_installer.js', () => {
  assert.doesNotMatch(read('pwa_installer.js'), /build\.json/);
});

test('JS files parse', () => {
  for (const f of ['sw.js', 'pwa_installer.js', 'v3_enhancements.js', 'app.js', 'app_v4_master_overhaul.js']) {
    assert.doesNotThrow(() => new vm.Script(read(f), { filename: f }), f);
  }
});

test('Escape handler is registered even when the document is already parsed', () => {
  const keyHandlers = [];
  const doc = {
    readyState: 'complete',
    body: { classList: { contains: () => false } },
    activeElement: null,
    addEventListener(type, fn) { if (type === 'keydown') keyHandlers.push(fn); },
    getElementById: () => null,
  };
  let backCalls = 0;
  const win = {
    handleAppBackNavigation: () => { backCalls++; },
    addEventListener() {},
  };
  const ctx = { window: win, document: doc, localStorage: { getItem: () => null, setItem() {} }, console };
  vm.createContext(ctx);
  vm.runInContext(read('v3_enhancements.js'), ctx);
  assert.equal(keyHandlers.length, 1);
  let prevented = false;
  keyHandlers[0]({ key: 'Escape', preventDefault() { prevented = true; } });
  assert.equal(backCalls, 1);
  assert.equal(prevented, true);
  keyHandlers[0]({ key: 'a', preventDefault() {} });
  assert.equal(backCalls, 1);
});

test('handleAppBackNavigation is defined exactly once (app_v4_master_overhaul.js)', () => {
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.js') && !f.includes('data') && !f.startsWith('tafsir_nami'));
  const defs = [];
  for (const f of files) {
    const src = read(f);
    const n = (src.match(/function\s+handleAppBackNavigation\s*\(|window\.handleAppBackNavigation\s*=\s*(?:async\s+)?(?:function\b|\()/g) || []).length;
    if (n) defs.push(`${f}:${n}`);
  }
  assert.deepEqual(defs, ['app_v4_master_overhaul.js:1']);
});

test('Tafsir hub back handling is a registered pre-hook, not a second handler', () => {
  assert.match(read('tafsir_hub.js'), /window\.qfBackHooks\.push\(qkBackHook\)/);
  assert.match(read('app_v4_master_overhaul.js'), /window\.qfBackHooks \|\| \[\]/);
});
