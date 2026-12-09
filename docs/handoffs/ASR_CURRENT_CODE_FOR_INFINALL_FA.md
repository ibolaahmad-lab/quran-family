# ASR_CURRENT_CODE_FOR_INFINALL_FA — کد فعلی ASR برای Infinall Chat

> وضعیت: **بدون تغییر معماری پس از این سند.** این سند کد فعلی را همان‌طور که در مخزن هست ثبت می‌کند. بخش‌های کدی از فایل‌های واقعی با بازه‌های خط تاییدشده استخراج شده‌اند. هیچ کلید، توکن، کد دسترسی یا مقدار مخفی در این سند نیست.
> پیشنهاد: کد تولیدی Infinall Chat باید روی branch `quran-family-next` و بر اساس همین نسخه (commit `5a8215e`) اعمال شود.

---

## 1. خلاصه و هدف

- هدف این سند: انتقال کد دقیق فعلی ماژول‌های تشخیص تلاوت (ASR) و تطبیق آیه به Infinall Chat، تا تولید کد جایگزین یا تکمیلی بر پایه‌ی واقعیت مخزن انجام شود.
- در این مرحله فقط **matcher** (تطبیق کلمات با آیه) و مسیر عمومی `matchQuran`/`qfDoQuranWordsMatch` به‌صورت commit تاییدشده وصل شده‌اند (`5a8215e`). مسیرهای تشخیص گفتار (Groq، offline، small/tajweed، Google) و aligner زنده (`doQuranWordsMatch` داخلی) بدون تغییر رفتاری‌اند؛ فقط خطوط مربوط به نام‌گذاری `matchQuranLegacy` و سیم‌کشی QF در فایل‌ها تغییر کرده است.
- تاکید: هیچ الگوریتم ASR جدیدی در این سند طراحی یا پیاده‌سازی نشده است. R4، R5، R6 و failover adapter شروع نشده‌اند.

## 2. وضعیت مخزن

- مسیر: `C:/Users/Ibo/Documents/GitHub/quran-family`
- branch کاری: `quran-family-next`
- HEAD در زمان نگارش: `5a8215e`
- وضعیت درخت کار: `پاک (بدون تغییر)`
- ref‌های مرجع (تایید شده با `git rev-parse`):
- `main` → `a6b9cdf`
- `origin/main` → `a6b9cdf`
- `backup-before-r118` → `a6b9cdf`
- `origin/quran-family-next` → `5a8215e`
- `quran-family-next` → `5a8215e`

## 3. فایل‌های تغییریافته (commit های ASR)

- commit `5a8215e` (matcher و wiring) — فایل‌ها و آمار:
```
 AUDIT_REPORT_FA.md            |   8 ++
 index.html                    |   5 +-
 qf_quran_match.js             | 221 ++++++++++++++++++++++++++++++++++++++++++
 quran_asr_engines_v5.js       |  18 +++-
 quran_voice_ai_engine.js      |  12 ++-
 sw.js                         |   5 +-
 tests/asr_matcher.test.cjs    | 119 +++++++++++++++++++++++
 tests/e2e/asr_wiring.spec.cjs |  31 ++++++
 8 files changed, 412 insertions(+), 7 deletions(-)
```
- commit `2ead871` (handoff قبلی، ساختار ۲۰ بخشی) — فایل‌ها:
```
 docs/handoffs/ASR_HANDOFF_TO_INFINALL_FA.md | 377 ++++++++++++++--------------
 1 file changed, 191 insertions(+), 186 deletions(-)
```
- commit `f08b55a`–`ddb1dd5` و `156965b` (بخش‌های غیر ASR) در تاریخچه‌ی branch هستند، اما در این سند بازنویسی نشده‌اند.

## 4. خروجی تست‌ها (در commit `5a8215e`)

- `node --test tests/asr_matcher.test.cjs`: ℹ tests 13 | ℹ pass 13 | ℹ fail 0
- `npm test`: ℹ tests 35 | ℹ pass 35 | ℹ fail 0
- `npx playwright test`:   45 passed (1.9m)

- توضیح: `npm test` همان `node --test "tests/*.test.cjs"` است. `tests/asr_matcher.test.cjs` بخشی از همین مجموعه است.
- Playwright: پروژه‌های 360/768/1280، `workers: 1`، سرور `node tests/e2e/serve.cjs` روی پورت ۸۰۹۰ (Playwright سروری را که خودش شروع کرده پس از اجرا می‌بند؛ پس از اجرا پورت ۸۰۹۰ بسته بود.).

## 5. وضعیت CRLF و LF

- وضعیت هر فایل در index (`i/`) و working tree (`w/`) از `git ls-files --eol`:
```
i/lf    w/crlf  attr/                 	index.html
i/lf    w/crlf  attr/                 	qf_quran_match.js
i/lf    w/crlf  attr/                 	quran_asr_engines_v5.js
i/lf    w/crlf  attr/                 	quran_asr_fbank.js
i/lf    w/crlf  attr/                 	quran_asr_small_worker.js
i/lf    w/crlf  attr/                 	quran_offline_whisper_worker.js
i/crlf  w/crlf  attr/                 	quran_voice_ai_engine.js
i/lf    w/crlf  attr/                 	sw.js
i/lf    w/crlf  attr/                 	tests/asr_matcher.test.cjs
i/lf    w/crlf  attr/                 	tests/e2e/asr_wiring.spec.cjs
```
- یادداشت: `core.autocrlf=true` فعال است. هشدارهای «LF will be replaced by CRLF» در این مخزن طبیعی‌اند. اسکریپت‌های splice مرحله‌ی قبل CRLF را حفظ کرده و تعداد تطابق هر anchor را یک بار assert می‌کردند.

## 6. ترتیب بارگذاری اسکریپت‌ها (`index.html`)

- همه‌ی خط‌های `<script src>` در `index.html` به ترتیب واقعی (شماره‌ی خط در فایل):
```
4257:  <script src="surahs_data.js"></script>
4258:  <script src="quran_all_pages.js"></script>
4259:  <script src="tafsir_multilingual.js"></script>
4260:  <script src="word_by_word_data.js"></script>
4261:  <script src="tafsir_data.js"></script>
4262:  <script src="tafsir_data_offline.js"></script>
4263:  <script src="tafsir_index_data.js?v=v3_r85"></script>
4264:  <script src="tafsir_ibn_kathir.js?v=v3_r85"></script>
4265:  <script src="mawahib_reader.js?v=v3_r85"></script>
4266:  <script src="ruh_reader.js?v=v3_r85"></script>
4267:  <script src="nami_reader.js?v=v3_r85"></script>
4268:<script src="corner_player.js?v=v3_r111"></script>
4269:  <script src="quran_kurdish_tafsir.js"></script>
4270:<script src="v3_ku_data_bridge.js?v=v3_r85"></script>
4271:  <script src="pdf.min.js"></script>
4272:  <script src="i18n.js?v=v3_r101"></script>
4273:  <script src="qf_quran_match.js?v=v3_r119"></script>
4274:  <script src="quran_voice_ai_engine.js?v=v3_r119"></script>
4275:<script src="quran_asr_engines_v5.js?v=v3_r119"></script>
4276:  <script src="tafsir_nami_audio_data.js?v=v3_r85"></script>
4277:  <script src="sana_skala_data.js?v=v3_r85"></script>
4278:  <script src="sana_skala_ui.js?v=v3_r85"></script>
4279:  <script src="app.js?v=v3_r114"></script>
4280:  <script src="smart_voice_fx.js?v=v3_r111"></script>
9335:  <script src="app_ultimate_extensions.js?v=v3_r116"></script>
9336:  <script src="dalail_chapters_data.js"></script>
9337:  <script src="burda_chapters_data.js"></script>
9338:  <script src="dalail_burda_tajweed_data.js"></script>
9339:  <script src="authentic_duas_azkar_data.js"></script>
9340:  <script src="asmaa_allah_data.js"></script>
9341:  <script src="hujra_lessons_data.js?v=v3_r85"></script>
9342:  <script src="hujra_lessons_engine.js?v=v3_r85"></script>
9343:  <script src="prayer_schedule.js?v=v3_r119"></script>
9344:  <script src="app_v4_master_overhaul.js?v=v3_r119"></script>
9345:  <script src="murajaa_features_engine.js?v=v3_r113"></script>
9346:  <script src="pwa_installer.js?v=v3_r119"></script>
9347:  <script src="v3_enhancements.js?v=v3_r119"></script>
9348:<script src="v3_l10n_runtime.js?v=v3_r110"></script>
9349:  <script src="tafsir_nami_text_data.js?v=v3_r85"></script>
9350:  <script src="nami_tafsir_sync.js?v=v3_r85"></script>
9351:  <script src="tafsir_sheet.js?v=v3_r101"></script>
9352:<script src="tafsir_hub.js?v=v3_r113"></script>
```
- نتیجه: `quran_all_pages.js` (L4258) پیش از اسکریپت‌های ASR بارگذاری می‌شود. وابستگی زمان اجرا (تایید شده از کد): `qfDoQuranWordsMatch` و `matchQuran` `window.QFQuranMatch` و `QURAN_ALL_PAGES` را هنگام فراخوانی می‌خوانند، نه هنگام بارگذاری اسکریپت.

## 7. ورودی‌های precache سرویس‌ورکر (`sw.js`)

- خط‌های واقعی `sw.js` (L33–L40):
```
  './qf_quran_match.js?v=v3_r119',
  './quran_voice_ai_engine.js?v=v3_r119',
  './quran_asr_engines_v5.js?v=v3_r119',
  './quran_asr_small_worker.js?v=v3_r85',
  './quran_asr_fbank.js?v=v3_r85',
  './vendor/ort/ort.wasm.min.js',
  './quran_offline_whisper_worker.js?v=v3_r85',
  './tafsir_nami_audio_data.js?v=v3_r85',
```
- **ناهمخوانی واقعی (تایید شده):** ورودی‌های precache بخش small/offline روی `?v=v3_r85` هستند، اما لودرهای واقعی Worker در کد متفاوت‌اند:
  - `quran_asr_engines_v5.js:297` → `new Worker('quran_asr_small_worker.js?v=v3_r41')`
  - `quran_asr_engines_v5.js:512` و `quran_voice_ai_engine.js:1312` → `new Worker('quran_offline_whisper_worker.js?v=20261206_r107', { type: 'module' })`
  - پیامد: URL کش‌شده با URL درخواستی Worker یکی نیست؛ `caches.match` با `ignoreSearch: true` این را جزئی پوشش می‌دهد، اما این رفتار روی دستگاه واقعی تایید نشده است.
  - این ناهمخوانی گزارش شده و اصلاح نشده است (طبق دستور: بدون تغییر ASR پس از handoff).


## 8. صادرات و سطوح API

- `qf_quran_match.js` (UMD، `root.QFQuranMatch = api` در L11): `createIndex`, `doQuranWordsMatch`, `acceptVerse`, `_EQUIV_SETS` (خروجی برای تست). `acceptVerse` در L206، بلوک export در L212–L220 (`return {…}`).
- `quran_voice_ai_engine.js`: `const QuranVoiceAI = {…}` در L1701–L1882، سپس `window.QuranVoiceAI` در L2282.
- `quran_asr_engines_v5.js`: `window.QuranASR5 = {…}` در L1133–L1163. شامل `matchQuran`، `state`، `startSmallLive`، `stopSmallLive`، `startTajweedLive`، `installFromModal` و `verseText` (تایید شده در بلوک export؛ `runComparison` در export نیست).

## 9. نقشه‌ی تابع‌ها و خطوط (تاییدشده با چاپ خط‌های ابتدا و انتها)

| فایل | تابع/بلوک | بازه‌ی خط | یادداشت |
|---|---|---|---|
| quran_voice_ai_engine.js | GROQ_PROXY_URL / GROQ_DIRECT_URL / getGroqKey / setGroqKey | 20–38 | placeholder پیش‌فرض پروکسی؛ مسیر مستقیم Groq |
| quran_voice_ai_engine.js | CLOUD_ENGINE_CONFIGURED / engineUsable / pickUsableEngine | 101–118 | regex رد placeholder |
| quran_voice_ai_engine.js | normalizeQuranWord | 266–348 | نرمال‌ساز کلمه؛ تغییر نشده |
| quran_voice_ai_engine.js | tokenizeQuranText / normalizeQuranPhrase | 350–364 | |
| quran_voice_ai_engine.js | extractCleanVerseWords | 372–415 | |
| quran_voice_ai_engine.js | doQuranWordsMatch (داخلی aligner) | 484–542 | دست‌نخورده؛ مسیر زنده |
| quran_voice_ai_engine.js | stripOpeningFormulas | 549– (بدنه در بخش ۱۲) | |
| quran_voice_ai_engine.js | createRecitationAligner | 589–813 | feedTokens در داخل |
| quran_voice_ai_engine.js | encodeWav16kMono | 873–906 | |
| quran_voice_ai_engine.js | startLivePcmCapture | 986–1169 | getUserMedia، ScriptProcessor |
| quran_voice_ai_engine.js | fetchCloudTranscriptWithRetry | 1175–1250 | Groq؛ `null` در خطا |
| quran_voice_ai_engine.js | dispatchPcmUtterance | 1252–1303 | |
| quran_voice_ai_engine.js | getOrCreateOfflineWorker | 1310–1348 | `new Worker(…?v=20261206_r107)` |
| quran_voice_ai_engine.js | dispatchToOfflineWorker | 1384–1406 | |
| quran_voice_ai_engine.js | startNativeGoogleListening | 1432–1602 | |
| quran_voice_ai_engine.js | QF_MATCHER_ENABLED + qfDoQuranWordsMatch | 1695–1699 | مسیر عمومی مطابقت از QFQuranMatch |
| quran_asr_engines_v5.js | state | 13–32 | SMALL_MODEL_URL در L34 |
| quran_asr_engines_v5.js | normalizeAr / tokenizeAr | 147–162 | نرمال‌ساز v5؛ تغییر نشده |
| quran_asr_engines_v5.js | buildVerseIndex / quranWordSet | 164–190 | ایندکس آیات v5؛ تغییر نشده |
| quran_asr_engines_v5.js | verseText / lcsLength / QF_MATCHER_ENABLED / matchQuran | 191–226 | matchQuran عمومی |
| quran_asr_engines_v5.js | matchQuranLegacy | 228–261 | مسیر قدیمی؛ پشتیبان |
| quran_asr_engines_v5.js | smallWorker | 295–335 | `new Worker(…?v=v3_r41)` در L297 |
| quran_asr_engines_v5.js | smallTranscribe | 367–376 | |
| quran_asr_engines_v5.js | startSmallLive | 380–449 | timeout ها در داخل |
| quran_asr_engines_v5.js | dispatchSmall | 458–488 | |
| quran_asr_engines_v5.js | stopSmallLive | 490–507 | |
| quran_asr_engines_v5.js | runComparison | 982–1038 | فقط نمایش؛ acceptVerse صدا نمی‌زند |
| quran_asr_small_worker.js | کل فایل | 1–176 | importScripts، expected size، cache |
| qf_quran_match.js | کل فایل | 1–221 | UMD؛ matcher جدید |

## 10. callerها (خروجی واقعی `grep`)

