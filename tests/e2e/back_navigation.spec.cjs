// QA-FAIL-01: browser Back must step through app navigation, never leave the app.
// One history entry per real navigation, shared by tab switches and the drawer.
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

async function openUnlocked(page) {
  await routeGateFixture(page);
  await page.goto('/index.html', { waitUntil: 'load' });
  await expect(page.locator('#familyLockScreen')).toBeVisible();
  await unlock(page, TEST_PIN);
  await expect(page.locator('body')).not.toHaveClass(/app-locked/);
  // history bridge initialises right after the gate opens
  await page.waitForFunction(() => history.state && history.state.qf === true);
}

const activePane = (page) => page.evaluate(() => {
  const p = document.querySelector('.tab-pane.active');
  return p ? p.id : '';
});
const stayedInApp = (page) => {
  const u = page.url();
  expect(u).toContain('index.html');
  expect(u).not.toContain('about:blank');
};
async function back(page) {
  await page.goBack().catch(() => {});
  await page.waitForTimeout(250);
}

test.describe('browser Back navigation', () => {
  let errors;
  test.beforeEach(({ page }) => {
    errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  });
  test.afterEach(() => {
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('3 tabs then Back x3 reverses the order and never leaves the app', async ({ page }) => {
    await openUnlocked(page);
    expect(await activePane(page)).toBe('paneHome');

    await page.locator('#abnMushaf').click();
    await page.locator('#abnHifz').click();
    await page.locator('#abnSearch').click();
    expect(await activePane(page)).toBe('paneSearch');

    await back(page);
    expect(await activePane(page)).toBe('paneWordStudio');
    stayedInApp(page);
    await back(page);
    expect(await activePane(page)).toBe('paneMushaf');
    stayedInApp(page);
    await back(page);
    expect(await activePane(page)).toBe('paneHome');
    stayedInApp(page);

    // one more Back from the first tab: still in the app (no about:blank, no loop)
    await back(page);
    expect(await activePane(page)).toBe('paneHome');
    stayedInApp(page);
  });

  test('Back on the first tab shows the exit hint and stays in the app', async ({ page }) => {
    await openUnlocked(page);
    expect(await activePane(page)).toBe('paneHome');
    await back(page);
    stayedInApp(page);
    expect(await page.evaluate(() => window.__qfLastBackKind)).toBe('root');
  });

  test('re-selecting the current tab does not add history entries', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await page.locator('#abnMushaf').click();
    await page.locator('#abnMushaf').click();
    await back(page);
    expect(await activePane(page)).toBe('paneHome');
    stayedInApp(page);
  });

  test('a modal closes first on Back and the tab stays', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    expect(await activePane(page)).toBe('paneMushaf');

    await page.evaluate(() => window.openPrayerSettingsModal());
    await expect(page.locator('#prayerSettingsModal')).toBeVisible();

    await back(page);
    await expect(page.locator('#prayerSettingsModal')).toBeHidden();
    expect(await activePane(page)).toBe('paneMushaf');
    stayedInApp(page);

    // history was restored: the next Back goes to the previous tab
    await back(page);
    expect(await activePane(page)).toBe('paneHome');
    stayedInApp(page);
  });

  test('mushaf fullscreen: Back exits fullscreen and keeps the tab', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await page.evaluate(() => window.toggleMushafFullscreen(true));
    await expect(page.locator('body')).toHaveClass(/mushaf-fullscreen-active/);
    await back(page);
    await expect(page.locator('body')).not.toHaveClass(/mushaf-fullscreen-active/);
    expect(await activePane(page)).toBe('paneMushaf');
    stayedInApp(page);
  });

  test('Escape steps back one tab, and the next Back stays consistent', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await page.locator('#abnSearch').click();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    expect(await activePane(page)).toBe('paneMushaf');
    stayedInApp(page);
    await back(page);
    expect(await activePane(page)).toBe('paneHome');
    stayedInApp(page);
  });

  test('a Tafsir layer closes on Back without changing the tab', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await page.locator('#abnHifz').click();
    await page.evaluate(() => {
      const d = document.createElement('div');
      d.id = 'qfProbeLayer';
      document.body.appendChild(d);
      window.QkL.push(d, () => d.remove());
    });
    await back(page);
    expect(await page.locator('#qfProbeLayer').count()).toBe(0);
    expect(await activePane(page)).toBe('paneWordStudio');
    stayedInApp(page);
    await back(page);
    expect(await activePane(page)).toBe('paneMushaf');
    stayedInApp(page);
  });

  test('drawer navigation creates one entry (no duplicate with switchMainTab)', async ({ page }) => {
    await openUnlocked(page);
    const before = await page.evaluate(() => history.state.idx);
    await page.locator('#abnMenu').click();
    await page.evaluate(() => window.openItemFromDrawer('mushaf', null, 'studios'));
    const after = await page.evaluate(() => history.state.idx);
    expect(after - before).toBe(1);
    expect(await activePane(page)).toBe('paneMushaf');
    await back(page);
    stayedInApp(page);
  });

  test('reload keeps the app usable and Back does not break', async ({ page }) => {
    await openUnlocked(page);
    await page.locator('#abnMushaf').click();
    await page.reload({ waitUntil: 'load' });
    if (await page.locator('#familyLockScreen').isVisible()) await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);
    await page.waitForFunction(() => history.state && history.state.qf === true);
    await back(page);
    stayedInApp(page);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);
    await page.locator('#abnSearch').click();
    expect(await activePane(page)).toBe('paneSearch');
  });

  test('the access gate stays closed: popstate while locked does nothing', async ({ page }) => {
    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });
    await expect(page.locator('body')).toHaveClass(/app-locked/);
    await page.evaluate(() => window.dispatchEvent(new PopStateEvent('popstate', { state: null })));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await expect(page.locator('body')).toHaveClass(/app-locked/);
    await expect(page.locator('#familyLockScreen')).toBeVisible();
    // no history entries were written while locked
    expect(await page.evaluate(() => !!(history.state && history.state.qf))).toBe(false);
  });
});
