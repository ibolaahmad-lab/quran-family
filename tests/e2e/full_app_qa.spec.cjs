// Comprehensive Full-App E2E QA Suite covering live DOM views, modals, menus,
// viewports (360/768/1280 via playwright.config.cjs), languages (ku/de/en),
// audio players, Tafsir & Nami PDF, PWA/SW/offline, and expected-fail bug regressions.
const { test, expect } = require('@playwright/test');
const { routeGateFixture, unlock, TEST_PIN } = require('./fixtures.cjs');

function makeSilentWavBuffer(seconds = 3) {
  const sampleRate = 8000;
  const numSamples = sampleRate * seconds;
  const dataSize = numSamples * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  return buf;
}
const SILENT_WAV = makeSilentWavBuffer(3);

async function stubAudioAndTrackInstances(page) {
  await page.route(/\.(mp3|wav|m4a|ogg)(\?.*)?$/i, (route) =>
    route.fulfill({ status: 200, contentType: 'audio/wav', body: SILENT_WAV })
  );
  await page.addInitScript(() => {
    window.__qaAudios = [];
    const OrigAudio = window.Audio;
    window.Audio = function (...args) {
      const a = new OrigAudio(...args);
      window.__qaAudios.push(a);
      return a;
    };
    window.Audio.prototype = OrigAudio.prototype;
  });
}

async function openUnlocked(page) {
  await routeGateFixture(page);
  await page.goto('/index.html', { waitUntil: 'load' });
  await expect(page.locator('#familyLockScreen')).toBeVisible();
  await unlock(page, TEST_PIN);
  await expect(page.locator('body')).not.toHaveClass(/app-locked/);
  // history bridge initialises right after the gate opens (needed before any Back)
  await page.waitForFunction(() => history.state && history.state.qf === true);
}