```
./app_ultimate_extensions.js:2470:  if (window.QuranVoiceAI && typeof window.QuranVoiceAI.extractCleanVerseWords === 'function') {
./app_ultimate_extensions.js:2471:    return window.QuranVoiceAI.extractCleanVerseWords(v);
./app_ultimate_extensions.js:2484:  if (!window.QuranVoiceAI || typeof window.QuranVoiceAI.createRecitationAligner !== 'function') return null;
./app_ultimate_extensions.js:2486:    tarteelAligner = window.QuranVoiceAI.createRecitationAligner();
./app_ultimate_extensions.js:2695:  const toks = window.QuranVoiceAI.tokenizeQuranText(txt);
./app_ultimate_extensions.js:2744:  if (window.QuranVoiceAI && typeof window.QuranVoiceAI.startListening === 'function') {
./app_ultimate_extensions.js:2745:    window.QuranVoiceAI.startListening({
./app_ultimate_extensions.js:2757:          const toks = window.QuranVoiceAI.tokenizeQuranText(alts[i]);
./app_ultimate_extensions.js:2758:          if (toks.some(tk => window.QuranVoiceAI.doQuranWordsMatch(tk, expectedWord))) {
./app_ultimate_extensions.js:2893:    try { window.QuranVoiceAI.stopListening(); } catch(e){}
./app_v4_master_overhaul.js:2009:    if (window.QuranVoiceAI && typeof window.QuranVoiceAI.stopListening === 'function') {
./app_v4_master_overhaul.js:2010:      try { window.QuranVoiceAI.stopListening(); } catch (e) {}
./app_v4_master_overhaul.js:2071:    const { normWords } = window.QuranVoiceAI.extractCleanVerseWords(verseObj);
./app_v4_master_overhaul.js:2072:    const quizAligner = window.QuranVoiceAI.createRecitationAligner();
./app_v4_master_overhaul.js:2076:    window.QuranVoiceAI.startListening({
./index.html:7416:              <button type="button" class="nw-engine voice-engine-switch-pill" onclick="QuranVoiceAI.openEngineModal()" title="KI-Motor wählen">
./murajaa_features_engine.js:507:    if (window.QuranVoiceAI && typeof window.QuranVoiceAI.doQuranWordsMatch === 'function') {
./murajaa_features_engine.js:508:      return window.QuranVoiceAI.doQuranWordsMatch(sp, tg);
./murajaa_features_engine.js:514:    if (window.QuranVoiceAI && typeof window.QuranVoiceAI.normalizeQuranWord === 'function') {
./murajaa_features_engine.js:515:      return window.QuranVoiceAI.normalizeQuranWord(w);
./murajaa_features_engine.js:689:    const tokens = (window.QuranVoiceAI && typeof window.QuranVoiceAI.tokenizeQuranText === 'function')
./murajaa_features_engine.js:690:      ? window.QuranVoiceAI.tokenizeQuranText(transcript)
./murajaa_features_engine.js:839:    const engine = window.QuranVoiceAI.getEngine ? window.QuranVoiceAI.getEngine() : 'groq_whisper';
./murajaa_features_engine.js:861:    if (window.QuranVoiceAI && typeof window.QuranVoiceAI.startListening === 'function') {
./murajaa_features_engine.js:862:      window.QuranVoiceAI.startListening({
./murajaa_features_engine.js:872:            const toks = window.QuranVoiceAI.tokenizeQuranText(alts[i]);
./murajaa_features_engine.js:873:            if (toks.some(tk => window.QuranVoiceAI.doQuranWordsMatch(tk, expected))) {
./murajaa_features_engine.js:911:      window.QuranVoiceAI.stopListening();
./murajaa_features_engine.js:1011:            <button type="button" class="voice-engine-switch-pill" onclick="QuranVoiceAI.openEngineModal()" title="تغییر موتور
./murajaa_features_engine.js:1086:      if (window.QuranVoiceAI && typeof window.QuranVoiceAI.extractCleanVerseWords === 'function') {
./murajaa_features_engine.js:1087:        const extracted = window.QuranVoiceAI.extractCleanVerseWords(v);
./qf_quran_match.js:11:  if (root) root.QFQuranMatch = api;
./qf_quran_match.js:88:  function doQuranWordsMatch(a, b) {
./qf_quran_match.js:206:  function acceptVerse(result, apply) {
./qf_quran_match.js:214:    acceptVerse: acceptVerse,
./quran_asr_engines_v5.js:215:  // select a verse, move position or advance highlighting (see QFQuranMatch.acceptVerse).
./quran_asr_engines_v5.js:216:  const QF_MATCHER_ENABLED = true;
./quran_asr_engines_v5.js:219:  function matchQuran(text) {
./quran_asr_engines_v5.js:220:    if (QF_MATCHER_ENABLED && window.QFQuranMatch && typeof QURAN_ALL_PAGES !== 'undefined') {
./quran_asr_engines_v5.js:221:      if (!qfVerseIndex) qfVerseIndex = window.QFQuranMatch.createIndex().buildFromPages(QURAN_ALL_PAGES);
./quran_asr_engines_v5.js:309:        if (window.QuranVoiceAI && window.QuranVoiceAI.refreshStatus) window.QuranVoiceAI.refreshStatus();
./quran_asr_engines_v5.js:464:      const tokens = (window.QuranVoiceAI && window.QuranVoiceAI.tokenizeQuranText)
./quran_asr_engines_v5.js:465:        ? window.QuranVoiceAI.tokenizeQuranText(res.text)
./quran_asr_engines_v5.js:609:            const tokens = window.QuranVoiceAI.tokenizeQuranText(text);
./quran_asr_engines_v5.js:703:      const ready = s.ready || !!(window.QuranVoiceAI && window.QuranVoiceAI.isOfflineReady && window.QuranVoiceAI.isOfflineReady());
./quran_asr_engines_v5.js:718:    const id = (window.QuranVoiceAI && window.QuranVoiceAI.getEngine) ? window.QuranVoiceAI.getEngine() : 'google_speech';
./quran_asr_engines_v5.js:849:    if (id === 'google_speech') { window.QuranVoiceAI.setEngine('google_speech'); closePanel(); return true; }
./quran_asr_engines_v5.js:850:    if (id === 'tarteel') { window.QuranVoiceAI.setEngine('local_whisper'); closePanel(); return true; }
./quran_asr_engines_v5.js:855:      window.QuranVoiceAI.setEngine('quran_asr_small'); closePanel(); return true;
./quran_asr_engines_v5.js:859:      window.QuranVoiceAI.setEngine('tajweedformer'); closePanel(); return true;
./quran_asr_engines_v5.js:863:      window.QuranVoiceAI.setEngine('whisper_quran_ft'); closePanel(); return true;
./quran_asr_engines_v5.js:996:      const m = text ? matchQuran(text) : null;
./quran_asr_engines_v5.js:1023:      const ready = state.tarteel.ready || (window.QuranVoiceAI && window.QuranVoiceAI.isOfflineReady && window.QuranVoiceAI.isOfflineReady
./quran_voice_ai_engine.js:112:    if (engineId === 'quran_asr_small') return !!(window.QuranASR5 && window.QuranASR5.state.small.installed);
./quran_voice_ai_engine.js:113:    if (engineId === 'tajweedformer') return !!(window.QuranASR5 && window.QuranASR5.state.tajweed.ready);
./quran_voice_ai_engine.js:114:    if (engineId === 'whisper_quran_ft') return !!(window.QuranASR5 && window.QuranASR5.state.whisperFt.endpoint);
./quran_voice_ai_engine.js:484:  function doQuranWordsMatch(spokenRaw, targetRaw) {
./quran_voice_ai_engine.js:589:  function createRecitationAligner() {
./quran_voice_ai_engine.js:667:            if (doQuranWordsMatch(sw, tw)) {
./quran_voice_ai_engine.js:676:            if (sw === muqSeq[muqattaatProgress] || doQuranWordsMatch(sw, muqSeq[muqattaatProgress])) {
./quran_voice_ai_engine.js:694:          if (doQuranWordsMatch(sw, tw)) {
./quran_voice_ai_engine.js:705:            if (doQuranWordsMatch(joinedSpoken, tw)) {
./quran_voice_ai_engine.js:717:            if (doQuranWordsMatch(sw, joinedTarget)) {
./quran_voice_ai_engine.js:727:          if (cursor > 0 && doQuranWordsMatch(sw, targetNormWords[cursor - 1])) {
./quran_voice_ai_engine.js:737:              if (doQuranWordsMatch(sw, targetNormWords[b])) {
./quran_voice_ai_engine.js:739:                const nextConfirms = (sIdx + 1 < tokens.length && b + 1 < T && doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[b + 1]))
./quran_voice_ai_engine.js:760:            doQuranWordsMatch(sw, targetNormWords[cursor + 1]) &&
./quran_voice_ai_engine.js:761:            doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[cursor + 2])
./quran_voice_ai_engine.js:776:              if (doQuranWordsMatch(sw, targetNormWords[p]) && doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[p + 1])) {
./quran_voice_ai_engine.js:934:        if (!pNorm || !cNorm || !doQuranWordsMatch(cNorm, pNorm)) {
./quran_voice_ai_engine.js:1662:      QuranVoiceAI.stopListening();
./quran_voice_ai_engine.js:1678:      setTimeout(() => QuranVoiceAI.startListening(savedCallbacks), 120);
./quran_voice_ai_engine.js:1695:  const QF_MATCHER_ENABLED = true;
./quran_voice_ai_engine.js:1697:    if (QF_MATCHER_ENABLED && window.QFQuranMatch) return window.QFQuranMatch.doQuranWordsMatch(spoken, target);
./quran_voice_ai_engine.js:1698:    return doQuranWordsMatch(spoken, target);
./quran_voice_ai_engine.js:1718:    createRecitationAligner,
./quran_voice_ai_engine.js:1773:      QuranVoiceAI.stopListening();
./quran_voice_ai_engine.js:1805:        if (window.QuranASR5 && window.QuranASR5.startSmallLive) {
./quran_voice_ai_engine.js:1806:          window.QuranASR5.startSmallLive(callbacks).then((ok) => {
./quran_voice_ai_engine.js:1817:        if (window.QuranASR5 && window.QuranASR5.startTajweedLive) {
```

- یادداشت‌های تاییدشده:
  - `acceptVerse` هیچ caller تولیدی ندارد. فقط تعریف، توضیح (کامنت) در `quran_asr_engines_v5.js:215` و تست‌ها.
  - `matchQuran` فقط در `runComparison` (L996) و export (L1133–L1163) استفاده می‌شود.
  - مسیر زنده‌ی تطابق (aligner) از `doQuranWordsMatch` داخلی خود (L484) استفاده می‌کند، نه از `QFQuranMatch`.
  - callerهای خارجی `doQuranWordsMatch` در `app_ultimate_extensions.js` (~L2758) و `murajaa_features_engine.js` (~L507–508، ~L873) هستند.

## 11. شکل بازگشتی (return shape)

- `QFQuranMatch.Index.prototype.match(text)`:
  - اگر توکنی نباشد: `null` (تایید: `qf_quran_match.js`، شروع تابع `match` در L161 و شرط تهی بودن).
  - بدون کاندید: `{surah:0, ayah:0, rank:0, coverage:0, shared:0, words, confident:false}` (L185–186).
  - کاندید: `{surah, ayah, rank, coverage, shared, words, confident}` (L196–199).
  - قاعده‌ی `confident` (L192–194): `toks.length>=3 && best>=3 && coverage>=0.8 && ((best-second)>=2 || (coverage===1 && second/toks.length<0.85))`.
- `QuranASR5.matchQuran(text)` (L219–226): همیشه شیء برمی‌گرداند؛ اگر QF فعال و آماده باشد، نتیجه‌ی QF یا `QF_NO_MATCH` کپی‌شده؛ در غیر این صورت `matchQuranLegacy`.
- `QFQuranMatch.acceptVerse(result, apply)` (L206): فقط وقتی `confident === true && surah > 0` باشد `apply(result)` را صدا می‌زند و `true` برمی‌گرداند؛ در غیر این صورت `false`.
- `fetchCloudTranscriptWithRetry` (L1175–1250): در شکست `null`. اگر نه proxy و نه کلید باشد، بلافاصله `null`.

## 12. کد دقیق فعلی (بدنه‌ی توابع از فایل‌های مخزن، بازه‌ی خط تاییدشده)

> هر بلوک با `tr -d '\r'` از فایل واقعی استخراج شده و عیناً آمده است. شماره‌ی خط ابتدای بلوک در عنوان آمده است. CRLF حذف شده است (فقط برای خواندن).

### `quran_voice_ai_engine.js` L20–L38 — Groq URL/keys

```js
  const GROQ_PROXY_URL = (typeof window.QURAN_GROQ_PROXY_URL === 'string' && window.QURAN_GROQ_PROXY_URL.trim())
    ? window.QURAN_GROQ_PROXY_URL.trim()
    : 'https://quran-voice-proxy.YOUR-SUBDOMAIN.workers.dev/api/transcribe';

  // Optional user-supplied Groq key: the shipped proxy is a placeholder, so the
  // cloud engine is enabled either by a real proxy URL or by a key the user pastes
  // into the engine dialog (kept locally, sent only to api.groq.com).
  const GROQ_DIRECT_URL = 'https://api.groq.com/openai/v1/audio/transcriptions';
  const GROQ_KEY_STORAGE = 'quran_groq_api_key';
  function getGroqKey() {
    try { return (localStorage.getItem(GROQ_KEY_STORAGE) || '').trim(); } catch (e) { return ''; }
  }
  function setGroqKey(key) {
    try {
      const k = String(key || '').trim();
      if (k) localStorage.setItem(GROQ_KEY_STORAGE, k); else localStorage.removeItem(GROQ_KEY_STORAGE);
    } catch (e) {}
  }
  function isCloudConfigured() { return CLOUD_ENGINE_CONFIGURED || !!getGroqKey(); }
```

### `quran_voice_ai_engine.js` L101–L118 — engine usability

```js
  const CLOUD_ENGINE_CONFIGURED = !/YOUR-SUBDOMAIN|example\.com|\/\/\s*$/i.test(GROQ_PROXY_URL);

  function isNativeSpeechSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function engineUsable(engineId) {
    if (engineId === 'groq_whisper') return isCloudConfigured();
    if (engineId === 'local_whisper') return true; // works after the one-time model download
    if (engineId === 'google_speech') return isNativeSpeechSupported();
    // Experimental engines only count as usable once their own adapter proved it.
    if (engineId === 'quran_asr_small') return !!(window.QuranASR5 && window.QuranASR5.state.small.installed);
    if (engineId === 'tajweedformer') return !!(window.QuranASR5 && window.QuranASR5.state.tajweed.ready);
    if (engineId === 'whisper_quran_ft') return !!(window.QuranASR5 && window.QuranASR5.state.whisperFt.endpoint);
    return false;
  }

  function pickUsableEngine() {
```

### `quran_voice_ai_engine.js` L266–L348 — normalizeQuranWord

