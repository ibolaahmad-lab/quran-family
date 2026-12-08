// Headless smoke tests. Run at 360 / 768 / 1280 px via playwright.config.cjs projects.
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

const WRONG_PIN = '000000000';

async function openApp(page) {
  await routeGateFixture(page);
  await page.goto('/index.html', { waitUntil: 'load' });
  await expect(page.locator('#familyLockScreen')).toBeVisible();
}

async function openUnlocked(page) {
  await openApp(page);
  await unlock(page, TEST_PIN);
  await expect(page.locator('body')).not.toHaveClass(/app-locked/);
  await expect(page.locator('#abnMushaf')).toBeVisible();
}

test.describe('smoke', () => {
  test('app loads without console or page errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await openUnlocked(page);
    await page.waitForTimeout(1000);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('gate rejects a wrong code and accepts the fixture code', async ({ page }) => {
    await openApp(page);
    await unlock(page, WRONG_PIN);
    await expect(page.locator('#lockErrorMsg')).toBeVisible();
    await expect(page.locator('body')).toHaveClass(/app-locked/);
    // The app clears the wrong entry 650 ms after a failure (shake animation).
    await page.waitForTimeout(800);
    await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);
    await expect(page.locator('#familyLockScreen')).toBeHidden();
  });

  test('main menu switches views', async ({ page }) => {
    await openUnlocked(page);
    for (const [btn, tab] of [['#abnHifz', 'hifz'], ['#abnSearch', 'search'], ['#abnHome', 'home'], ['#abnMushaf', 'mushaf']]) {
      await page.locator(btn).click();
      await expect(page.locator(btn)).toHaveClass(/active/);
    }
    await page.locator('#abnMenu').click();
    await expect(page.locator('[onclick*="openHujraLessonsModal"]').first()).toBeVisible();
  });

  test('Quran reader renders an ayah', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    const first = page.locator('#mushaf-span-0');
    await expect(first).toBeVisible();
    await expect(first).not.toHaveText(/^\s*$/);
  });

  test('tafsir sheet lists sources', async ({ page }) => {
    await openUnlocked(page);
    await page.evaluate(() => window.openTafsirSourcePickerModal());
    await expect(page.locator('.tsh-tt').first()).toBeVisible();
    expect(await page.locator('.tsh-tt').count()).toBeGreaterThan(0);
  });

  test('prayer times are shown and the settings sheet opens', async ({ page }) => {
    await openUnlocked(page);
    await expect(page.locator('#ptSettingsTriggerBtn')).toBeVisible();
    await page.locator('#ptSettingsTriggerBtn').click();
    await expect(page.getByText('ئاگاداری نوێژ').first()).toBeVisible();
  });

  test('teacher lessons list is shown', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMenu').click();
    await page.locator('[onclick*="openHujraLessonsModal"]').first().click();
    await expect(page.getByText('مامۆستا هادی ئەحمەدی').first()).toBeVisible();
    await expect(page.getByText('395 دەرس')).toBeVisible();
  });

  test('Escape closes the tafsir sheet', async ({ page }) => {
    await openUnlocked(page);
    await page.evaluate(() => window.openTafsirSourcePickerModal());
    await expect(page.locator('.tsh-tt').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.tsh-tt').first()).toBeHidden();
  });

  test('browser back closes the open sheet and keeps the app', async ({ page }) => {
    await openUnlocked(page);
    await page.evaluate(() => window.openTafsirSourcePickerModal());
    await expect(page.locator('.tsh-tt').first()).toBeVisible();
    await page.goBack().catch(() => {});
    await expect(page.locator('.tsh-tt').first()).toBeHidden();
    await expect(page.locator('#familyLockScreen')).toBeHidden();
  });

  test('Escape is a no-op on the locked gate', async ({ page }) => {
    await openApp(page);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    await expect(page.locator('body')).toHaveClass(/app-locked/);
    await expect(page.locator('#familyLockScreen')).toBeVisible();
  });

  test('Escape closes the sheet but keeps the current view', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await expect(page.locator('#abnMushaf')).toHaveClass(/active/);
    await page.evaluate(() => window.openTafsirSourcePickerModal());
    await expect(page.locator('.tsh-tt').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.tsh-tt').first()).toBeHidden();
    await expect(page.locator('#abnMushaf')).toHaveClass(/active/);
  });
});
