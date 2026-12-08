// Prayer alert settings: persistence across reloads (test fixture code only).
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

const SETTINGS_KEY = 'qf_adhan_settings_v1';

async function openUnlocked(page) {
  await routeGateFixture(page);
  await page.goto('/index.html', { waitUntil: 'load' });
  await expect(page.locator('#familyLockScreen')).toBeVisible();
  await unlock(page, TEST_PIN);
  await expect(page.locator('#abnMushaf')).toBeVisible();
}

test.describe('prayer alert settings', () => {
  test('per-prayer mode persists under qf_adhan_settings_v1 across reload', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#ptSettingsTriggerBtn').click();
    const select = page.locator('select[onchange*="setPrayerAlertMode(\'fajr\'"]');
    await expect(select).toBeVisible();
    await select.selectOption('notify');

    const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), SETTINGS_KEY);
    expect(stored.modes.fajr).toBe('notify');
    expect(stored.modes.isha).toBe('off');

    await page.reload({ waitUntil: 'load' });
    // The stored session token normally skips the keypad; unlock only if it is still shown.
    if (await page.locator('#familyLockScreen').isVisible()) await unlock(page, TEST_PIN);
    await expect(page.locator('#abnMushaf')).toBeVisible();
    await page.locator('#ptSettingsTriggerBtn').click();
    await expect(page.locator('select[onchange*="setPrayerAlertMode(\'fajr\'"]')).toHaveValue('notify');
  });

  test('corrupt stored settings fall back to defaults without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });
    await page.evaluate((k) => localStorage.setItem(k, '{not json'), SETTINGS_KEY);
    await page.reload({ waitUntil: 'load' });
    await unlock(page, TEST_PIN);
    await expect(page.locator('#abnMushaf')).toBeVisible();
    await page.locator('#ptSettingsTriggerBtn').click();
    await expect(page.locator('select[onchange*="setPrayerAlertMode(\'fajr\'"]')).toHaveValue('off');
    expect(errors).toEqual([]);
  });
});