```js
  function normalizeQuranWord(word) {
    if (!word) return '';
    let s = String(word).trim();
    if (!s) return '';

    if (s === '1000' || s === '١٠٠٠' || s === '١۰۰۰') return 'الف';

    // 1. Strip Quranic stop signs, rub el hizb, sajdah, ayah numbers
    s = s.replace(/[\u06D6-\u06ED\u0600-\u060F\u06DD\u06DE۞۩۝]/g, '');

    // 2. Remove tashkeel & maddah EXCEPT dagger alef (\u0670)
    s = s.replace(/[\u064B-\u065F\u0640]/g, '');

    // 3. Uthmani Waw/Yaa + Dagger-Alef orthography BEFORE generic \u0670 -> ا
    s = s.replace(/صلو\u0670?[ةه]/g, 'صلاه')
         .replace(/زكو\u0670?[ةه]/g, 'زكاه')
         .replace(/حيو\u0670?[ةه]/g, 'حياه')
         .replace(/غدو\u0670?[ةه]/g, 'غداه')
         .replace(/مشكو\u0670?[ةه]/g, 'مشكاه')
         .replace(/نجو\u0670?[ةه]/g, 'نجاه')
         .replace(/منو\u0670?[ةه]/g, 'مناه')
         .replace(/ربو\u0670?ا?/g, 'ربا')
         .replace(/تور[\u0649\u064A]\u0670?[ةه]/g, 'توراه');

    // 4. Strip dagger alef immediately after Alef Maqsura (\u0649) or Alef (so علىٰ -> علي, NOT عليا)
    s = s.replace(/([\u0649\u0627\u0622\u0623\u0625\u0671])\u0670/g, '$1');

    // 5. Convert remaining Uthmani dagger alef to standard Alef (الكتٰب -> الكتاب)
    s = s.replace(/\u0670/g, 'ا');

    // 6. Unify Alef variants
    s = s.replace(/[\u0622\u0623\u0625\u0671]/g, 'ا');

    // 7. Silent plural Waw-Alif BEFORE stripping hamza (so كفروا -> كفرو, while سواء stays سوا)
    s = s.replace(/وا$/g, 'و');

    // 8. Unify Hamza seats
    s = s.replace(/ءا/g, 'ا')
         .replace(/ؤ/g, 'و')
         .replace(/ئ/g, 'ي')
         .replace(/ستهزءون/g, 'ستهزيون')
         .replace(/خاسءين/g, 'خاسيين')
         .replace(/صابءين/g, 'صابيين')
         .replace(/ء/g, '');

    // 9. Unify Yaa / Alef Maqsura / Taa Marbuta / Kaf
    s = s.replace(/[\u0649\u064A\u06CC]/g, 'ي');
    s = s.replace(/ة/g, 'ه');
    s = s.replace(/[\u0643\u06A9\u06AA]/g, 'ك');

    // 10. Collapse elongated Madd letters
    s = s.replace(/ا+/g, 'ا').replace(/ي+/g, 'ي').replace(/و+/g, 'و');

    // 11. Keep Arabic letters only
    s = s.replace(/[^\u0621-\u064A]/g, '');
    if (!s) return '';

    // 12. Canonicalize Uthmani demonstratives, pronouns & names
    s = s.replace(/^([وفبكل]?)هاذا$/, '$1هذا')
         .replace(/^([وفبكل]?)هاذه$/, '$1هذه')
         .replace(/^([وفبكل]?)هاولاء?$/, '$1هولا')
         .replace(/^([وفبكل]?)هولاء?$/, '$1هولا')
         .replace(/^([وفبكل]?)هاكذا$/, '$1هكذا')
         .replace(/^([وفبكل]?)ذالك(م|ما|ن)?$/, '$1ذلك$2')
         .replace(/^([وف]?)لاكن(ه|هم|كم|ا|نا)?$/, '$1لكن$2')
         .replace(/^([وف]?)اولايك(م)?$/, '$1اوليك$2')
         .replace(/^([وفبكل]?)الرحمان$/, '$1الرحمن')
         .replace(/^رحمان$/, 'رحمن')
         .replace(/^([وفبكل]?)الصراط$/, '$1السراط')
         .replace(/^صراط$/, 'سراط')
         .replace(/^([وفبكل]?)الاه(كم|نا|هم|ي|ين|ا)?$/, '$1اله$2')
         .replace(/^([وفبكل]?)ابراهم$/, '$1ابراهيم')
         .replace(/^([وفبكل]?)اسمعيل$/, '$1اسماعيل')
         .replace(/^([وفبكل]?)اسحق$/, '$1اسحاق')
         .replace(/^([وفبكل]?)هرون$/, '$1هارون')
         .replace(/^([وفبكل]?)سليمن$/, '$1سليمان')
         .replace(/^([وفبكل]?)(ال)?ملئكه$/, '$1$2ملايكه')
         .replace(/^ياسين$/, 'يس')
         .replace(/^طاها$/, 'طه')
         .replace(/^حاميم$/, 'حم');

    return s;
  }
```

### `quran_voice_ai_engine.js` L350–L364 — tokenizeQuranText / normalizeQuranPhrase

```js
  function tokenizeQuranText(text) {
    if (!text) return [];
    const pre = normalizeMuqattaatPhrase(text);
    const rawParts = pre.split(/\s+/).filter(Boolean);
    const out = [];
    for (let i = 0; i < rawParts.length; i++) {
      const n = normalizeQuranWord(rawParts[i]);
      if (n) out.push(n);
    }
    return out;
  }

  function normalizeQuranPhrase(text) {
    return tokenizeQuranText(text).join(' ');
  }
```

### `quran_voice_ai_engine.js` L372–L415 — extractCleanVerseWords

```js
  function extractCleanVerseWords(verseObj) {
    if (!verseObj || !verseObj.ar) return { displayWords: [], normWords: [] };
    let rawAr = String(verseObj.ar).trim();

    let rawTokens = rawAr.split(/\s+/).filter(Boolean);

    // Reliably strip 4-word Bismillah prefix from Ayah 1 of Surahs 2..114 (except Surah 1 & Surah 9)
    if (verseObj.num === 1 && verseObj.surahNum !== 1 && verseObj.surahNum !== 9) {
      let checkIdx = 0;
      if (rawTokens[0] && !normalizeQuranWord(rawTokens[0])) checkIdx = 1; // leading ۞ if any
      if (
        rawTokens.length >= checkIdx + 4 &&
        normalizeQuranWord(rawTokens[checkIdx]) === 'بسم' &&
        normalizeQuranWord(rawTokens[checkIdx + 1]) === 'الله' &&
        normalizeQuranWord(rawTokens[checkIdx + 2]) === 'الرحمن' &&
        normalizeQuranWord(rawTokens[checkIdx + 3]) === 'الرحيم'
      ) {
        rawTokens = rawTokens.slice(checkIdx + 4);
      }
    }

    const displayWords = [];
    const normWords = [];
    let pendingLeadingSymbol = '';

    for (let i = 0; i < rawTokens.length; i++) {
      const tok = rawTokens[i];
      const norm = normalizeQuranWord(tok);
      if (!norm) {
        // Token is purely a stop sign / hizb mark (e.g. ۛ, ۖ, ۞)
        if (displayWords.length > 0) {
          displayWords[displayWords.length - 1] += '\u00A0' + tok;
        } else {
          pendingLeadingSymbol = tok + '\u00A0';
        }
      } else {
        displayWords.push(pendingLeadingSymbol + tok);
        pendingLeadingSymbol = '';
        normWords.push(norm);
      }
    }

    return { displayWords, normWords };
  }
```

### `quran_voice_ai_engine.js` L484–L542 — doQuranWordsMatch (داخلی aligner)

```js
  function doQuranWordsMatch(spokenRaw, targetRaw) {
    const n1 = normalizeQuranWord(spokenRaw);
    const n2 = normalizeQuranWord(targetRaw);
    if (!n1 || !n2) return false;
    if (n1 === n2) return true;

    // Qira'at & well-known Quranic pairs
    if ((n1 === 'مالك' && n2 === 'ملك') || (n1 === 'ملك' && n2 === 'مالك')) return true;

    // Tajweed nasal assimilation (Idgham/Iqlab fused forms)
    if (
      (n1 === 'ميقول' && n2 === 'منيقول') ||
      (n1 === 'مربهم' && n2 === 'منربهم') ||
      (n1 === 'ممبعد' && n2 === 'منبعد')
    ) return true;

    // Non-native phonetic exact match (e.g. السرات == الصراط, زلك == ذلك, المستكيم == المستقيم)
    const p1 = toPhoneticRoot(n1);
    const p2 = toPhoneticRoot(n2);
    if (p1 === p2 && p1.length >= 2) return true;

    // Short words (<= 3 chars, e.g. لا, في, من, ما, الم, يس, طه, حم, ص, ق, ن) MUST match exactly above!
    if (n1.length <= 3 || n2.length <= 3) return false;

    // Compare roots AFTER stripping 'ال' / 'و' so 'الرحمن' vs 'الكتاب' has 0% false overlap!
    const root1 = stripDefinitePrefix(n1);
    const root2 = stripDefinitePrefix(n2);
    if (root1 === root2 && root1.length >= 3) {
      // Only allow prefix difference if spoken & target don't contradict meaning (length diff <= 2)
      if (Math.abs(n1.length - n2.length) <= 2) return true;
    }

    const pRoot1 = toPhoneticRoot(root1);
    const pRoot2 = toPhoneticRoot(root2);
    if (pRoot1 === pRoot2 && pRoot1.length >= 3 && Math.abs(n1.length - n2.length) <= 2) {
      return true;
    }

    // Strict edit distance for longer words (>= 5 chars): at most 1 char difference on >=5-char root
    if (root1.length >= 4 && root2.length >= 4 && Math.abs(root1.length - root2.length) <= 1) {
      const dist = editDistance(pRoot1, pRoot2);
      const maxL = Math.max(pRoot1.length, pRoot2.length);
      if (dist <= 1 && (1 - dist / maxL) >= 0.80) {
        return true;
      }
    }

    // r106: long Quranic words (roots >= 6 chars) tolerate up to 2 char differences (>= 75% alike).
    // Generic Arabic STT routinely mis-hears 2 letters inside long recited words (e.g. يستنطئك / يستنبئك).
    if (root1.length >= 6 && root2.length >= 6 && Math.abs(root1.length - root2.length) <= 2) {
      const dist2 = editDistance(pRoot1, pRoot2);
      const maxL2 = Math.max(pRoot1.length, pRoot2.length);
      if (dist2 <= 2 && (1 - dist2 / maxL2) >= 0.75) {
        return true;
      }
    }

    return false;
  }
```

### `quran_voice_ai_engine.js` L549–L584 — stripOpeningFormulas

```js
  function stripOpeningFormulas(tokens, targetStartsWithBasmalah) {
    if (!tokens || tokens.length === 0) {
      return { tokens: [], sawIstiadhah: false, sawBasmalah: false };
    }
    let idx = 0;
    let sawIstiadhah = false;
    let sawBasmalah = false;

    const istiadhahSet = new Set(['اعوذ', 'بالله', 'من', 'الشيطان', 'الرجيم', 'السميع', 'العليم']);
    while (idx < tokens.length && istiadhahSet.has(tokens[idx])) {
      // Only treat 'من' or 'بالله' as Isti'adhah if 'اعوذ' or 'الشيطان' or 'الرجيم' is present near start
      if (tokens[idx] === 'اعوذ' || tokens.includes('الشيطان') || tokens.includes('الرجيم')) {
        sawIstiadhah = true;
        idx++;
      } else {
        break;
      }
    }

    if (!targetStartsWithBasmalah && idx < tokens.length) {
      // Check for full or partial Basmalah spoken at start of a Surah (e.g. before الم in Al-Baqarah)
      const basmalahWords = ['بسم', 'الله', 'الرحمن', 'الرحيم'];
      if (tokens[idx] === 'بسم' || (tokens[idx] === 'الله' && tokens[idx + 1] === 'الرحمن')) {
        sawBasmalah = true;
        while (idx < tokens.length && basmalahWords.includes(tokens[idx])) {
          idx++;
        }
      }
    }

    return {
      tokens: tokens.slice(idx),
      sawIstiadhah,
      sawBasmalah
    };
  }
```

### `quran_voice_ai_engine.js` L589–L813 — createRecitationAligner

```js
  function createRecitationAligner() {
    let targetNormWords = [];
    let cursor = 0;          // Current active position where reciter is speaking (can backtrack!)
    let frontier = 0;        // Highest word index revealed so far (monotonic reveal progress)
    let muqattaatProgress = 0; // Tracks split ['الف', 'لام', 'ميم'] tokens if spoken separately

    return {
      setTargetWords(normWords, initialRevealed = 0) {
        targetNormWords = Array.isArray(normWords) ? normWords.slice() : [];
        cursor = Math.max(0, Math.min(targetNormWords.length, initialRevealed));
        frontier = cursor;
        muqattaatProgress = 0;
      },

      reset() {
        cursor = 0;
        frontier = 0;
        muqattaatProgress = 0;
      },

      getState() {
        return {
          cursor,
          frontier,
          totalWords: targetNormWords.length,
          isComplete: targetNormWords.length > 0 && frontier >= targetNormWords.length
        };
      },

      /**
       * Feeds newly spoken normalized delta tokens into the stateful aligner.
       * Returns:
       * {
       *   matchedWords: frontier,
       *   cursor,
       *   totalWords,
       *   isComplete,
       *   didAdvance,
       *   didBacktrack,
       *   sawBasmalah,
       *   sawIstiadhah,
       *   remainingTokens // Unconsumed tokens AFTER completing the ayah (for instant next-ayah carry-over!)
       * }
       */
      feedTokens(rawOrNormTokens, options = {}) {
        const T = targetNormWords.length;
        if (T === 0) {
          return {
            matchedWords: 0, cursor: 0, totalWords: 0, isComplete: false,
            didAdvance: false, didBacktrack: false, sawBasmalah: false, sawIstiadhah: false,
            remainingTokens: []
          };
        }

        const targetStartsWithBasmalah = (targetNormWords[0] === 'بسم');
        let tokens = rawOrNormTokens.map(normalizeQuranWord).filter(Boolean);

        // Strip opening Isti'adhah / Basmalah only when at start of verse (frontier === 0)
        let sawBasmalah = false;
        let sawIstiadhah = false;
        if (frontier === 0 && options.allowOpeningBasmalah !== false) {
          const stripped = stripOpeningFormulas(tokens, targetStartsWithBasmalah);
          tokens = stripped.tokens;
          sawBasmalah = stripped.sawBasmalah;
          sawIstiadhah = stripped.sawIstiadhah;
        }

        const prevFrontier = frontier;
        let didBacktrack = false;
        let sIdx = 0;

        while (sIdx < tokens.length && frontier < T) {
          const sw = tokens[sIdx];
          const tw = targetNormWords[cursor];

          // A. Check split Muqatta'at letter-by-letter sequence (e.g. 'الف' -> 'لام' -> 'ميم' for 'الم')
          const muqSeq = MUQATTAAT_SEQUENCES[tw];
          if (muqSeq) {
            if (doQuranWordsMatch(sw, tw)) {
              // Matched whole 'الم' directly
              cursor++;
              if (cursor > frontier) frontier = cursor;
              muqattaatProgress = 0;
              sIdx++;
              continue;
            }
            // Check if spoken tokens starting at sIdx match the full remaining letter names
            if (sw === muqSeq[muqattaatProgress] || doQuranWordsMatch(sw, muqSeq[muqattaatProgress])) {
              muqattaatProgress++;
              sIdx++;
              if (muqattaatProgress >= muqSeq.length) {
                cursor++;
                if (cursor > frontier) frontier = cursor;
                muqattaatProgress = 0;
              }
              continue;
            } else if (sw === muqSeq[0]) {
              // Restarted saying 'الف...'
              muqattaatProgress = 1;
              sIdx++;
              continue;
            }
          }

          // B. Direct 1-to-1 match at current cursor
          if (doQuranWordsMatch(sw, tw)) {
            cursor++;
            if (cursor > frontier) frontier = cursor;
            muqattaatProgress = 0;
            sIdx++;
            continue;
          }

          // C. Compound 2 spoken tokens -> 1 Uthmani word (e.g. 'يا' + 'ايها' -> 'يايها', 'ها' + 'انتم' -> 'هانتم')
          if (sIdx + 1 < tokens.length) {
            const joinedSpoken = normalizeQuranWord(sw + tokens[sIdx + 1]);
            if (doQuranWordsMatch(joinedSpoken, tw)) {
              cursor++;
              if (cursor > frontier) frontier = cursor;
              muqattaatProgress = 0;
              sIdx += 2;
              continue;
            }
          }

          // D. Compound 1 spoken token -> 2 target words (e.g. 'انلا'/'الا' -> 'ان' + 'لا', 'مما' -> 'من' + 'ما')
          if (cursor + 1 < T) {
            const joinedTarget = normalizeQuranWord(tw + targetNormWords[cursor + 1]);
            if (doQuranWordsMatch(sw, joinedTarget)) {
              cursor += 2;
              if (cursor > frontier) frontier = cursor;
              muqattaatProgress = 0;
              sIdx++;
              continue;
            }
          }

          // E. Immediate single-word repetition: user repeated the word they JUST spoke (cursor - 1)
          if (cursor > 0 && doQuranWordsMatch(sw, targetNormWords[cursor - 1])) {
            sIdx++;
            continue;
          }

          // F. Multi-word Backtracking (Waqf & Ibtida'): user paused, went back several words in this ayah, and re-recited!
          if (cursor > 1) {
            let backtrackPos = -1;
            const maxBack = Math.max(0, cursor - 12);
            for (let b = cursor - 2; b >= maxBack; b--) {
              if (doQuranWordsMatch(sw, targetNormWords[b])) {
                // Require either a distinctive word (>= 4 letters) OR 2-word confirmation so short 'في'/'من' doesn't false-rewind
                const nextConfirms = (sIdx + 1 < tokens.length && b + 1 < T && doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[b + 1]));
                if (targetNormWords[b].length >= 4 || nextConfirms || b === 0) {
                  backtrackPos = b;
                  break;
                }
              }
            }
            if (backtrackPos !== -1) {
              cursor = backtrackPos + 1;
              didBacktrack = true;
              muqattaatProgress = 0;
              sIdx++;
              continue;
            }
          }

          // G. Safe 1-word micro-bridge ONLY if STT dropped a tiny particle AND the user clearly spoke TWO consecutive exact words ahead
          if (
            cursor + 2 < T &&
            sIdx + 1 < tokens.length &&
            targetNormWords[cursor].length <= 3 &&
            doQuranWordsMatch(sw, targetNormWords[cursor + 1]) &&
            doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[cursor + 2])
          ) {
            cursor += 3;
            if (cursor > frontier) frontier = cursor;
            sIdx += 2;
            continue;
          }

          // I. Forward jump (r106): the reciter started mid-ayah or skipped a passage ahead.
          //    Strict gate so common short words can never hijack the aligner:
          //    the ahead word must match AND the NEXT spoken token must confirm the following target word.
          if (cursor + 1 < T && sIdx + 1 < tokens.length) {
            const maxAhead = Math.min(T - 1, cursor + 10);
            let jumpPos = -1;
            for (let p = cursor + 1; p <= maxAhead; p++) {
              if (doQuranWordsMatch(sw, targetNormWords[p]) && doQuranWordsMatch(tokens[sIdx + 1], targetNormWords[p + 1])) {
                // A distinctive word (>= 4 letters) anywhere, or two 3-letter words in a row
                if (targetNormWords[p].length >= 4 || (targetNormWords[p].length >= 3 && targetNormWords[p + 1].length >= 3)) {
                  jumpPos = p;
                  break;
                }
              }
            }
            if (jumpPos !== -1) {
              cursor = jumpPos + 1;
              if (cursor > frontier) frontier = cursor;
              muqattaatProgress = 0;
              sIdx++;
              continue;
            }
          }

          // H. Spoken word did NOT match expected word -> DO NOT ADVANCE (Never auto-fill wrong words!)
          sIdx++;
        }

        const isComplete = frontier >= T;
        const remainingTokens = isComplete ? tokens.slice(sIdx) : [];

        return {
          matchedWords: frontier,
          cursor,
          totalWords: T,
          isComplete,
          didAdvance: frontier > prevFrontier,
          didBacktrack,
          sawBasmalah,
          sawIstiadhah,
          remainingTokens
        };
      }
    };
  }
```

