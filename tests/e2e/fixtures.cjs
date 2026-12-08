// E2E fixtures. The access gate is overridden in the browser with a TEST-ONLY
// PIN and salt, so the real access code never appears in the repo or in tests.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const TEST_PIN = '135792468';           // test fixture only (9 digits = PIN_LENGTH)
const TEST_SALT = 'qf_e2e_fixture_salt_v1';
const ROUNDS = 5000;

function sha256(buf) { return crypto.createHash('sha256').update(buf).digest(); }

function deriveToken() {
  let cur = Buffer.from(TEST_SALT + ':' + TEST_PIN, 'ascii');
  for (let i = 0; i < ROUNDS; i++) cur = sha256(cur);
  return cur.toString('hex');
}
const TOKEN = deriveToken();
const VERIFIER = sha256(Buffer.from('session_v2:' + TOKEN, 'ascii')).toString('hex');

// Replace the two gate constants in app.js for the duration of a test.
function gateOverrideBody(body) {
  return body
    .replace(/^const PIN_SALT = '[^']*';/m, `const PIN_SALT = '${TEST_SALT}';`)
    .replace(/^const EXPECTED_SESSION_HASH = '[^']*';/m, `const EXPECTED_SESSION_HASH = '${VERIFIER}';`);
}

async function routeGateFixture(page) {
  await page.route(/\/app\.js(\?.*)?$/, async (route) => {
    const res = await route.fetch();
    const body = await res.text();
    await route.fulfill({ response: res, body: gateOverrideBody(body), headers: { ...res.headers(), 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' } });
  });
}

async function unlock(page, pin = TEST_PIN) {
  for (const d of pin) await page.locator(`button.lock-key:text-is("${d}")`).click();
}

module.exports = { TEST_PIN, TOKEN, routeGateFixture, unlock };