test.describe('Full App QA Pass', () => {
  test('1. Access gate: wrong code delay, correct code, reload persistence, and new session lock', async ({ page, browser }) => {
    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });

    // Wrong code -> error shown, clears dots after ~650ms shake delay
    await unlock(page, '000000000');
    await expect(page.locator('#lockErrorMsg')).toBeVisible();
    await expect(page.locator('body')).toHaveClass(/app-locked/);
    await page.waitForTimeout(800);

    // Correct fixture code -> unlocks
    await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);

    // Reload in same session stays unlocked
    await page.reload({ waitUntil: 'load' });
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);

    // Brand-new browser context (new session) starts locked
    const freshCtx = await browser.newContext({ serviceWorkers: 'block' });
    const freshPage = await freshCtx.newPage();
    await routeGateFixture(freshPage);
    await freshPage.goto('/index.html', { waitUntil: 'load' });
    await expect(freshPage.locator('#familyLockScreen')).toBeVisible();
    await expect(freshPage.locator('body')).toHaveClass(/app-locked/);
    await freshCtx.close();
  });

  test('2. Main views & sub-menus open cleanly twice without console errors or horizontal overflow', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

    await openUnlocked(page);

    // Side drawer accordion groups & re-open
    for (let round = 0; round < 2; round++) {
      await page.locator('#abnMenu').click();
      await expect(page.locator('#androidSideDrawer')).toHaveClass(/open/);
      await page.evaluate(() => {
        window.toggleDrawerGroup('studios');
        window.toggleDrawerGroup('tracking');
        window.toggleDrawerGroup('duas');
      });
      await page.keyboard.press('Escape');
      await expect(page.locator('#androidSideDrawer')).not.toHaveClass(/open/);
    }

    const tabs = ['home', 'mushaf', 'wordStudio', 'micTest', 'tafsir', 'tafsirPdf', 'hifzArchive', 'quiz', 'khatm', 'dhikr', 'search'];
    for (const tab of tabs) {
      const check = await page.evaluate((t) => {
        window.switchMainTab(t);
        const vpW = window.innerWidth;
        const docOverflow = document.documentElement.scrollWidth - vpW;
        const bodyOx = getComputedStyle(document.body).overflowX;
        return {
          hasPageOverflow: docOverflow > 4 && bodyOx !== 'hidden'
        };
      }, tab);
      expect(check.hasPageOverflow, `Horizontal overflow in tab ${tab}`).toBe(false);
    }

    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('3. Modals and sheets open, close on Escape, and open a second time cleanly', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);

    const modals = [
      { open: () => window.openPrayerSettingsModal(), sel: '#prayerSettingsModal' },
      { open: () => window.openTafsirSourcePickerModal(), sel: '#tshOverlay' },
      { open: () => window.openSurahPickerFor('mushaf'), sel: '#surahPickerModal' },
      { open: () => window.openMushafDesignSheet(), sel: '#mushafDesignModal' },
      { open: () => window.openTypographyModal(), sel: '#typographyModal' },
      { open: () => window.openAppSettingsModal(), sel: '#appSettingsModal' },
      { open: () => { window.switchMainTab('micTest'); window.openTarteelMistakesSheet(); }, sel: '#tarteelMistakesSheetModal' },
      { open: () => window.QuranVoiceAI.openEngineModal(), sel: '#voiceEngineModal' },
      { open: () => window.openHujraLessonsModal(), sel: '#hujraLessonsModal' },
      { open: () => window.openSanaSkalaModal(), sel: '#sanaSkalaModal' },
      { open: () => window.openDalailSettingsModal(), sel: '#dalailSettingsModal' },
      { open: () => window.openBurdaSettingsModal(), sel: '#burdaSettingsModal' }
    ];

    for (const m of modals) {
      await page.evaluate((fn) => { eval('(' + fn + ')()'); }, m.open.toString());
      await expect(page.locator(m.sel)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator(m.sel)).toBeHidden();

      // Re-open second time
      await page.evaluate((fn) => { eval('(' + fn + ')()'); }, m.open.toString());
      await expect(page.locator(m.sel)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator(m.sel)).toBeHidden();
    }
  });

  test('4. Localization (ku, de, en): RTL/LTR direction, persistence, and Kurdish teacher-lessons invariance', async ({ page }) => {
    await openUnlocked(page);

    for (const [lang, expectedDir] of [['ku', 'rtl'], ['de', 'ltr'], ['en', 'ltr']]) {
      const res = await page.evaluate((l) => {
        window.selectLanguageCard(l);
        const htmlDir = document.documentElement.getAttribute('dir');
        const bodyDir = getComputedStyle(document.body).direction;
        const bodyText = document.body.innerText || '';
        const hasUndefinedOrNaN = /\bundefined\b|\bNaN\b|\[object Object\]/.test(bodyText);

        window.openHujraLessonsModal();
        const hm = document.getElementById('hujraLessonsModal');
        const hujraDir = getComputedStyle(hm).direction;
        const hujraTxt = hm.innerText || '';
        hm.style.display = 'none';

        return {
          htmlDir,
          bodyDir,
          hasUndefinedOrNaN,
          hujraDir,
          hujraStaysKurdish: hujraTxt.includes('مامۆستا هادی ئەحمەدی') && hujraTxt.includes('395 دەرس')
        };
      }, lang);

      expect(res.htmlDir).toBe(expectedDir);
      expect(res.bodyDir).toBe(expectedDir);
      expect(res.hasUndefinedOrNaN).toBe(false);
      expect(res.hujraDir).toBe('rtl');
      expect(res.hujraStaysKurdish).toBe(true);
    }

    // Verify language & theme persist across reload
    await page.evaluate(() => {
      window.selectLanguageCard('de');
      window.applyNeo3DTheme('sapphire3d');
    });
    await page.reload({ waitUntil: 'load' });
    if (await page.locator('#familyLockScreen').isVisible()) await unlock(page, TEST_PIN);
    const persisted = await page.evaluate(() => ({
      lang: localStorage.getItem('quran_app_language'),
      dir: document.documentElement.getAttribute('dir'),
      theme: localStorage.getItem('quran_neo3d_theme')
    }));
    expect(persisted.lang).toBe('de');
    expect(persisted.dir).toBe('ltr');
    expect(persisted.theme).toBe('sapphire3d');
  });

  test('5. E2E flows: Quran reader, word-by-word, search, khatm planner, quiz, adhkar & Asma Allah', async ({ page }) => {
    await openUnlocked(page);

    const flow = await page.evaluate(() => {
      // Quran reader: page turn & jump to Surah Al-Kahf (page 293)
      window.switchMainTab('mushaf');
      window.jumpToPage(2);
      const p2Ok = (document.getElementById('mushafInteractiveStage')?.innerText || '').length > 40;
      window.jumpToPage(293);
      const p293Ok = window.state && window.state.currentPage === 293;

      // Word-by-word studio modes
      window.switchMainTab('wordStudio');
      window.setWordStudioMode('wbw');
      const wbwCards = document.querySelectorAll('#wsNormalStage button').length;
      window.setWordStudioMode('repetition');
      const repText = (document.getElementById('repArabicDisplay')?.innerText || '').trim();

      // Dedicated search
      window.switchMainTab('search');
      window.renderDedicatedSearch('الكهف');
      const searchHits = (document.getElementById('searchResultsDedicatedContainer')?.innerText || '').length;

      // Khatm planner
      window.switchMainTab('khatm');
      window.setSimpleKhatmPlanDays(60);
      window.setSimpleKhatmPageDirect(30);
      const khatmInputVal = document.getElementById('khatmDirectPageInput')?.value;
      window.toggleKhatmAjzaAccordion();

      // Sheikh Quiz
      window.switchMainTab('quiz');
      window.generateNewSheikhQuestion(true);
      const quizPrompt = (document.getElementById('sqPromptArabic')?.innerText || '').trim();
      window.revealSheikhQuizAnswer();

      // Adhkar, Duas tasbih & Asma Allah + Dalail + Burda
      window.switchMainTab('dhikr');
      window.openSpiritualFeature('duas_reader');
      window.resetDuaCardTasbih('quran_dua_2_127');
      window.incrementDuaCardTasbih('quran_dua_2_127', 3);
      const tasbihAfter = window.duaCardCounters['quran_dua_2_127'];
      window.setCleanDuaCategory('asmaa_allah');
      const asmaaTextLen = (document.getElementById('paneDhikr')?.innerText || '').length;
      window.openDalailChapter('part1');
      const dalailLen = (document.getElementById('paneDhikr')?.innerText || '').length;
      window.openBurdaChapter(1);
      const burdaLen = (document.getElementById('paneDhikr')?.innerText || '').length;

      return { p2Ok, p293Ok, wbwCards, repLen: repText.length, searchHits, khatmInputVal, quizLen: quizPrompt.length, tasbihAfter, asmaaTextLen, dalailLen, burdaLen };
    });

    expect(flow.p2Ok).toBe(true);
    expect(flow.p293Ok).toBe(true);
    expect(flow.wbwCards).toBeGreaterThan(3);
    expect(flow.repLen).toBeGreaterThan(5);
    expect(flow.searchHits).toBeGreaterThan(10);
    expect(flow.khatmInputVal).toBe('30');
    expect(flow.quizLen).toBeGreaterThan(5);
    expect(flow.tasbihAfter).toBe(1);
    expect(flow.asmaaTextLen).toBeGreaterThan(100);
    expect(flow.dalailLen).toBeGreaterThan(100);
    expect(flow.burdaLen).toBeGreaterThan(100);
  });

  test('6. Tafsir sources (all 14), automatic Kurdish RTL font, and Tafsir Nami Text + PDF canvas', async ({ page }) => {
    await openUnlocked(page);

    const tf = await page.evaluate(async () => {
      window.switchMainTab('tafsir');
      const editions = [
        'nami', 'asan_pukhta', 'rebar',
        'ar_muyassar', 'ar_mawahib', 'ar_ruh', 'ar_ibnkathir', 'ar_jalalayn', 'ar_qurtubi',
        'fa_khorramdel', 'fa_jalalayn',
        'bubenheim', 'zaidan', 'aburida'
      ];
      const checks = [];
      for (const id of editions) {
        window.selectTafsirEdition(id);
        await new Promise((r) => setTimeout(r, 120));
        const txt = (document.getElementById('paneTafsir')?.innerText || '').trim();
        checks.push({ id, len: txt.length });
        if (window.exitBookMode) window.exitBookMode();
      }

      // Check Kurdish font & RTL on Nami
      window.selectTafsirEdition('nami');
      await new Promise((r) => setTimeout(r, 120));
      const kuNodes = [...document.querySelectorAll('#paneTafsir *')].filter((e) => (e.innerText || '').includes('بەناوی خودای'));
      const kuEl = kuNodes[kuNodes.length - 1];
      const kuDir = kuEl ? getComputedStyle(kuEl).direction : '';
      const kuFont = kuEl ? getComputedStyle(kuEl).fontFamily : '';

      // Tafsir Nami Dedicated Text + PDF canvas
      window.switchMainTab('tafsirPdf');
      window.setNamiDisplayMode('text');
      await new Promise((r) => setTimeout(r, 150));
      const namiTextLen = (document.getElementById('namiDedicatedTextBackup')?.innerText || '').trim().length;

      window.setNamiDisplayMode('pdf');
      await new Promise((r) => setTimeout(r, 1400));
      const c = document.getElementById('namiDedicatedCanvas');
      const pdfOk = !!(c && c.width > 50 && c.height > 50);

      return { checks, kuDir, kuFont, namiTextLen, pdfOk };
    });

    for (const c of tf.checks) {
      expect(c.len, `Tafsir source ${c.id} should render content`).toBeGreaterThan(20);
    }
    expect(tf.kuDir).toBe('rtl');
    expect(tf.kuFont).toMatch(/Amiri|Scheherazade|Naskh|Vazirmatn|serif/i);
    expect(tf.namiTextLen).toBeGreaterThan(20);
    expect(tf.pdfOk).toBe(true);
  });

  test('7. Audio players: play, pause, track switch, and modal close stops audio (Adhan & Sana/Skala)', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);

    // Mushaf player: play -> track switch -> pause
    const mushafTransport = await page.evaluate(async () => {
      window.switchMainTab('mushaf');
      window.toggleMushafAudioPlay();
      await new Promise((r) => setTimeout(r, 250));
      const a1 = window.__qaAudios.find((a) => !a.paused);
      const src1 = a1 ? a1.src : '';
      window.playNextAyah();
      await new Promise((r) => setTimeout(r, 250));
      const a2 = window.__qaAudios.find((a) => !a.paused);
      const src2 = a2 ? a2.src : '';
      window.toggleMushafAudioPlay();
      await new Promise((r) => setTimeout(r, 150));
      const stillPlaying = window.__qaAudios.filter((a) => !a.paused).length;
      return { src1, src2, stillPlaying };
    });
    expect(mushafTransport.src1).toContain('001001.mp3');
    expect(mushafTransport.src2).toContain('001002.mp3');
    expect(mushafTransport.stillPlaying).toBe(0);

    // Prayer Adhan preview: starts and stops when closing modal
    const adhanModal = await page.evaluate(async () => {
      const allAudios = () => [...new Set([...window.__qaAudios, ...document.querySelectorAll('audio')])];
      window.openPrayerSettingsModal();
      window.playOrStopMawaqitAdhan('makkah_fajr');
      await new Promise((r) => setTimeout(r, 250));
      const playingDuring = allAudios().filter((a) => !a.paused).length;
      window.closePrayerSettingsModal();
      await new Promise((r) => setTimeout(r, 150));
      const playingAfterClose = allAudios().filter((a) => !a.paused).length;
      return { playingDuring, playingAfterClose };
    });
    expect(adhanModal.playingDuring).toBe(1);
    expect(adhanModal.playingAfterClose).toBe(0);

    // Sana & Skala player: starts and stops when closing modal
    const sanaModal = await page.evaluate(async () => {
      window.openSanaSkalaModal();
      document.getElementById('sanaPlayBtn')?.click();
      await new Promise((r) => setTimeout(r, 250));
      const active = [...window.__qaAudios, ...document.querySelectorAll('audio')];
      const playingDuring = [...new Set(active)].filter((a) => !a.paused).length;
      window.closeSanaSkalaModal();
      await new Promise((r) => setTimeout(r, 150));
      const playingAfterClose = [...new Set(active)].filter((a) => !a.paused).length;
      return { playingDuring, playingAfterClose };
    });
    expect(sanaModal.playingDuring).toBe(1);
    expect(sanaModal.playingAfterClose).toBe(0);
  });

  test('8. Recitation screen opens and triggers microphone capture request', async ({ page }) => {
    await page.addInitScript(() => {
      window.QURAN_GROQ_PROXY_URL = 'https://proxy.example.invalid/api/transcribe';
      window.__micCalls = 0;
      if (!navigator.mediaDevices) navigator.mediaDevices = {};
      navigator.mediaDevices.getUserMedia = async () => {
        window.__micCalls++;
        throw new DOMException('Permission dismissed in test', 'NotAllowedError');
      };
    });
    await openUnlocked(page);

    const res = await page.evaluate(async () => {
      window.switchMainTab('micTest');
      window.QuranVoiceAI.setEngine('groq_whisper');
      document.getElementById('tarteelEmeraldFab')?.click();
      await new Promise((r) => setTimeout(r, 250));
      return {
        visible: getComputedStyle(document.getElementById('paneMicTest')).display !== 'none',
        micCalls: window.__micCalls
      };
    });
    expect(res.visible).toBe(true);
    expect(res.micCalls).toBeGreaterThanOrEqual(1);
  });

  test('9. PWA install prompt, Service Worker registration without reload loop, and Offline reload', async ({ browser }) => {
    const ctx = await browser.newContext({ serviceWorkers: 'allow' });
    const page = await ctx.newPage();
    // Count real document loads. framenavigated also fires for same-document
    // history entries (the tab history bridge), which are not reloads.
    let docLoads = 0;
    page.on('load', () => { docLoads++; });
    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    await routeGateFixture(page);
    await page.goto('/index.html', { waitUntil: 'load' });
    await unlock(page, TEST_PIN);
    await expect(page.locator('body')).not.toHaveClass(/app-locked/);
    // A real reload would wipe this marker; history entries do not.
    await page.evaluate(() => { window.__noReloadMarker = 1; });
    await page.waitForTimeout(1800);
    expect(await page.evaluate(() => window.__noReloadMarker)).toBe(1);
    expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);

    const swAndPwa = await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      const regs = await navigator.serviceWorker.getRegistrations();
      let promptTriggered = false;
      const ev = new Event('beforeinstallprompt', { cancelable: true });
      ev.prompt = () => { promptTriggered = true; };
      ev.userChoice = Promise.resolve({ outcome: 'accepted' });
      window.dispatchEvent(ev);
      window.PWAInstaller.showPrompt(true);
      const shown = getComputedStyle(document.getElementById('pwaSmartInstallOverlay')).display !== 'none';
      window.PWAInstaller.install();
      await new Promise((r) => setTimeout(r, 100));
      return { regCount: regs.length, shown, promptTriggered };
    });

    expect(docLoads).toBe(1);
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(swAndPwa.regCount).toBe(1);
    expect(swAndPwa.shown).toBe(true);
    expect(swAndPwa.promptTriggered).toBe(true);

    // Offline reload from Service Worker precache
    await page.unrouteAll({ behavior: 'ignoreErrors' });
    await ctx.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    const offlineState = await page.evaluate(() => ({
      pagesCount: typeof QURAN_ALL_PAGES !== 'undefined' ? Object.keys(QURAN_ALL_PAGES).length : 0,
      hasPrayerSchedule: typeof window.PrayerSchedule !== 'undefined' || typeof window.QFAdhanSchedule !== 'undefined'
    }));
    expect(offlineState.pagesCount).toBe(604);
    await ctx.close();
  });

  // ===========================================================================
  // DOCUMENTED QA FAILURES (REPORT-ONLY PASS: tracked via test.fail)
  // ===========================================================================
  test('QA-FAIL-01: Browser Back after switching tabs via switchMainTab should stay inside the app', async ({ page }) => {
    // Resolved: covered by tests/e2e/back_navigation.spec.cjs (asserting, not report-only).
    await openUnlocked(page);
    await page.evaluate(() => window.switchMainTab('khatm'));
    await page.goBack().catch(() => {});
    expect(page.url()).toContain('index.html');
    expect(await page.evaluate(() => document.querySelector('.tab-pane.active')?.id)).toBe('paneHome');
  });

  test('QA-FAIL-02: View audio should stop when leaving its main tab, corner player untouched', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const playingAfterLeave = await page.evaluate(async () => {
      window.switchMainTab('mushaf');
      window.toggleMushafAudioPlay();
      await new Promise((r) => setTimeout(r, 250));
      window.switchMainTab('khatm');
      await new Promise((r) => setTimeout(r, 200));
      return window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
    });
    expect(playingAfterLeave).toBe(0);
  });

  test('QA-FAIL-02: leaving Mushaf pauses audio, return does not auto-resume, corner tafsir keeps playing', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const out = {};
      window.switchMainTab('mushaf');
      window.toggleMushafAudioPlay();
      await wait(250);
      out.mushafPlaying = window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      window.switchMainTab('mushaf');
      await wait(150);
      out.afterReturn = window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      window.switchMainTab('khatm');
      window.switchMainTab('mushaf');
      window.switchMainTab('khatm');
      await wait(150);
      out.afterDoubleVisit = window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      // corner tafsir player is intentional and persistent: tab change must not stop it
      const corner = new window.Audio('https://everyayah.com/data/Alafasy_128kbps/002001.mp3');
      window.currentTafsirAudio = corner;
      await corner.play().catch(() => {});
      window.switchMainTab('home');
      await wait(150);
      out.cornerAfterTabChange = !corner.paused;
      return out;
    });
    expect(r.mushafPlaying).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
    expect(r.afterDoubleVisit).toBe(0);
    expect(r.cornerAfterTabChange).toBe(true);
  });

  test('QA-FAIL-02: word-by-word and daily-verse audio stop on leave and do not auto-resume', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.switchMainTab('wordStudio');
      window.toggleWordStudioAudioPlay();
      await wait(250);
      out.wsBefore = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.wsAfterLeave = playing();
      window.switchMainTab('wordStudio');
      await wait(150);
      out.wsAfterReturn = playing();
      window.switchMainTab('home');
      window.playDailyVerseAudio();
      await wait(250);
      out.dvBefore = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.dvAfterLeave = playing();
      return out;
    });
    expect(r.wsBefore).toBe(1);
    expect(r.wsAfterLeave).toBe(0);
    expect(r.wsAfterReturn).toBe(0);
    expect(r.dvBefore).toBe(1);
    expect(r.dvAfterLeave).toBe(0);
  });

  test('QA-FAIL-02: dhikr (dalail) audio stops on leave, does not auto-resume, and a second visit is clean', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.openSpiritualMode('dalail');
      window.openDalailChapter('part1');
      window.playDalailFromTime(0, 0);
      await wait(250);
      out.before = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = playing();
      window.switchMainTab('dhikr');
      await wait(150);
      out.afterReturn = playing();
      window.playDalailFromTime(0, 0);
      await wait(250);
      out.secondStart = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.secondLeave = playing();
      return out;
    });
    expect(r.before).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
    expect(r.secondStart).toBe(1);
    expect(r.secondLeave).toBe(0);
  });

  test('QA-FAIL-02: Asma-ul-Husna sticker audio pauses on leave and does not auto-resume', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.switchMainTab('dhikr');
      window.playAdhkarAudio('asmaa');
      await wait(250);
      out.before = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = playing();
      window.switchMainTab('dhikr');
      await wait(150);
      out.afterReturn = playing();
      return out;
    });
    expect(r.before).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
  });

  test('QA-FAIL-02: recitation sheikh help stops on leave and does not auto-resume', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.switchMainTab('micTest');
      window.playTarteelSheikhHelp();
      await wait(250);
      out.before = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = playing();
      window.switchMainTab('micTest');
      await wait(150);
      out.afterReturn = playing();
      return out;
    });
    expect(r.before).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
  });

  test('QA-FAIL-02: burda audio stops on leave and does not auto-resume', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.switchMainTab('dhikr');
      window.playBurdaFromTime(0, 0);
      await wait(250);
      out.before = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = playing();
      window.switchMainTab('dhikr');
      await wait(150);
      out.afterReturn = playing();
      return out;
    });
    expect(r.before).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
  });

  test('QA-FAIL-02: quiz prompt audio stops on leave and does not auto-resume', async ({ page }) => {
    await stubAudioAndTrackInstances(page);
    await openUnlocked(page);
    const r = await page.evaluate(async () => {
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      const playing = () => window.__qaAudios.filter((a) => !a.paused && !a.ended).length;
      const out = {};
      window.sheikhQuizState.currentSurah = 1;
      window.sheikhQuizState.promptAyah = 1;
      window.switchMainTab('quiz');
      window.playSheikhQuizPromptAudio();
      await wait(250);
      out.before = playing();
      window.switchMainTab('khatm');
      await wait(150);
      out.afterLeave = playing();
      window.switchMainTab('quiz');
      await wait(150);
      out.afterReturn = playing();
      return out;
    });
    expect(r.before).toBe(1);
    expect(r.afterLeave).toBe(0);
    expect(r.afterReturn).toBe(0);
  });

  test('QA-FAIL-03: Escape key should close the PWA Smart Install overlay (#pwaSmartInstallOverlay)', async ({ page }) => {
    await openUnlocked(page);
    await page.evaluate(() => window.PWAInstaller.showPrompt(true));
    await expect(page.locator('#pwaSmartInstallOverlay')).toBeVisible();
    // Wait for the pwaFadeIn animation to finish (opacity 0 counts as hidden for Back/Escape).
    await page.waitForFunction(() => getComputedStyle(document.getElementById('pwaSmartInstallOverlay')).opacity === '1');
    await page.keyboard.press('Escape');
    await expect(page.locator('#pwaSmartInstallOverlay')).toBeHidden();
  });

  test('QA-FAIL-04: English UI mode should not leave hardcoded German labels in #paneHifzArchive', async ({ page }) => {
    test.fail(true, 'QA-FAIL-04: #paneHifzArchive buttons and filter labels remain hardcoded in German in English mode');
    await openUnlocked(page);
    const txt = await page.evaluate(() => {
      window.selectLanguageCard('en');
      window.switchMainTab('hifzArchive');
      return document.getElementById('paneHifzArchive')?.innerText || '';
    });
    expect(txt).not.toContain('Backup exportieren');
  });
});