### `quran_voice_ai_engine.js` L873–L906 — encodeWav16kMono

```js
  function encodeWav16kMono(float32Samples) {
    const numSamples = float32Samples.length;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    function writeAscii(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true);      // PCM chunk size
    view.setUint16(20, 1, true);       // PCM format = 1
    view.setUint16(22, 1, true);       // Mono = 1 channel
    view.setUint32(24, 16000, true);   // 16000 Hz
    view.setUint32(28, 32000, true);   // Byte rate (16000 * 2)
    view.setUint16(32, 2, true);       // Block align
    view.setUint16(34, 16, true);      // 16-bit samples
    writeAscii(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const s = Math.max(-1, Math.min(1, float32Samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      offset += 2;
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }
```

### `quran_voice_ai_engine.js` L986–L1169 — startLivePcmCapture

```js
  async function startLivePcmCapture(mode, callbacks) {
    const myBootId = ++captureBootId;
    const myFlushToken = ++sessionFlushToken;

    clearFlushState();
    abortInFlightCloudRequests();
    if (offlineWorker) {
      try { offlineWorker.postMessage({ type: 'clear_queue' }); } catch (e) {}
    }
    cleanupAudioPipeline();

    dispatchSeqCounter = 0;
    nextExpectedSeq = 1;
    pendingSeqResults.clear();
    overlapSeqSet.clear();
    nextChunkHasOverlap = false;
    prevEmittedTokens = [];
    pcmChunks16k = [];
    pcmSampleCount = 0;
    preRollBuffer = new Float32Array(0);
    noiseFloorRms = 0.004;
    isSpeechActive = false;
    speechStartMs = 0;
    lastVoiceMs = 0;
    peakChunkRms = 0;

    if (mode === 'local_whisper') {
      const ok = await ensureOfflineWorkerReady(callbacks);
      if (!ok || myBootId !== captureBootId) return;
    }

    let acquiredStream = null;
    try {
      acquiredStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
    } catch (err) {
      if (myBootId !== captureBootId) return;
      console.warn('[QuranVoiceAI] Mic permission error:', err);
      isCurrentlyListening = false;
      if (callbacks && callbacks.onError) callbacks.onError('not-allowed');
      return;
    }

    // Guard against rapid Start/Stop while getUserMedia prompt/device was opening
    if (myBootId !== captureBootId) {
      try { acquiredStream.getTracks().forEach(t => t.stop()); } catch (e) {}
      return;
    }
    micStream = acquiredStream;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const createdCtx = new AudioCtx();
    if (createdCtx.state === 'suspended') {
      try { await createdCtx.resume(); } catch (e) {}
    }

    if (myBootId !== captureBootId) {
      try { acquiredStream.getTracks().forEach(t => t.stop()); } catch (e) {}
      try { createdCtx.close(); } catch (e) {}
      if (micStream === acquiredStream) micStream = null;
      return;
    }
    audioCtx = createdCtx;

    const nativeRate = audioCtx.sampleRate || 48000;
    sourceNode = audioCtx.createMediaStreamSource(micStream);
    processorNode = audioCtx.createScriptProcessor(4096, 1, 1);
    muteGainNode = audioCtx.createGain();
    muteGainNode.gain.value = 0;

    isCurrentlyListening = true;
    if (callbacks && callbacks.onStart) callbacks.onStart();

    processorNode.onaudioprocess = (ev) => {
      if (!isCurrentlyListening || myBootId !== captureBootId) return;
      const input = ev.inputBuffer.getChannelData(0);
      const chunk16k = downsampleTo16k(input, nativeRate);

      // Compute RMS energy
      let sumSq = 0;
      for (let i = 0; i < chunk16k.length; i++) {
        sumSq += chunk16k[i] * chunk16k[i];
      }
      const rms = Math.sqrt(sumSq / Math.max(1, chunk16k.length));
      const now = Date.now();

      // Lowered 0.007 floor preserves quiet Tajweed endings while still tracking room noise
      const voiceThreshold = Math.max(0.007, Math.min(0.036, noiseFloorRms * 2.5));

      if (rms > voiceThreshold) {
        if (!isSpeechActive) {
          isSpeechActive = true;
          speechStartMs = now;
          peakChunkRms = rms;
          if (preRollBuffer.length > 0) {
            pcmChunks16k.push(preRollBuffer);
            pcmSampleCount += preRollBuffer.length;
            preRollBuffer = new Float32Array(0);
          }
        } else if (rms > peakChunkRms) {
          peakChunkRms = rms;
        }
        lastVoiceMs = now;
        pcmChunks16k.push(chunk16k);
        pcmSampleCount += chunk16k.length;

        // Continuous unbroken recitation >= 5.5s -> split at quietest valley in last 600ms with 250ms overlap
        const speechDur = now - speechStartMs;
        if (speechDur >= 5500 && pcmSampleCount >= 16000 * 4.5) {
          const full = mergeFloat32Chunks(pcmChunks16k, pcmSampleCount);
          const searchStart = Math.max(16000 * 2, full.length - 9600); // last 600ms
          const win = 800; // 50ms window
          let bestValleyIdx = full.length;
          let minWinEnergy = Infinity;
          for (let p = searchStart; p + win <= full.length; p += 320) {
            let e = 0;
            for (let k = p; k < p + win; k++) e += full[k] * full[k];
            if (e < minWinEnergy) {
              minWinEnergy = e;
              bestValleyIdx = p + Math.floor(win / 2);
            }
          }
          const toSend = full.slice(0, bestValleyIdx);
          const overlapSamples = 4000; // 250ms overlap prevents mid-word / Madd vowel clipping
          const overlapStart = Math.max(0, bestValleyIdx - overlapSamples);
          const tail = full.slice(overlapStart);
          const curWasOverlap = nextChunkHasOverlap;

          pcmChunks16k = tail.length > 0 ? [tail] : [];
          pcmSampleCount = tail.length;
          speechStartMs = now - Math.round((tail.length / 16000) * 1000);
          const capturedPeak = peakChunkRms;
          peakChunkRms = rms;
          nextChunkHasOverlap = true;

          dispatchPcmUtterance(mode, toSend, capturedPeak, callbacks, {
            isOverlap: curWasOverlap,
            flushToken: myFlushToken
          });
        }
      } else {
        if (isSpeechActive) {
          pcmChunks16k.push(chunk16k);
          pcmSampleCount += chunk16k.length;
          const silenceDur = now - lastVoiceMs;
          // 750ms breath pause -> natural Hafs/Tarteel pause tolerance without cutting Madd
          if (silenceDur >= 750) {
            const full = mergeFloat32Chunks(pcmChunks16k, pcmSampleCount);
            const capturedPeak = peakChunkRms;
            const curWasOverlap = nextChunkHasOverlap;
            pcmChunks16k = [];
            pcmSampleCount = 0;
            isSpeechActive = false;
            peakChunkRms = 0;
            nextChunkHasOverlap = false;
            if (full.length >= 3200) { // >= 0.20s
              dispatchPcmUtterance(mode, full, capturedPeak, callbacks, {
                isOverlap: curWasOverlap,
                flushToken: myFlushToken
              });
            }
          }
        } else {
          // Adapt noise floor smoothly during silence & keep ~250ms pre-roll so initial consonants are never clipped
          noiseFloorRms = Math.min(0.018, noiseFloorRms * 0.96 + rms * 0.04);
          const combined = new Float32Array(preRollBuffer.length + chunk16k.length);
          combined.set(preRollBuffer, 0);
          combined.set(chunk16k, preRollBuffer.length);
          const maxPreRoll = 4000; // 250ms at 16kHz
          preRollBuffer = combined.length > maxPreRoll ? combined.slice(combined.length - maxPreRoll) : combined;
        }
      }
    };

    sourceNode.connect(processorNode);
    processorNode.connect(muteGainNode);
    muteGainNode.connect(audioCtx.destination);
  }
```

### `quran_voice_ai_engine.js` L1175–L1250 — fetchCloudTranscriptWithRetry

```js
  async function fetchCloudTranscriptWithRetry(wavBlob, token) {
    const maxRetries = 2;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      if (token !== sessionFlushToken) return null;

      const useProxy = CLOUD_ENGINE_CONFIGURED;
      const apiKey = getGroqKey();
      if (!useProxy && !apiKey) return null;

      const fd = new FormData();
      let endpoint = GROQ_PROXY_URL;
      const headers = {};
      if (useProxy) {
        fd.append('audio', wavBlob, 'recitation.wav');
      } else {
        // Direct Groq OpenAI-compatible transcription API (browser -> api.groq.com).
        fd.append('file', wavBlob, 'recitation.wav');
        fd.append('model', 'whisper-large-v3-turbo');
        fd.append('language', 'ar');
        fd.append('response_format', 'json');
        fd.append('temperature', '0');
        fd.append('prompt', 'تلاوة قرآنية بالعربية');
        endpoint = GROQ_DIRECT_URL;
        headers['Authorization'] = 'Bearer ' + apiKey;
      }

      const controller = new AbortController();
      activeFetchControllers.add(controller);
      const timer = setTimeout(() => controller.abort(), 12000); // 12s per-request timeout

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: fd,
          headers,
          signal: controller.signal
        });
        clearTimeout(timer);
        activeFetchControllers.delete(controller);

        if (res.ok) {
          return await res.json();
        }

        // Exponential backoff on HTTP 429 or transient 502/504 without forcibly switching engines
        if ((res.status === 429 || res.status === 502 || res.status === 504) && attempt < maxRetries) {
          let delayMs = 1000 * Math.pow(2, attempt); // 1s, 2s
          const retryAfter = parseInt(res.headers.get('Retry-After') || '', 10);
          if (!Number.isNaN(retryAfter) && retryAfter > 0 && retryAfter <= 4) {
            delayMs = retryAfter * 1000;
          }
          await sleepMs(delayMs);
          continue;
        }

        console.warn('[QuranVoiceAI Groq Proxy] HTTP status:', res.status);
        if ((res.status === 401 || res.status === 403) && typeof window.showToast === 'function') {
          window.showToast('🔑 کلیل Groq نادروستە — لە ڕێکخستنەکانی دەنگ کلیلی دروست دابنێ');
        } else if ((res.status === 429 || res.status === 503) && typeof window.showToast === 'function') {
          window.showToast('⚠️ سرویس ابری موقتاً در دسترس نیست؛ موتور آفلاین یا مرورگر را امتحان کنید');
        }
        return null;
      } catch (err) {
        clearTimeout(timer);
        activeFetchControllers.delete(controller);
        if (token !== sessionFlushToken) return null;
        if (attempt < maxRetries) {
          await sleepMs(1000 * Math.pow(2, attempt));
          continue;
        }
        console.warn('[QuranVoiceAI Groq] Request timeout or network error:', err && err.name ? err.name : err);
        return null;
      }
    }
    return null;
  }
```

### `quran_voice_ai_engine.js` L1252–L1303 — dispatchPcmUtterance

