// F-20 regression: an accepted verse jump only retargets the aligner and refreshes the view.
// It must never complete the guessed ayah. Only res.isComplete completes an ayah.
// Runs the real feedTarteelDeltaTokens in the page; onAyahSuccessfullyRecognized
// is stubbed so the test counts completions without side effects.
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

// Spoken text in standard orthography (what the recogniser returns), tokenised
// by the live tokeniser. Diacritised verse text would tokenise differently
// (dagger alef dropped), which is not real speech.
const SPOKEN_2_2 = 'ذلك الكتاب لا ريب فيه هدى للمتقين';
// Off-page verse: 2:6 lives on page 3 (page 2 only holds 2:1..2:5).
const SPOKEN_2_6 = 'إن الذين كفروا سواء عليهم أأنذرتهم أم لم تنذرهم لا يؤمنون';

test.describe('F-20 live verse retarget', () => {
  let errors = [];

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push('console: ' + m.text());
    });

    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });
    await expect(page.locator('#familyLockScreen')).toBeVisible();
    await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);
  });

  test.afterEach(async () => {
    expect(errors, errors.join('\n')).toEqual([]);
  });

  // Feeds `count` words of `spokenText` (default 2:2) plus optional `extra` tokens
  // into the live path while the target is `targetAyah` of surah 2 on page 2.
  async function feed(page, { targetAyah, from = 0, count, extra = [], reciteMode = 'continuous', spokenText = SPOKEN_2_2 }) {
    return page.evaluate(({ targetAyah, from, count, extra, reciteMode, text }) => {
      const S = window.tarteelState;
      const allTokens = window.QuranVoiceAI.tokenizeQuranText(text);
      const tokens = (typeof count === 'number' ? allTokens.slice(from, from + count) : allTokens).concat(extra);

      S.page = 2;
      S.surah = 2;
      S.targetAyah = targetAyah;
      S.isRecording = true;
      S.userStopped = false;
      S.reciteMode = reciteMode;
      S.hideMode = true;
      S.revealed = {};
      S.revealedWords = {};
      tarteelAlignedKey = '';
      syncTarteelAlignerToTarget(true);
      renderTarteelMushafPage();

      const completed = [];
      window.__f20Completed = completed;
      window.onAyahSuccessfullyRecognized = function (v) { completed.push(v.surahNum + ':' + v.num); };

      feedTarteelDeltaTokens(tokens, tokens.join(' '));
      const { displayWords } = getCleanTarteelVerseParts(
        getTarteelVersesForPage(S.page).find(v => v.surahNum === S.surah && v.num === S.targetAyah)
      );
      return {
        page: S.page,
        target: S.surah + ':' + S.targetAyah,
        targetTotalWords: displayWords.length,
        completed: completed.slice(),
        revealedFlags: Object.assign({}, S.revealed),
        revealed: Object.assign({}, S.revealedWords)
      };
    }, { targetAyah, from, count, extra, reciteMode, text: spokenText });
  }

  test('A: 4 of 7 words of 2:2 is rejected (guess 0.571 < 0.80), no retarget, no completion', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, count: 4 });
    expect(r.target).toBe('2:1');
    expect(r.completed).toEqual([]);
    expect(r.revealed['2:1'] || 0).toBe(0);
  });

  test('B: 6 of 7 words of 2:2 retargets to 2:2, refreshes active-target DOM, and does NOT complete 2:1 or 2:2', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, count: 6 });
    expect(r.target).toBe('2:2');
    expect(r.completed).toEqual([]);
    expect(r.revealedFlags['2:1']).toBeFalsy();
    expect(r.revealedFlags['2:2']).toBeFalsy();
    expect(r.revealed['2:2']).toBe(6);
    expect(r.targetTotalWords).toBe(7);
    expect(r.revealed['2:2']).toBeLessThan(r.targetTotalWords);

    // Full-page DOM: active-target moved from 2:1 to 2:2, and the 7th word of 2:2 is underlined as waiting.
    await expect(page.locator('#tarteelFlowingVersesStage .active-target')).toHaveCount(1);
    await expect(page.locator('#tarteelFlowingVersesStage [onclick="selectTarteelTargetAyah(2, 2)"]')).toHaveClass(/active-target/);
    await expect(page.locator('#tarteelFlowingVersesStage [onclick="selectTarteelTargetAyah(2, 1)"]')).not.toHaveClass(/active-target/);
    await expect(page.locator('#tarteelWord_2_2_5')).toHaveClass(/revealed/);
    await expect(page.locator('#tarteelWord_2_2_6')).toHaveClass(/hidden/);
  });

  test('B-single: in single mode, partial jump (6 of 7 words) updates #tarteelSingleArabic to guessed verse without completing', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, count: 6, reciteMode: 'single' });
    expect(r.target).toBe('2:2');
    expect(r.completed).toEqual([]);
    expect(r.revealedFlags['2:1']).toBeFalsy();
    expect(r.revealedFlags['2:2']).toBeFalsy();
    expect(r.revealed['2:2']).toBe(6);
    expect(r.targetTotalWords).toBe(7);

    // Single-verse stage now renders 2:2 words (5 recited, 1 active-word, 1 upcoming) and no 2:1 words.
    await expect(page.locator('#tarteelSingleArabic [data-sv-ayah="2:1"]')).toHaveCount(0);
    await expect(page.locator('#tarteelSingleArabic [data-sv-ayah="2:2"]')).toHaveCount(7);
    await expect(page.locator('#tarteelSingleArabic [data-sv-ayah="2:2"].recited')).toHaveCount(5);
    await expect(page.locator('#tarteelSingleArabic [data-sv-ayah="2:2"].active-word')).toHaveCount(1);
    await expect(page.locator('#tarteelSingleArabic [data-sv-ayah="2:2"].upcoming')).toHaveCount(1);
    await expect(page.locator('#tarteelFlowingVersesStage [onclick="selectTarteelTargetAyah(2, 2)"]')).toHaveClass(/active-target/);
    await expect(page.locator('#tarteelFlowingVersesStage [onclick="selectTarteelTargetAyah(2, 1)"]')).not.toHaveClass(/active-target/);
  });

  test('B2: after the 6/7 retarget the 7th word completes 2:2 through res.isComplete', async ({ page }) => {
    await feed(page, { targetAyah: 1, count: 6 });
    const r = await page.evaluate((text) => {
      const S = window.tarteelState;
      const last = window.QuranVoiceAI.tokenizeQuranText(text).slice(6, 7);
      feedTarteelDeltaTokens(last, last.join(' '));
      return { target: S.surah + ':' + S.targetAyah, completed: window.__f20Completed.slice() };
    }, SPOKEN_2_2);
    expect(r.completed).toEqual(['2:2']);
  });

  test('C: full 2:2 from target 2:1 retargets, then completes 2:2 exactly once', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, count: 7 });
    expect(r.completed).toEqual(['2:2']);
    expect(r.revealed['2:2']).toBe(7);
  });

  test('D: 3 words of 2:2 plus 1 unrelated word is rejected (F-19), no retarget', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, count: 3, extra: ['كلمةغريبة'] });
    expect(r.target).toBe('2:1');
    expect(r.completed).toEqual([]);
  });

  test('E: v3GuessSpokenVerse searches only tarteelState.page; off-page verse (2:6 on page 3) never triggers a jump', async ({ page }) => {
    const r = await feed(page, { targetAyah: 1, spokenText: SPOKEN_2_6 });
    const guessInfo = await page.evaluate((text) => {
      const toks = window.QuranVoiceAI.tokenizeQuranText(text);
      const pageVerses = getTarteelVersesForPage(window.tarteelState.page).map(v => v.surahNum + ':' + v.num);
      const g = v3GuessSpokenVerse(toks);
      return {
        pageVerses,
        guessedKey: g && g.verse ? (g.verse.surahNum + ':' + g.verse.num) : null,
        guessedOnCurrentPage: g && g.verse ? pageVerses.includes(g.verse.surahNum + ':' + g.verse.num) : true
      };
    }, SPOKEN_2_6);

    expect(guessInfo.pageVerses).not.toContain('2:6');
    expect(guessInfo.guessedOnCurrentPage).toBe(true);
    expect(r.page).toBe(2);
    expect(r.target).toBe('2:1');
    expect(r.completed).toEqual([]);
  });
});
