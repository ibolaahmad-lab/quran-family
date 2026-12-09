// Wiring check: the public ASR matcher entry points use qf_quran_match.js in the real page.
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

test.describe('asr wiring', () => {
  test('public matcher uses QFQuranMatch and keeps F2/F3 rejections', async ({ page }) => {
    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });
    await expect(page.locator('#familyLockScreen')).toBeVisible();
    await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);

    const r = await page.evaluate(() => ({
      lib: typeof window.QFQuranMatch === 'object',
      f1: window.QuranVoiceAI.doQuranWordsMatch('الرحمن', 'الرحمان'),
      f2: window.QuranVoiceAI.doQuranWordsMatch('يستنبئك', 'يستنطئك'),
      f3: window.QuranVoiceAI.doQuranWordsMatch('الضالين', 'الظالمين'),
      verse: window.QuranASR5.matchQuran('قل هو الله احد'),
      none: window.QuranASR5.matchQuran('كلمات لا علاقة لها بالقرآن أبدا'),
    }));

    expect(r.lib).toBe(true);
    expect(r.f1).toBe(true);
    expect(r.f2).toBe(false);
    expect(r.f3).toBe(false);
    expect(r.verse && r.verse.surah).toBe(112);
    expect(r.verse && r.verse.ayah).toBe(1);
    expect(r.none).not.toBeNull();
    expect(r.none.confident).toBe(false);
  });
});