```js
  async function dispatchPcmUtterance(mode, float32Samples, peakRms, callbacks, opts = {}) {
    const minSamples = opts.isFinalFlush ? 2400 : 3200;
    const minPeak = opts.isFinalFlush ? 0.0065 : 0.0075;
    if (!float32Samples || float32Samples.length < minSamples || peakRms < minPeak) return;

    const seq = ++dispatchSeqCounter;
    const token = typeof opts.flushToken === 'number' ? opts.flushToken : sessionFlushToken;
    if (opts.isOverlap) {
      overlapSeqSet.add(seq);
    }

    if (mode === 'local_whisper') {
      dispatchToOfflineWorker(seq, float32Samples, callbacks, token);
      return;
    }

    // If offline while Groq selected, seamlessly route to Offline Worker or unblock sequence
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (offlineModelReady) {
        dispatchToOfflineWorker(seq, float32Samples, callbacks, token);
      } else {
        emitOrderedTranscript(seq, '', callbacks, token);
      }
      return;
    }

    const wavBlob = encodeWav16kMono(float32Samples);
    const data = await fetchCloudTranscriptWithRetry(wavBlob, token);
    if (!data) {
      emitOrderedTranscript(seq, '', callbacks, token);
      return;
    }

    let rawText = (data && data.text) ? String(data.text).trim() : '';

    // Filter high no_speech_prob segments
    if (data && Array.isArray(data.segments) && data.segments.length > 0) {
      const kept = data.segments
        .filter(seg => (typeof seg.no_speech_prob !== 'number' || seg.no_speech_prob < 0.68))
        .map(seg => seg.text || '')
        .join(' ')
        .trim();
      rawText = kept;
    }

    if (isWhisperHallucination(rawText)) {
      emitOrderedTranscript(seq, '', callbacks, token);
      return;
    }

    emitOrderedTranscript(seq, rawText, callbacks, token);
  }
```

### `quran_voice_ai_engine.js` L1310–L1348 — getOrCreateOfflineWorker

```js
  function getOrCreateOfflineWorker() {
    if (offlineWorker) return offlineWorker;
    offlineWorker = new Worker('quran_offline_whisper_worker.js?v=20261206_r107', { type: 'module' });

    offlineWorker.onmessage = (e) => {
      const msg = e.data || {};
      if (msg.type === 'progress') {
        offlineModelLoading = true;
        offlineLoadProgress = msg.progress || 0;
        updateOfflineProgressUI(offlineLoadProgress, 'loading');
      } else if (msg.type === 'ready') {
        offlineModelLoading = false;
        offlineModelReady = true;
        offlineLoadProgress = 100;
        offlineLoadedModelName = msg.modelId || '';
        updateOfflineProgressUI(100, 'ready');
        updateEngineBadgesUI();
        const tsetup = document.getElementById('asrSetupTarteel');
        if (tsetup) tsetup.style.display = 'none';
      } else if (msg.type === 'transcript') {
        const handler = pendingWorkerReqs.get(msg.reqId);
        if (handler) {
          pendingWorkerReqs.delete(msg.reqId);
          handler(msg.text || '');
        }
      } else if (msg.type === 'error') {
        console.warn('[Offline Quran Worker]:', msg.error);
        offlineModelLoading = false;
        updateOfflineProgressUI(0, 'error', msg.error);
        if (msg.reqId && pendingWorkerReqs.has(msg.reqId)) {
          const handler = pendingWorkerReqs.get(msg.reqId);
          pendingWorkerReqs.delete(msg.reqId);
          handler('');
        }
      }
    };

    return offlineWorker;
  }
```

### `quran_voice_ai_engine.js` L1384–L1406 — dispatchToOfflineWorker

```js
  function dispatchToOfflineWorker(seq, float32Samples, callbacks, token) {
    const w = getOrCreateOfflineWorker();
    const copy = new Float32Array(float32Samples);
    let settled = false;
    const reqTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      pendingWorkerReqs.delete(seq);
      emitOrderedTranscript(seq, '', callbacks, token);
    }, 20000);

    pendingWorkerReqs.set(seq, (rawText) => {
      if (settled) return;
      settled = true;
      clearTimeout(reqTimer);
      if (isWhisperHallucination(rawText)) {
        emitOrderedTranscript(seq, '', callbacks, token);
      } else {
        emitOrderedTranscript(seq, rawText, callbacks, token);
      }
    });
    w.postMessage({ type: 'transcribe', reqId: seq, audio: copy }, [copy.buffer]);
  }
```

### `quran_voice_ai_engine.js` L1432–L1602 — startNativeGoogleListening

```js
  function startNativeGoogleListening(callbacks) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (callbacks.onError) callbacks.onError('not-supported');
      return;
    }

    stopNativeGoogleOnly();
    const mySession = ++nativeSessionId;
    const emittedByIndex = {}; // resultIndex -> Array<normToken> already emitted

    // Exactly ONE live recognizer at a time. Two concurrent instances steal the
    // microphone from each other and freeze recognition forever (start() succeeds
    // but no result/end event ever arrives), which was the "recognition locks
    // after a verse/page" bug.
    let liveRec = null;
    let bootPending = false;

    function scheduleRestart(delayMs) {
      if (mySession !== nativeSessionId) return;
      if (nativeRestartTimer) clearTimeout(nativeRestartTimer);
      nativeRestartTimer = setTimeout(() => {
        nativeRestartTimer = null;
        if (isCurrentlyListening && mySession === nativeSessionId) bootInstance();
      }, Math.max(30, delayMs || 50));
    }

    function bootInstance() {
      if (!isCurrentlyListening || mySession !== nativeSessionId) return;
      if (liveRec || bootPending) return;

      bootPending = true;
      const rec = new SpeechRec();
      rec.lang = 'ar-SA';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 5;

      rec.onstart = () => {
        bootPending = false;
        if (mySession !== nativeSessionId) return;
        nativeLastEventAt = Date.now();
        nativeRestartAttempt = 0;
        for (const k of Object.keys(emittedByIndex)) delete emittedByIndex[k];
      };

      rec.onresult = (event) => {
        if (!isCurrentlyListening || mySession !== nativeSessionId) return;
        nativeLastEventAt = Date.now();

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (!res || !res[0]) continue;

          // Pick primary transcript, or if hint word provided by caller, check alternatives
          let chosenRaw = res[0].transcript || '';
          if (typeof callbacks.pickBestAlternative === 'function' && res.length > 1) {
            const alts = [];
            for (let a = 0; a < res.length; a++) alts.push(res[a].transcript || '');
            const picked = callbacks.pickBestAlternative(alts);
            if (picked) chosenRaw = picked;
          }

          const newTokens = tokenizeQuranText(chosenRaw);
          const prevTokens = emittedByIndex[i] || [];

          // Compute Longest Common Prefix so already-emitted words are NEVER re-sent,
          // while newly fused Muqatta'at ('الف لام' + 'ميم' -> 'الم') ARE emitted cleanly!
          let lcp = 0;
          const minLen = Math.min(prevTokens.length, newTokens.length);
          while (lcp < minLen && prevTokens[lcp] === newTokens[lcp]) {
            lcp++;
          }

          const deltaTokens = newTokens.slice(lcp);
          emittedByIndex[i] = newTokens;

          if (deltaTokens.length > 0) {
            if (callbacks.onDeltaTokens) {
              callbacks.onDeltaTokens(deltaTokens, !!res.isFinal, chosenRaw);
            }
            if (callbacks.onTranscript) {
              callbacks.onTranscript(deltaTokens.join(' '), !!res.isFinal, deltaTokens, chosenRaw);
            }
          }
        }
      };

      rec.onerror = (e) => {
        if (mySession !== nativeSessionId) return;
        const errCode = (e && e.error) || '';
        nativeLastEventAt = Date.now();

        // Fatal errors: permission, no microphone, service blocked -> stop, do not loop.
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed' || errCode === 'audio-capture') {
          isCurrentlyListening = false;
          if (callbacks.onError) callbacks.onError(errCode === 'audio-capture' ? 'audio-capture' : 'not-allowed');
          return;
        }

        // Transient (no-speech, network, aborted, language-not-supported): back off and restart.
        nativeRestartAttempt = Math.min(nativeRestartAttempt + 1, 6);
        if (errCode === 'network' && nativeRestartAttempt >= 3 && callbacks.onError) {
          callbacks.onError('network');
        }
        scheduleRestart(Math.min(2000, 120 * Math.pow(2, nativeRestartAttempt - 1)));
      };

      rec.onspeechstart = () => { nativeLastEventAt = Date.now(); };
      rec.onaudiostart = () => { nativeLastEventAt = Date.now(); };

      rec.onend = () => {
        bootPending = false;
        if (liveRec === rec) liveRec = null;
        if (mySession !== nativeSessionId) return;
        if (isCurrentlyListening) {
          nativeRestartAttempt = Math.min(nativeRestartAttempt + 1, 6);
          scheduleRestart(Math.min(1500, 60 * nativeRestartAttempt));
        } else if (callbacks.onEnd) {
          callbacks.onEnd();
        }
      };

      nativeSpeechRec = rec;
      liveRec = rec;
      try {
        rec.start();
        bootPending = false;
      } catch (err) {
        // InvalidStateError while the previous instance is still closing: retry, never die quietly.
        if (liveRec === rec) liveRec = null;
        bootPending = false;
        nativeRestartAttempt = Math.min(nativeRestartAttempt + 1, 6);
        scheduleRestart(Math.min(1500, 120 * nativeRestartAttempt));
      }
    }

    isCurrentlyListening = true;
    nativeLastEventAt = Date.now();
    nativeRestartAttempt = 0;
    if (callbacks.onStart) callbacks.onStart();
    bootInstance();
    nativeReboot = bootInstance;

    // Watchdog: Chrome sometimes drops the recognition session without firing onend.
    if (nativeWatchdog) clearInterval(nativeWatchdog);
    nativeWatchdog = setInterval(() => {
      if (mySession !== nativeSessionId || !isCurrentlyListening) {
        clearInterval(nativeWatchdog);
        nativeWatchdog = null;
        return;
      }
      // A healthy Chrome session fires events constantly; ~4.5 s of total silence
      // means the recognizer died silently (the "recognition freezes at the ayah
      // marker" bug) — reboot it instead of waiting 14 s.
      if (Date.now() - nativeLastEventAt < 3200) return;
      nativeLastEventAt = Date.now();
      // Stop the stuck session and let a single delayed boot take over. Booting
      // immediately after abort() raced with the closing instance and produced
      // two recognizers fighting for the mic (the frozen state users reported).
      const stale = liveRec;
      liveRec = null;
      try { if (stale) stale.abort(); } catch (e) {}
      try { if (nativeSpeechRec && nativeSpeechRec !== stale) nativeSpeechRec.abort(); } catch (e) {}
      nativeRestartTimer && clearTimeout(nativeRestartTimer);
      nativeRestartTimer = setTimeout(() => {
        nativeRestartTimer = null;
        if (isCurrentlyListening && mySession === nativeSessionId) bootInstance();
      }, 250);
    }, 1200);
  }
```

### `quran_voice_ai_engine.js` L1693–L1699 — qfDoQuranWordsMatch (مسیر عمومی matcher)

```js
  // Public matcher: uses qf_quran_match.js when loaded (strict; F2/F3 rejected).
  // The live aligner keeps the legacy phonetic-tolerant doQuranWordsMatch below.
  const QF_MATCHER_ENABLED = true;
  function qfDoQuranWordsMatch(spoken, target) {
    if (QF_MATCHER_ENABLED && window.QFQuranMatch) return window.QFQuranMatch.doQuranWordsMatch(spoken, target);
    return doQuranWordsMatch(spoken, target);
  }
```

### `quran_voice_ai_engine.js` L1701–L1882 — const QuranVoiceAI (export object)

```js
  const QuranVoiceAI = {
    getEngine: () => activeEngineId,
    setEngine: changeActiveEngine,
    getEnginesList: () => Object.values(ENGINES),
    engineCardClick: engineCardClick,
    isListening: () => isCurrentlyListening,
    isFlushing: () => isFlushingQueue,
    isOfflineReady: () => offlineModelReady,

    // Shared Quran Linguistic & Alignment API
    normalizeQuranWord,
    normalizeQuranPhrase,
    normalizeMuqattaatPhrase,
    tokenizeQuranText,
    extractCleanVerseWords,
    doQuranWordsMatch: qfDoQuranWordsMatch,
    stripOpeningFormulas,
    createRecitationAligner,
    downsampleTo16k,

    preloadOfflineModel: (tier) => {
      if (tier) {
        offlineModelTier = tier;
        try { localStorage.setItem(STORAGE_OFFLINE_TIER_KEY, tier); } catch (e) {}
      }
      return ensureOfflineWorkerReady(null, true);
    },

    setOfflineTier,

    // Groq cloud key (direct api.groq.com). Saved locally in this browser only.
    saveGroqKey: (key) => {
      setGroqKey(key);
      updateEngineBadgesUI();
      const ok = !!getGroqKey();
      if (ok) {
        activeEngineId = 'groq_whisper';
        try { localStorage.setItem(STORAGE_ENGINE_KEY, activeEngineId); } catch (e) {}
      }
      if (typeof window.showToast === 'function') {
        window.showToast(ok ? '✅ کلیل پاشەکەوت کرا — مۆتۆڕی Groq ئامادەیە' : '⚠️ کلیل نەنووسرا');
      }
      openEngineSettingsModal();
      return ok;
    },
    hasGroqKey: () => !!getGroqKey(),

    // Wipe a half-downloaded / corrupted model so the download can start clean.
    resetOfflineModel: async () => {
      try {
        if (offlineWorker) { try { offlineWorker.terminate(); } catch (e) {} offlineWorker = null; }
        offlineModelReady = false;
        offlineModelLoading = false;
        offlineLoadProgress = 0;
        offlineLoadedModelName = '';
        pendingWorkerReqs.clear();
        if (typeof caches !== 'undefined') {
          const names = await caches.keys();
          await Promise.all(names.filter(n => /transformers|model|whisper|huggingface/i.test(n)).map(n => caches.delete(n)));
        }
        if (typeof indexedDB !== 'undefined' && indexedDB.databases) {
          const dbs = await indexedDB.databases();
          (dbs || []).filter(d => /transformers|model|whisper/i.test(d.name || '')).forEach(d => { try { indexedDB.deleteDatabase(d.name); } catch (e) {} });
        }
        updateOfflineProgressUI(0, 'idle');
        updateEngineBadgesUI();
        if (typeof window.showToast === 'function') window.showToast('🧹 کاش مۆدێل پاککرایەوە — دووبارە دابگرە');
      } catch (e) { console.warn('resetOfflineModel', e); }
      return true;
    },

    startListening: (callbacks = {}) => {
      QuranVoiceAI.stopListening();

      // If the chosen engine cannot work in this browser/config, fall back instead of
      // pretending to listen (the old default used an unconfigured cloud proxy).
      if ((activeEngineId === 'whisper_quran_ft' || activeEngineId === 'tajweedformer') && !engineUsable(activeEngineId)) {
        const needMsg = activeEngineId === 'whisper_quran_ft'
          ? 'Whisper Quran FT پێویستی بە سێرڤەر هەیە — ناونیشانی سێرڤەر لە کارتەکە دابنێ'
          : 'TajweedFormer پێویستی بە کلیلی qlk_v1 هەیە — لە sdk.quranlab.ai وەریبگرە';
        if (typeof window.showToast === 'function') window.showToast(needMsg);
        if (callbacks && callbacks.onError) callbacks.onError(activeEngineId === 'whisper_quran_ft' ? 'server-required' : 'key-required');
        return;
      }
      if (!engineUsable(activeEngineId)) {
        const next = pickUsableEngine();
        if (next !== activeEngineId) {
          activeEngineId = next;
          try { localStorage.setItem(STORAGE_ENGINE_KEY, next); } catch (e) {}
          updateEngineBadgesUI();
          if (typeof window.showToast === 'function') window.showToast(asrText('switched'));
        }
      }
      if (!engineUsable(activeEngineId) && typeof window.showToast === 'function') {
        window.showToast(asrText('unavailable'));
      }

      activeCallbacks = callbacks;
      if (activeEngineId === 'groq_whisper') {
        startLivePcmCapture('groq_whisper', callbacks);
      } else if (activeEngineId === 'local_whisper') {
        startLivePcmCapture('local_whisper', callbacks);
      } else if (activeEngineId === 'quran_asr_small') {
        isCurrentlyListening = true;
        if (window.QuranASR5 && window.QuranASR5.startSmallLive) {
          window.QuranASR5.startSmallLive(callbacks).then((ok) => {
            if (!ok) {
              isCurrentlyListening = false;
              if (callbacks.onError) callbacks.onError('model-not-installed');
            }
          });
        } else {
          isCurrentlyListening = false;
        }
      } else if (activeEngineId === 'tajweedformer') {
        isCurrentlyListening = true;
        if (window.QuranASR5 && window.QuranASR5.startTajweedLive) {
          window.QuranASR5.startTajweedLive(callbacks).then((ok) => {
            if (!ok) {
              isCurrentlyListening = false;
              if (callbacks.onError) callbacks.onError('tajweed-not-ready');
            }
          });
        } else {
          isCurrentlyListening = false;
        }
      } else {
        startNativeGoogleListening(callbacks);
      }
    },

    stopListening: () => {
      // Cancel any half-opened getUserMedia / AudioContext startup immediately
      captureBootId++;
      const wasActive = isCurrentlyListening;
      const savedCallbacks = activeCallbacks;
      const savedToken = sessionFlushToken;
      isCurrentlyListening = false;

      // Flush any final spoken audio >= 0.15s (2400 samples) before closing
      if (wasActive && pcmSampleCount >= 2400 && savedCallbacks && (activeEngineId === 'groq_whisper' || activeEngineId === 'local_whisper')) {
        const finalPcm = mergeFloat32Chunks(pcmChunks16k, pcmSampleCount);
        const peak = peakChunkRms;
        const hadOverlap = nextChunkHasOverlap;
        pcmChunks16k = [];
        pcmSampleCount = 0;
        nextChunkHasOverlap = false;
        if (peak >= 0.0065) {
          dispatchPcmUtterance(activeEngineId, finalPcm, peak, savedCallbacks, {
            isFinalFlush: true,
            isOverlap: hadOverlap,
            flushToken: savedToken
          });
        }
      }

      // Keep ordered flush open until in-flight worker/cloud sequences finish (up to 6.5s max)
      if (wasActive && nextExpectedSeq <= dispatchSeqCounter && (activeEngineId === 'groq_whisper' || activeEngineId === 'local_whisper')) {
        isFlushingQueue = true;
        window._qvai_flushing = true;
        if (flushSafetyTimer) clearTimeout(flushSafetyTimer);
        flushSafetyTimer = setTimeout(() => {
          clearFlushState();
          if (savedCallbacks && savedCallbacks.onEnd) {
            try { savedCallbacks.onEnd(); } catch (e) {}
          }
        }, 6500);
      } else {
        clearFlushState();
      }

      if (window.QuranASR5) {
        try { window.QuranASR5.stopSmallLive(); } catch (e) {}
        try { window.QuranASR5.stopTajweed(); } catch (e) {}
      }
      stopNativeGoogleOnly();
      cleanupAudioPipeline();
    },

    openEngineModal: openEngineSettingsModal,
    closeEngineModal: closeEngineSettingsModal
  };
```

