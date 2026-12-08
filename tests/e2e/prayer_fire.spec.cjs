// Alert firing: a due prayer is recorded once in qf_adhan_fired_v1 (no real audio/notification needed).
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');
const QFP = require('../../prayer_schedule.js');

const SETTINGS_KEY = 'qf_adhan_settings_v1';
const FIRED_KEY = 'qf_adhan_fired_v1';
const BERLIN = { id: 'berlin', country: 'de', name: 'Berlin', lat: 52.52, lng: 13.405, tz: 1 };

test('a due prayer fires once and is recorded as fired', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // Start the fake clock 1 second after the next Berlin prayer, so it is inside the grace window.
  const now = Date.now();
  const next = QFP.prayerEntries(BERLIN, now).find((e) => e.ms > now);
  await page.clock.install({ time: new Date(next.ms + 1000) });

  await routeGateFixture(page);
  await page.goto('/index.html', { waitUntil: 'load' });
  await expect(page.locator('#familyLockScreen')).toBeVisible();
  await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [SETTINGS_KEY, {
    v: 1, modes: { fajr: 'notify', dhuhr: 'notify', asr: 'notify', maghrib: 'notify', isha: 'notify' }
  }]);
  await page.reload({ waitUntil: 'load' });
  await unlock(page, TEST_PIN);
  await expect(page.locator('#abnMushaf')).toBeVisible();

  await expect.poll(async () => page.evaluate((k) => localStorage.getItem(k), FIRED_KEY)).not.toBeNull();
  const fired = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), FIRED_KEY);
  expect(Object.keys(fired)).toContain(next.id);

  // Ticking further must not change the recorded time for an already fired prayer.
  const firstStamp = fired[next.id];
  await page.waitForTimeout(2500);
  const again = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), FIRED_KEY);
  expect(again[next.id]).toBe(firstStamp);
  expect(errors).toEqual([]);
});