### `quran_asr_engines_v5.js` L13–L32 — state

```js
  const state = {
    small: {
      worker: null, installed: false, ready: false, downloading: false, progress: 0,
      bytes: 0, expected: 36081762, error: '', listening: false, processing: false,
      lastText: '', lastMs: 0, segments: 0, tokens: 0
    },
    tarteel: {
      worker: null, loading: false, ready: false, progress: 0, error: '',
      lastText: '', lastMs: 0
    },
    tajweed: {
      key: '', loading: false, ready: false, error: '', client: null, model: null,
      lastText: '', lastMs: 0
    },
    whisperFt: {
      endpoint: (function () { try { return localStorage.getItem(LS_SERVER) || ''; } catch (e) { return ''; } })(),
      error: '', lastText: '', lastMs: 0, ready: false
    },
    compare: { recording: false, recError: '', running: false, clip: null, rows: [], refSurah: 1, refAyah: 1 }
  };
```

### `quran_asr_engines_v5.js` L147–L162 — normalizeAr / tokenizeAr

```js
  function normalizeAr(input) {
    return String(input || '')
      .replace(AR_DIACRITICS, '')
      .replace(/[\u0622\u0623\u0625\u0627\u0671\u0672\u0673]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/[^\u0621-\u064A\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function tokenizeAr(text) {
    const n = normalizeAr(text);
    return n ? n.split(' ') : [];
  }
```

### `quran_asr_engines_v5.js` L164–L190 — buildVerseIndex / quranWordSet

```js
  let verseIndex = null;
  function buildVerseIndex() {
    if (verseIndex) return verseIndex;
    verseIndex = [];
    if (typeof QURAN_ALL_PAGES === 'undefined') return verseIndex;
    const seen = new Set();
    Object.keys(QURAN_ALL_PAGES).forEach((p) => {
      const arr = QURAN_ALL_PAGES[p];
      if (!Array.isArray(arr)) return;
      arr.forEach((v) => {
        if (!v || !v.ar) return;
        const key = v.surahNum + ':' + v.num;
        if (seen.has(key)) return;
        seen.add(key);
        const tokens = tokenizeAr(v.ar);
        verseIndex.push({ surah: v.surahNum, ayah: v.num, tokens: tokens, text: v.ar });
      });
    });
    return verseIndex;
  }
  let wordSet = null;
  function quranWordSet() {
    if (wordSet) return wordSet;
    wordSet = new Set();
    buildVerseIndex().forEach((v) => v.tokens.forEach((w) => wordSet.add(w)));
    return wordSet;
  }
```

### `quran_asr_engines_v5.js` L191–L226 — verseText / lcsLength / QF_MATCHER_ENABLED / matchQuran

```js
  function verseText(surah, ayah) {
    const idx = buildVerseIndex();
    const v = idx.find((x) => x.surah === Number(surah) && x.ayah === Number(ayah));
    return v ? v.text : '';
  }

  // Longest-common-subsequence length over normalised words.
  function lcsLength(a, b) {
    if (!a.length || !b.length) return 0;
    let prev = new Uint16Array(b.length + 1);
    let cur = new Uint16Array(b.length + 1);
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
      }
      const tmp = prev; prev = cur; cur = tmp;
      cur.fill(0);
    }
    return prev[b.length];
  }

  // Verse matching via qf_quran_match.js when loaded.
  // CONTRACT (approved by owner/specialist): never returns null. Returns the best
  // candidate; confident === false means DISPLAY ONLY. Only confident === true may
  // select a verse, move position or advance highlighting (see QFQuranMatch.acceptVerse).
  const QF_MATCHER_ENABLED = true;
  let qfVerseIndex = null;
  const QF_NO_MATCH = { surah: 0, ayah: 0, rank: 0, coverage: 0, shared: 0, words: 0, confident: false };
  function matchQuran(text) {
    if (QF_MATCHER_ENABLED && window.QFQuranMatch && typeof QURAN_ALL_PAGES !== 'undefined') {
      if (!qfVerseIndex) qfVerseIndex = window.QFQuranMatch.createIndex().buildFromPages(QURAN_ALL_PAGES);
      return qfVerseIndex.match(text) || Object.assign({}, QF_NO_MATCH);
    }
    const legacy = matchQuranLegacy(text);
    return legacy || Object.assign({}, QF_NO_MATCH);
  }
```

### `quran_asr_engines_v5.js` L228–L261 — matchQuranLegacy

```js
  function matchQuranLegacy(text) {
    const q = tokenizeAr(text);
    if (!q.length) return null;
    const idx = buildVerseIndex();
    if (!idx.length) return null;
    const MAX = 6236;
    const byFirst = new Map();
    idx.forEach((v, i) => {
      const first = v.tokens[0];
      if (!first) return;
      let list = byFirst.get(first);
      if (!list) { list = []; byFirst.set(first, list); }
      if (list.length < 60) list.push(i);
    });
    const candidates = new Set();
    for (const tok of q) {
      const list = byFirst.get(tok);
      if (list) list.forEach((i) => candidates.add(i));
    }
    if (!candidates.size) idx.forEach((v, i) => { if (i < MAX) candidates.add(i); });
    let best = null;
    candidates.forEach((i) => {
      const v = idx[i];
      if (!v) return;
      const shared = lcsLength(q, v.tokens);
      const score = shared / Math.max(q.length, v.tokens.length);
      const coverage = shared / q.length;
      const rank = coverage * 0.7 + score * 0.3;
      if (!best || rank > best.rank) best = { surah: v.surah, ayah: v.ayah, rank: rank, coverage: coverage, shared: shared, words: v.tokens.length };
    });
    if (!best) return null;
    best.confident = best.coverage >= 0.55;
    return best;
  }
```

### `quran_asr_engines_v5.js` L295–L335 — smallWorker

```js
  function smallWorker() {
    if (state.small.worker) return state.small.worker;
    const w = new Worker('quran_asr_small_worker.js?v=v3_r41');
    w.onmessage = (e) => {
      const msg = e.data || {};
      const s = state.small;
      if (msg.type === 'progress') {
        s.downloading = true;
        s.progress = Math.max(s.progress, Math.min(99, msg.pct || 0));
        s.bytes = msg.received || s.bytes;
        renderPanel();
      } else if (msg.type === 'ready') {
        s.downloading = false; s.ready = true; s.installed = true; s.progress = 100;
        s.bytes = msg.bytes || s.bytes; s.error = '';
        if (window.QuranVoiceAI && window.QuranVoiceAI.refreshStatus) window.QuranVoiceAI.refreshStatus();
        renderPanel();
      } else if (msg.type === 'status') {
        s.installed = (msg.cachedBytes || 0) >= (msg.expected || 0) * 0.99;
        s.bytes = msg.cachedBytes || 0;
        s.ready = !!msg.ready || s.ready;
        renderPanel();
      } else if (msg.type === 'result') {
        s.processing = false;
        s.lastMs = msg.ms || 0;
        const pending = pendingSmall.get(msg.reqId);
        if (pending) { pendingSmall.delete(msg.reqId); pending(msg); }
        renderPanel();
      } else if (msg.type === 'error') {
        s.downloading = false; s.processing = false; s.error = msg.error || 'error';
        const pending = msg.reqId ? pendingSmall.get(msg.reqId) : null;
        if (pending) { pendingSmall.delete(msg.reqId); pending({ error: s.error }); }
        renderPanel();
      } else if (msg.type === 'deleted') {
        s.installed = false; s.ready = false; s.progress = 0; s.bytes = 0; s.error = '';
        renderPanel();
      }
    };
    w.onerror = (ev) => { state.small.error = (ev && ev.message) || 'worker error'; renderPanel(); };
    state.small.worker = w;
    return w;
  }
```

### `quran_asr_engines_v5.js` L367–L376 — smallTranscribe

```js
  function smallTranscribe(audio) {
    return new Promise((resolve) => {
      const reqId = ++smallSeq;
      const w = smallWorker();
      const timer = setTimeout(() => { pendingSmall.delete(reqId); resolve({ text: '', error: 'timeout' }); }, 60000);
      pendingSmall.set(reqId, (msg) => { clearTimeout(timer); resolve(msg); });
      const copy = new Float32Array(audio);
      w.postMessage({ type: 'transcribe', reqId: reqId, audio: copy }, [copy.buffer]);
    });
  }
```

### `quran_asr_engines_v5.js` L380–L449 — startSmallLive

```js
  function startSmallLive(callbacks) {
    callbacks = callbacks || {};
    stopSmallLive();
    if (!state.small.installed && !state.small.ready) {
      state.small.error = t('notInst');
      if (callbacks.onError) callbacks.onError('model-not-installed');
      renderPanel();
      return Promise.resolve(false);
    }
    return navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    }).then((stream) => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx({ sampleRate: 16000 });
      const src = ctx.createMediaStreamSource(stream);
      const proc = ctx.createScriptProcessor(4096, 1, 1);
      const mute = ctx.createGain();
      mute.gain.value = 0;
      const session = {
        stream: stream, ctx: ctx, src: src, proc: proc, mute: mute,
        callbacks: callbacks, buf: [], bufLen: 0, voicedMs: 0, silenceMs: 0,
        inSpeech: false, speakingSince: 0, stopping: false
      };
      live = session;
      proc.onaudioprocess = (ev) => {
        if (!live || live !== session || session.stopping) return;
        const input = ev.inputBuffer.getChannelData(0);
        const sampleRate = ctx.sampleRate;
        const chunk = sampleRate === 16000 ? new Float32Array(input) : resampleTo16k(input, sampleRate);
        let sum = 0;
        for (let i = 0; i < chunk.length; i++) sum += chunk[i] * chunk[i];
        const rms = Math.sqrt(sum / chunk.length);
        const ms = chunk.length / 16;
        state.small.lastRms = rms;
        if (rms > (state.small.peakRms || 0)) state.small.peakRms = rms;
        session.buf.push(chunk);
        session.bufLen += chunk.length;
        if (rms >= 0.010) {
          if (!session.inSpeech) { session.inSpeech = true; session.speakingSince = performance.now(); }
          session.voicedMs += ms;
          session.silenceMs = 0;
        } else if (session.inSpeech) {
          session.silenceMs += ms;
        }
        const tooLong = session.bufLen >= 16000 * 14;
        const ended = session.inSpeech && session.silenceMs >= 900 && session.voicedMs >= 700 && session.bufLen >= 16000 * 1.0;
        if (ended || tooLong) {
          const audio = concatFloat(session.buf, session.bufLen);
          session.buf = []; session.bufLen = 0; session.voicedMs = 0;
          session.silenceMs = 0; session.inSpeech = false;
          dispatchSmall(audio, session.callbacks);
        }
      };
      src.connect(proc);
      proc.connect(mute);
      mute.connect(ctx.destination);
      if (ctx.state === 'suspended') ctx.resume();
      state.small.listening = true;
      state.small.error = '';
      if (callbacks.onStart) callbacks.onStart();
      renderPanel();
      return true;
    }).catch((err) => {
      state.small.listening = false;
      state.small.error = (err && err.name === 'NotAllowedError') ? t('micDenied') : String(err && err.message || err);
      if (callbacks.onError) callbacks.onError(err && err.name === 'NotAllowedError' ? 'not-allowed' : 'mic-error');
      renderPanel();
      return false;
    });
  }
```

### `quran_asr_engines_v5.js` L458–L488 — dispatchSmall

```js
  function dispatchSmall(audio, callbacks) {
    if (!audio.length || audio.length < 16000 * 0.9) return;
    state.small.processing = true;
    renderPanel();
    smallTranscribe(audio).then((res) => {
      if (!res || !res.text) { state.small.processing = false; renderPanel(); return; }
      const tokens = (window.QuranVoiceAI && window.QuranVoiceAI.tokenizeQuranText)
        ? window.QuranVoiceAI.tokenizeQuranText(res.text)
        : tokenizeAr(res.text);
      // Drop a one-word echo that merely repeats the tail of the previous segment.
      const prev = state.small.prevTokens || [];
      if (tokens.length === 1 && prev.length && prev.join('').endsWith(tokens[0])) {
        state.small.processing = false; renderPanel(); return;
      }
      // A lone fragment that is not a Quranic word is noise, not recitation.
      if (tokens.length === 1 && tokens[0].length <= 5 && !quranWordSet().has(tokens[0])) {
        state.small.processing = false; renderPanel(); return;
      }
      if (tokens.length) {
        state.small.installed = true;
        state.small.prevTokens = tokens.slice(-2);
        state.small.lastText = res.text;
        state.small.lastMs = res.ms || state.small.lastMs;
        state.small.segments++;
        if (callbacks && callbacks.onDeltaTokens) callbacks.onDeltaTokens(tokens, true, res.text);
        if (callbacks && callbacks.onTranscript) callbacks.onTranscript(tokens.join(' '), true, tokens, res.text);
      }
      state.small.processing = false;
      renderPanel();
    });
  }
```

### `quran_asr_engines_v5.js` L490–L507 — stopSmallLive

```js
  function stopSmallLive() {
    const session = live;
    live = null;
    if (!session) { state.small.listening = false; return; }
    session.stopping = true;
    if (session.bufLen >= 16000 * 0.5) {
      dispatchSmall(concatFloat(session.buf, session.bufLen), session.callbacks);
    }
    session.buf = []; session.bufLen = 0;
    try { session.proc.onaudioprocess = null; session.proc.disconnect(); } catch (e) {}
    try { session.src.disconnect(); } catch (e) {}
    try { session.mute.disconnect(); } catch (e) {}
    try { session.stream.getTracks().forEach((tr) => tr.stop()); } catch (e) {}
    try { if (session.ctx.state !== 'closed') session.ctx.close(); } catch (e) {}
    state.small.listening = false;
    if (session.callbacks && session.callbacks.onEnd) { try { session.callbacks.onEnd(); } catch (e) {} }
    renderPanel();
  }
```

### `quran_asr_engines_v5.js` L982–L1038 — runComparison

```js
  async function runComparison() {
    const c = state.compare;
    if (c.running || !c.clip) return;
    const surahEl = document.getElementById('asr5RefSurah');
    const ayahEl = document.getElementById('asr5RefAyah');
    c.refSurah = Number(surahEl && surahEl.value) || 1;
    c.refAyah = Number(ayahEl && ayahEl.value) || 1;
    const refText = verseText(c.refSurah, c.refAyah);
    c.running = true;
    c.rows = [];
    renderCompare();

    const push = (row) => { c.rows.push(row); renderCompare(); };
    const evaluate = (row, text, ms) => {
      const m = text ? matchQuran(text) : null;
      const err = refText && text ? wordErrors(refText, text) : null;
      return Object.assign(row, {
        ok: !!(text && text.length), text: text || '', ms: ms, match: m,
        wer: err ? err.dist : null, refWords: err ? err.refWords : null
      });
    };

    // Google: live microphone only, cannot replay a clip.
    push({ name: 'Google Speech Recognition', ok: false, status: t('needsNet'), note: t('googleLive'), offline: false });

    // Quran ASR Small (on-device)
    try {
      if (state.small.ready || state.small.installed) {
        const r = await smallTranscribe(c.clip);
        const row = evaluate({ name: 'Quran ASR Small', offline: true }, r.text, r.ms);
        if (r.error) { row.ok = false; row.status = t('failed'); row.note = r.error; }
        push(row);
      } else {
        push({ name: 'Quran ASR Small', ok: false, status: t('notInst'), note: t('download'), offline: true });
      }
    } catch (err) {
      push({ name: 'Quran ASR Small', ok: false, status: t('failed'), note: String(err && err.message || err), offline: true });
    }

    // Tarteel (official open model)
    try {
      const ready = state.tarteel.ready || (window.QuranVoiceAI && window.QuranVoiceAI.isOfflineReady && window.QuranVoiceAI.isOfflineReady());
      if (ready) {
        const r = await tarteelTranscribe(c.clip);
        const row = evaluate({ name: 'Tarteel Recognition', offline: true }, r.text, r.ms);
        if (r.error) { row.ok = false; row.status = t('failed'); row.note = r.error; }
        push(row);
      } else {
        push({ name: 'Tarteel Recognition', ok: false, status: t('notInst'), note: t('download'), offline: true });
      }
    } catch (err) {
      push({ name: 'Tarteel Recognition', ok: false, status: t('failed'), note: String(err && err.message || err), offline: true });
    }

    c.running = false;
    renderCompare();
  }
```

### `quran_asr_engines_v5.js` L1133–L1163 — window.QuranASR5 (export)

```js
  window.QuranASR5 = {
    engines: ENGINES,
    summaryLine: summaryLine,
    state: state,
    openPanel: openPanel,
    closePanel: closePanel,
    openCompare: openCompare,
    closeCompare: closeCompare,
    statusOf: statusOf,
    selectEngine: selectEngine,
    matchQuran: matchQuran,
    wordErrors: wordErrors,
    verseText: verseText,
    startSmallLive: startSmallLive,
    stopSmallLive: stopSmallLive,
    startTajweedLive: startTajweedLive,
    stopTajweed: stopTajweed,
    smallInit: smallInit,
    smallDelete: smallDelete,
    tarteelInit: tarteelInit,
    recognizeBuffer: recognizeBuffer,
    resampleTo16k: resampleTo16k,
    refresh: renderPanel,
    installFromModal: installFromModal,
    deleteFromModal: deleteFromModal,
    watchSmallStatus: watchSmallStatus,
    watchModalStatuses: watchModalStatuses,
    tajweedKeyFromModal: tajweedKeyFromModal,
    whisperUrlFromModal: whisperUrlFromModal,
    probeSmallCache: probeSmallCache
  };
```

### `qf_quran_match.js` L1–L221 — کل فایل (matcher جدید)

```js
/* =============================================================
   qf_quran_match.js
   Quran matching core: normalisation + word match + verse match.
   Used for MATCHING ONLY. Never edits displayed Uthmani text.
   Keeps window.QuranVoiceAI / window.QuranASR5 interfaces intact
   when wired by the integration step.
   ============================================================= */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.QFQuranMatch = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RE_INVISIBLE = /[\u200B-\u200F\u061C\uFEFF\u00AD]/g;
  var RE_TATWEEL   = /\u0640/g;
  var RE_HARAKAT   = /[\u064B-\u065F]/g;          // NOTE: U+0670 handled separately
  var RE_QURANIC   = /[\u06D6-\u06ED\u08F0-\u08FF\u0616-\u061A]/g;
  var RE_AYAHMARK  = /[\u06DD\u06DE\u06E9\uFD3E\uFD3F]/g;
  var RE_DIGITS    = /[0-9\u0660-\u0669\u06F0-\u06F9]/g;
  var RE_PUNCT     = /[.,:;!?\u061F\u060C\u061B«»"'()\[\]{}\-\u2013\u2014_/\\*|~`^=+<>@#$%&]/g;
  var RE_WS        = /\s+/g;

  // Orthographic letter unification. Consonant identity is PRESERVED.
  // U+0670 (dagger alef) -> real alef, so Uthmani matches standard spelling.
  var LETTER_MAP = {
    '\u0622': '\u0627', '\u0623': '\u0627', '\u0625': '\u0627',
    '\u0671': '\u0627', '\u0672': '\u0627', '\u0673': '\u0627', '\u0675': '\u0627',
    '\u0670': '\u0627',               // dagger alef -> alef  (fixes F4)
    '\u0649': '\u064A',               // alef maqsura -> ya
    '\u06CC': '\u064A', '\u0626': '\u064A',
    '\u0624': '\u0648',
    '\u0629': '\u0647',               // ta marbuta -> ha
    '\u06A9': '\u0643', '\u06AA': '\u0643',
    '\u06C0': '\u0647', '\u06D5': '\u0647',
    '\u0621': ''                      // standalone hamza removed
  };

  function normWord(input) {
    if (input == null) return '';
    var s = String(input);
    s = s.replace(RE_INVISIBLE, '');
    s = s.replace(RE_AYAHMARK, ' ');
    s = s.replace(RE_QURANIC, '');
    s = s.replace(RE_HARAKAT, '');
    s = s.replace(RE_TATWEEL, '');
    s = s.replace(RE_DIGITS, ' ');
    s = s.replace(RE_PUNCT, ' ');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      out += (LETTER_MAP.hasOwnProperty(ch) ? LETTER_MAP[ch] : ch);
    }
    return out.replace(RE_WS, ' ').trim();
  }

  // Documented qira'a / rasm equivalence classes. First member = canonical.
  // Values are the NORMALISED forms (after normWord).
  var EQUIV_SETS = [
    ['\u0627\u0644\u0631\u062D\u0645\u0646', '\u0627\u0644\u0631\u062D\u0645\u0627\u0646'], // الرحمن / الرحمان
    ['\u0631\u062D\u0645\u0646', '\u0631\u062D\u0645\u0627\u0646'],                         // رحمن / رحمان
    ['\u0645\u0627\u0644\u0643', '\u0645\u0644\u0643'],                         // مالك / ملك
    ['\u0645\u0627\u0644\u0643\u064A\u0648\u0645', '\u0645\u0644\u0643\u064A\u0648\u0645'], // مالكيوم / ملكيوم
    ['\u0627\u0644\u0635\u0631\u0627\u0637', '\u0627\u0644\u0633\u0631\u0627\u0637'],       // الصراط / السراط
    ['\u0635\u0631\u0627\u0637', '\u0633\u0631\u0627\u0637'],                   // صراط / سراط
    ['\u0627\u0644\u0635\u0644\u0648\u0647', '\u0627\u0644\u0635\u0644\u0627\u0647'],       // الصلوة / الصلاة
    ['\u0635\u0644\u0648\u0647', '\u0635\u0644\u0627\u0647'],                   // صلوة / صلاة
    ['\u0632\u0643\u0648\u0647', '\u0632\u0643\u0627\u0647'],                   // زكوة / زكاة
    ['\u062D\u064A\u0648\u0647', '\u062D\u064A\u0627\u0647'],                   // حيوة / حياة
    ['\u0631\u0628\u0648\u0627', '\u0631\u0628\u0627'],                         // ربوا / ربا
    ['\u0645\u0634\u0643\u0648\u0647', '\u0645\u0634\u0643\u0627\u0647']         // مشكوة / مشكاة
  ];
  var CANON = (function () {
    var m = {};
    for (var i = 0; i < EQUIV_SETS.length; i++) {
      var set = EQUIV_SETS[i], key = set[0];
      for (var j = 0; j < set.length; j++) m[set[j]] = key;
    }
    return m;
  })();

  function canon(normalised) {
    return CANON.hasOwnProperty(normalised) ? CANON[normalised] : normalised;
  }

  // Word match: equal after normalisation, OR same documented variant class.
  // No fuzzy consonant tolerance -> F2/F3 rejected, F5 kept.
  function doQuranWordsMatch(a, b) {
    var na = normWord(a), nb = normWord(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    return canon(na) === canon(nb);
  }

  function tokenize(text) {
    var n = normWord(text);
    if (!n) return [];
    var raw = n.split(' ');
    var out = [];
    for (var i = 0; i < raw.length; i++) if (raw[i]) out.push(canon(raw[i]));
    return out;
  }

  var BASMALA = tokenize('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'); // Uthmani form; normalises to the same tokens as stripBasmala input

  function stripBasmala(toks) {
    if (toks.length <= BASMALA.length) return toks;
    for (var i = 0; i < BASMALA.length; i++) if (toks[i] !== BASMALA[i]) return toks;
    return toks.slice(BASMALA.length);
  }

  // Ordered greedy count of input tokens found in verse tokens.
  function orderedMatch(inp, verse) {
    var vi = 0, matched = 0;
    for (var i = 0; i < inp.length; i++) {
      for (var j = vi; j < verse.length; j++) {
        if (verse[j] === inp[i]) { matched++; vi = j + 1; break; }
      }
    }
    return matched;
  }

  function Index() {
    this.verses = [];   // { surah, ayah, toks }
    this.inv = Object.create(null);
    this.built = false;
  }

  Index.prototype.add = function (surah, ayah, uthmani) {
    var toks = tokenize(uthmani);
    var id = this.verses.length;
    this.verses.push({ surah: surah, ayah: ayah, toks: toks });
    var seen = Object.create(null);
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (seen[t]) continue;
      seen[t] = 1;
      (this.inv[t] || (this.inv[t] = [])).push(id);
    }
  };

  // Accepts QURAN_ALL_PAGES (604 pages of verse entries with {surahNum,num,ar}).
  Index.prototype.buildFromPages = function (pages) {
    for (var p in pages) {
      if (!Object.prototype.hasOwnProperty.call(pages, p)) continue;
      var arr = pages[p];
      if (!arr || !arr.length) continue;
      for (var i = 0; i < arr.length; i++) {
        var v = arr[i];
        var s = v.surahNum != null ? v.surahNum : v.surah;
        var a = v.num != null ? v.num : v.ayah;
        var text = v.ar != null ? v.ar : (v.text || '');
        if (s == null || a == null || !text) continue;
        this.add(s, a, text);
      }
    }
    this.built = true;
    return this;
  };

  Index.prototype.match = function (text) {
    var toks = stripBasmala(tokenize(text));
    if (!toks.length) return null;

    var counts = Object.create(null), distinct = Object.create(null), i;
    for (i = 0; i < toks.length; i++) distinct[toks[i]] = 1;
    for (var t in distinct) {
      var list = this.inv[t];
      if (!list) continue;
      for (i = 0; i < list.length; i++) counts[list[i]] = (counts[list[i]] || 0) + 1;
    }

    var bestId = -1, best = -1, bestLen = 1e9, second = -1;
    for (var idStr in counts) {
      var id = +idStr;
      var verse = this.verses[id];
      var m = orderedMatch(toks, verse.toks);
      if (m > best || (m === best && verse.toks.length < bestLen)) {
        second = best; best = m; bestId = id; bestLen = verse.toks.length;
      } else if (m > second) {
        second = m;
      }
    }
    if (bestId < 0) {
      return { surah: 0, ayah: 0, rank: 0, coverage: 0, shared: 0,
               words: toks.length, confident: false };
    }

    var bv = this.verses[bestId];
    var coverage = best / toks.length;
    if (second < 0) second = 0;
    var confident =
      toks.length >= 3 && best >= 3 && coverage >= 0.8 &&
      ((best - second) >= 2 || (coverage === 1 && (second / toks.length) < 0.85));

    return {
      surah: bv.surah, ayah: bv.ayah, rank: best, coverage: coverage,
      shared: best, words: toks.length, confident: !!confident
    };
  };

  // Low-confidence contract: a non-confident candidate may be DISPLAYED, but
  // only a confident match may select a verse, move position, advance
  // highlighting or replace the active verse. Calls apply(result) and returns
  // true only when result.confident === true and result.surah > 0.
  function acceptVerse(result, apply) {
    if (!result || result.confident !== true || !(result.surah > 0)) return false;
    if (typeof apply === 'function') apply(result);
    return true;
  }

  return {
    normWord: normWord,
    acceptVerse: acceptVerse,
    canon: canon,
    tokenize: tokenize,
    doQuranWordsMatch: doQuranWordsMatch,
    createIndex: function () { return new Index(); },
    _EQUIV_SETS: EQUIV_SETS
  };
});
```

### `quran_asr_small_worker.js` L1–L176 — کل فایل (worker مدل small)

```js
'use strict';
// Quran ASR Small (Abdou/quran-asr-small, MIT) — sherpa-onnx CTC conformer,
// run fully on device with onnxruntime-web. No audio leaves the browser.
importScripts('vendor/ort/ort.wasm.min.js', 'quran_asr_fbank.js');

const CACHE_NAME = 'quran-asr-small-v1';
const MODEL_FILES = {
  model: {
    url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/model.int8.onnx',
    cacheName: 'model.int8.onnx',
    expected: 36081762
  },
  tokens: {
    url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/tokens.txt',
    cacheName: 'tokens.txt',
    expected: 180
  }
};

let session = null;
let tokens = null;
let booting = null;

ort.env.wasm.numThreads = 1;
ort.env.wasm.simd = true;
ort.env.wasm.wasmPaths = new URL('vendor/ort/', self.location.href).href;

function post(msg, transfer) { self.postMessage(msg, transfer || []); }

async function readCached(name) {
  try {
    const cache = await caches.open(CACHE_NAME);
    const res = await cache.match(name);
    if (!res) return null;
    const buf = new Uint8Array(await res.arrayBuffer());
    return buf.byteLength > 0 ? buf : null;
  } catch (e) { return null; }
}

async function storeCached(name, bytes) {
  const cache = await caches.open(CACHE_NAME);
  await cache.put(name, new Response(bytes, { headers: { 'content-type': 'application/octet-stream' } }));
}

async function download(name, spec) {
  const res = await fetch(spec.url, { cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' — ' + name);
  const total = Number(res.headers.get('content-length')) || spec.expected || 0;
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    post({ type: 'progress', file: name, received: received, total: total,
           pct: total ? Math.min(99, Math.round(received / total * 100)) : 0 });
  }
  const out = new Uint8Array(received);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  if (spec.expected && out.byteLength !== spec.expected) {
    throw new Error('قەبارە نادروستە: ' + name + ' ' + out.byteLength + ' ≠ ' + spec.expected);
  }
  await storeCached(spec.cacheName, out);
  return out;
}

async function getFile(name, spec) {
  let bytes = await readCached(spec.cacheName);
  if (bytes && spec.expected && bytes.byteLength !== spec.expected) {
    bytes = null;
    try { const c = await caches.open(CACHE_NAME); await c.delete(spec.cacheName); } catch (e) {}
  }
  if (!bytes) bytes = await download(name, spec);
  return bytes;
}

function decodeTokens(text) {
  const table = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    const idx = line.lastIndexOf(' ');
    table[Number(line.slice(idx + 1))] = line.slice(0, idx);
  }
  return table;
}

async function boot() {
  if (session && tokens) return true;
  if (booting) return booting;
  booting = (async () => {
    post({ type: 'progress', file: 'tokens', received: 0, total: 100, pct: 1 });
    const tokBytes = await getFile('tokens', MODEL_FILES.tokens);
    tokens = decodeTokens(new TextDecoder().decode(tokBytes));
    post({ type: 'progress', file: 'model', received: 0, total: 100, pct: 2 });
    const modelBytes = await getFile('model', MODEL_FILES.model);
    post({ type: 'progress', file: 'model', received: modelBytes.byteLength, total: modelBytes.byteLength, pct: 96 });
    session = await ort.InferenceSession.create(modelBytes, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all'
    });
    post({ type: 'ready', modelId: 'Abdou/quran-asr-small', bytes: modelBytes.byteLength, tokens: tokens.length });
    return true;
  })();
  try { return await booting; } finally { booting = null; }
}

function ctcDecode(logits, frames, classes) {
  let prev = -1;
  let out = '';
  for (let t = 0; t < frames; t++) {
    let best = 0, bestVal = -Infinity;
    const base = t * classes;
    for (let c = 0; c < classes; c++) {
      const v = logits[base + c];
      if (v > bestVal) { bestVal = v; best = c; }
    }
    if (best !== prev && best !== 0) {
      const token = tokens[best];
      if (token && token !== '<blk>' && token !== '<unk>') out += token;
    }
    prev = best;
  }
  return out.replace(/▁/g, ' ').replace(/\s+/g, ' ').trim();
}

async function transcribe(audio) {
  if (!audio || !audio.length) return { text: '', ms: 0 };
  await boot();
  const started = performance.now();
  const feats = self.QuranASRFbank.computeFbank(audio, { sampleRate: 16000, numBins: 80 });
  const dims = [1, feats.numFrames, 80];
  const input = new ort.Tensor('float32', feats.data, dims);
  const lens = new ort.Tensor('int64', BigInt64Array.from([BigInt(feats.numFrames)]), [1]);
  const feeds = {};
  feeds[session.inputNames[0]] = input;
  feeds[session.inputNames[1]] = lens;
  const results = await session.run(feeds);
  const logits = results[session.outputNames[0]];
  const classes = logits.dims[2];
  const frames = logits.dims[1];
  const text = ctcDecode(logits.data, frames, classes);
  return { text: text, ms: Math.round(performance.now() - started), frames: frames };
}

self.onmessage = async (e) => {
  const msg = e.data || {};
  if (msg.type === 'init') {
    try { await boot(); } catch (err) {
      post({ type: 'error', error: String(err && err.message || err) });
    }
    return;
  }
  if (msg.type === 'transcribe') {
    try {
      const r = await transcribe(msg.audio);
      post({ type: 'result', reqId: msg.reqId, text: r.text, ms: r.ms, frames: r.frames });
    } catch (err) {
      post({ type: 'error', reqId: msg.reqId, error: String(err && err.message || err) });
    }
    return;
  }
  if (msg.type === 'status') {
    const cached = await readCached(MODEL_FILES.model.cacheName);
    post({ type: 'status', ready: !!(session && tokens), cachedBytes: cached ? cached.byteLength : 0, expected: MODEL_FILES.model.expected });
    return;
  }
  if (msg.type === 'delete') {
    try { if (session) await session.release(); } catch (err) {}
    session = null; tokens = null;
    await caches.delete(CACHE_NAME);
    post({ type: 'deleted' });
    return;
  }
};
```

## 13. ریسک‌ها و یافته‌های امنیتی (ثبت، نه اصلاح)

- **کلید Groq در مرورگر (واقعیت تایید شده):** اگر proxy پیکربندی نشده باشد و `quran_groq_api_key` در localStorage وجود داشته باشد، مرورگر مستقیم به `GROQ_DIRECT_URL` با `Authorization: Bearer` می‌فرستد. این یعنی کلید در کلاینت است. R4 (حذف این مسیر، proxy-only) به متخصص واگذار شده است.
- **ناهمخوانی سه نسخه‌ی cache-buster:** `v3_r41` (loader small)، `v3_r85` (sw precache)، `20261206_r107` (loader offline). ثبت شده.
- **probe فقط اندازه‌ی مدل:** `quran_asr_small_worker.js:63` فقط `expected` بایت را چک می‌کند، هش نمی‌کند. R5 (SRI/SHA-256) شروع نشده است.
- **CDN بدون هش:** `@quran-lab/tajweedformer@4.0.3/+esm` (v5 L570)، `@huggingface/transformers@3.4.0` و `@xenova/transformers@2.17.2` (offline worker L14–15). نسخه پین است اما هش نه.
- **acceptVerse بدون caller تولیدی:** یعنی گیت low-confidence در مسیر زنده اعمال نمی‌شود. این فعلاً مرز قرارداد است، نه باگ کشف‌شده در مسیر زنده (چون مسیر زنده از QF استفاده نمی‌کند).
- **دو ثابت هم‌نام `QF_MATCHER_ENABLED`:** در `quran_voice_ai_engine.js:1695` و `quran_asr_engines_v5.js:216`. هر دو با `const` تعریف شده‌اند؛ محدوده‌ی دقیق آن‌ها (IIFE یا بلوک) با خواندن کد کامل تایید نشده و متخصص باید بررسی کند که بیرون از محدوده‌ی خود دیده نمی‌شوند.

## 14. حقایق تاییدشده در برابر فرضیات

**تاییدشده (با خواندن فایل یا اجرای تست):**
- HEAD `5a8215e` و پوش به `origin/quran-family-next`.
- `main`، `origin/main`، `backup-before-r118` همگی `a6b9cdf`.
- تعداد تست‌ها: matcher 13/13، `npm test` 35/35، Playwright 45/45.
- `acceptVerse` هیچ caller تولیدی ندارد.
- ناهمخوانی سه cache-buster (بخش ۷ و ۱۳).
- `quran_all_pages.js` قبل از ASR بارگذاری می‌شود.
- فایل‌های index با `i/lf` و working با `w/crlf` (به جز `quran_voice_ai_engine.js` که index آن `i/crlf` است).

**فرضیه / نامعلوم (تایید نشده):**
- رفتار offline واقعی روی دستگاه (`sw.js` fetch: network-first، fallback با `ignoreSearch`): فقط با کد خوانده شده؛ روی موبایل/دسکتاپ اجرا نشده است.
- این‌که `QF_MATCHER_ENABLED` در هر دو فایل به‌درستی scope شده باشد: فقط از روی کد؛ تست مرورگری برای هر دو شاخه نداریم.
- عملکرد `start/stopListening` در `QuranVoiceAI`: محل دقیق آن‌ها با grep تایید نشده (در کد بخش ۹ نیامده).
- اثر ریشه‌ای F1 (بخش ۱۶) تحلیلی است، نه اجرای مرحله‌به‌مرحله.

## 15. ماتریس درخواست‌ها (R1–R7)

| شناسه | وضعیت | یادداشت |
|---|---|---|
| R1 | انجام شد | matcher F2/F3 را رد و F5 را می‌پذیرد (تست‌ها) |
| R2 | انجام شد | آیه‌ی دقیق به خودش نگاشت می‌شود |
| R3 | بخشی | اصلاح F1 (تشابه الرحمن/الرحمان و basmala از tokenize)؛ نرمال‌سازی کامل انجام نشد |
| R4 | شروع نشده | proxy-only و حذف `quran_groq_api_key`؛ متخصص |
| R5 | شروع نشده | SRI/SHA-256 برای jsDelivr/HF؛ متخصص |
| R6 | شروع نشده | canonicalisation نرمال‌سازها؛ متخصص |
| R7 | بخشی | sw.js precache هم‌راستا شد؛ ثابت `BUILD` و لیست `VERSIONED` باقی‌مانده |

## 16. گزارش ریشه‌یابی F1 (برای Infinall Chat)

- **علامت:** تست F1 در `tests/asr_matcher.test.cjs` (L54–L60) برای جلوگیری از نگاشت خطای 8:1 با اطمینان نوشته شده است (نام تست: «never 8:1 confident»). خروجی خطای قبل از اصلاح ذخیره نشده است.
- **ریشه‌ی خطای قبل از اصلاح:** قابل بازسازی از مخزن نیست. فایل `qf_quran_match.js` فقط در commit `5a8215e` وارد مخزن شد و نسخه‌ی قبل از اصلاح ذخیره نشده است. گزارش مرحله‌ی قبل: فهرست `BASMALA` به‌صورت hardcode بود و از `tokenize` عبور نمی‌کرد؛ `EQUIV_SETS` جفت‌های `الرحمن/الرحمان` و `رحمن/رحمان` را نداشت. این گزارش در بازبینی مستقل تایید نشده است.
- **تایید در کد فعلی:** `tokenize` برای `الرحمان`، `الرحمن` و `ٱلرَّحْمَٰنِ` همگی `["الرحمن"]` می‌دهد. یعنی در نسخه‌ی فعلی این سه شکل پیش از `EQUIV_SETS` یکی‌اند؛ نقش دقیق `EQUIV_SETS` در تطابق تایید نشده است.
- **تغییرات گزارش‌شده (کد فعلی):** `EQUIV_SETS` شامل `['الرحمن','الرحمان']` و `['رحمن','رحمان']` است؛ `BASMALA` از `tokenize(...)` ساخته می‌شود (`qf_quran_match.js`). آستانه‌ها و انتظار تست F1 تغییر نکرده‌اند.
- **آزمون فعلی (اجرا شده):** `match` روی «بسم الله الرحمن الرحيم قل هو الله أحد» → `{surah:112, ayah:1, rank:4, coverage:1, shared:4, words:4, confident:true}`؛ و روی «قل هو الله أحد» همین نتیجه. تست `tests/asr_matcher.test.cjs` (L54–L60) همین رفتار را پوشش می‌دهد. خروجی خطای قبل از اصلاح ذخیره نشده و در بخش ۱۸ «ثبت نشده» است.
- **نیاز به تایید متخصص:** ریشه‌یابی و نقش `EQUIV_SETS` باید توسط Infinall Chat بازبینی شود.

## 17. آنچه انجام نشد (عمداً)

- R4، R5، R6، failover adapter: شروع نشده‌اند.
- هیچ الگوریتم ASR جدیدی طراحی یا پیاده‌سازی نشده است.
- مسیر زنده‌ی aligner (`doQuranWordsMatch` داخلی) تغییر نکرده است.
- ثابت‌های آستانه و انتظارات تست F1 تغییر نکرده‌اند.
- `main` و `origin/main` لمس نشده‌اند.


## 18. خطاها و خروجی خطا

- خطای فعلی در تست‌ها: **هیچ**. خروجی‌های آخرین اجرا در بخش ۴ و `node --check` در زیر آمده است:
- `node --check qf_quran_match.js`: OK
- `node --check quran_voice_ai_engine.js`: OK
- `node --check quran_asr_engines_v5.js`: OK
- `node --check quran_asr_small_worker.js`: OK
- `node --check sw.js`: OK
- `node --check quran_asr_fbank.js`: OK
- `node --check quran_offline_whisper_worker.js`: OK
- خطای قبل از اصلاح F1: خروجی خطای دقیق در فایل‌های temp ذخیره نشده بود؛ بنابراین این‌جا به‌صورت گزارش‌شده ثبت می‌شود و بازتولید نشده است.
- هشدار git: `LF will be replaced by CRLF` (بخش ۵). این خطا نیست.

## 19. دستورات بازتولید (فقط خواندن)

```
git rev-parse --short HEAD          # انتظار: 5a8215e
git ls-files --eol <file>            # وضعیت CRLF/LF
node --test tests/asr_matcher.test.cjs
npm test                             # انتظار: 35/35
npx playwright test                  # انتظار: 45 passed (ابتدا سرور روی 8090)
```

- سرور تست: `node tests/e2e/serve.cjs` روی `127.0.0.1:8090`؛ پس از پایان باید استوپ شود.
- برای خواندن کد، `tr -d '\r' < فایل | sed -n 'START,ENDp'` (فقط خواندن، بدون نوشتن). شماره‌ی خط‌ها را از بخش ۹ بگیرید.

## 20. REQUEST FOR INFINALL CHAT

1. کد جایگزین یا تکمیلی را روی branch `quran-family-next` و بر اساس commit `5a8215e` بنویسید. هیچ فایل دیگری (از جمله `main`) را تغییر ندهید.
2. ریشه‌یابی F1 (بخش ۱۶) را بازبینی کنید؛ به‌ویژه افزودن `EQUIV_SETS` و جایگزینی `BASMALA` با `tokenize`.
3. `acceptVerse` را به مسیر زنده وصل کنید یا مرز فعلی را تایید کنید (بخش ۱۰).
4. R4: حذف مسیر کلید Groq در مرورگر (بخش ۱۳)؛ R5: SRI یا SHA-256 برای همه‌ی CDNها و مدل‌ها؛ R6: canonicalisation نرمال‌سازها.
5. ناهمخوانی cache-buster ها (بخش ۷) را اصلاح کنید و probe مدل را از اندازه به هش ارتقا دهید.
6. تست‌های جدید را همراه کد بنویسید؛ هیچ آستانه یا انتظار تستی را بدون تایید مالک تغییر ندهید.
7. هیچ کلید، توکن یا مقدار مخفی در کد یا تست commit نکنید.
8. کد را جدا commit کنید و فقط به `quran-family-next` push کنید.
