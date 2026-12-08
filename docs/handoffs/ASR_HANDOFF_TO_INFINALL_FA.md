# ASR_HANDOFF_TO_INFINALL_FA — تشخیص قرائت قرآن

**وضعیت:** در انتظار کد متخصص (AWAITING SPECIALIST CODE). هیچ موتور، ماتچر، یا کد ASR تغییر نکرده است. فقط ممیزی، پروب‌های فقط‌خواندنی و این سند انجام شده است.
**شاخه:** `quran-family-next`. روی `main` اعمال نشود.
**نسخه:** v3_r119.
**پروب:** `C:/Users/Ibo/AppData/Local/Temp/quran-family-backup/asr_probe.cjs` (خارج از مخزن؛ فقط Node لازم است).

---

## 1. مسئله

قابلیت قرائت باید آنچه کاربر می‌خواند را تشخیص دهد، آن را به آیه‌ی درست نگاشت کند، و جایگاه خواندن را دنبال کند. ممیزی نشان داد:

- ماتچر کلمه، جایگزینی‌های غیرقرائتی را می‌پذیرد (مثلاً `الضالين/الظالمين`).
- `matchQuran` برای متن دقیق یک آیه، آیه‌ی دیگری را با `confident:true` برمی‌گرداند (متن 112:1 → 8:1).
- املای استاندارد (غیرعثمانی) با `matchQuran` تطابق ندارد.
- کلید Groq در مرورگر ذخیره و مستقیم به `api.groq.com` فرستاده می‌شود.
- مدل‌های آفلاین بدون هش یکپارچگی بارگذاری می‌شوند.

## 2. رفتار مشاهده‌شده (پروب)

**`doQuranWordsMatch(spoken, target)`** (`quran_voice_ai_engine.js` 484):

| گفتار | هدف | نتیجه | انتظار |
|---|---|---|---|
| الصراط | السراط | true | مجاز (تفاوت قرائت) |
| يستنبئك | يستنطئك | **true** | رد (ریشه‌ی متفاوت) |
| ملكيوم | مالكيوم | true | مجاز (املا) |
| الضالين | الظالمين | **true** | رد |
| عليهم | عليهن | **true** | رد (ضمیر متفاوت) |
| أنعمت | أنعمتم | **true** | رد (صیغه متفاوت) |
| ءامنوا | امنوا | true | مجاز (همزه) |
| الصلوة | الصلاه | true | مجاز (املا) |
| الرحمن | الرحيم | false | درست |
| الغضب | الكتب | false | درست |
| لكم | لهم | false | درست |
| الذين | الذي | false | درست |
| الحمد | الحمدو | false | درست |

**`QuranASR5.matchQuran(text)`** (`quran_asr_engines_v5.js` 212):

| ورودی | نتیجه | انتظار |
|---|---|---|
| متن دقیق 112:1 (با اعراب) | **8:1، confident:true** | 112:1 |
| متن دقیق 1:4 (با اعراب) | 1:4، confident:true | درست |
| `مالك يوم الدين` (املای استاندارد) | **79:6، confident:false** | 1:4 |
| `قل هو الله احد` | **9:51، confident:true** | 112:1 |
| `الحمد لله رب العالمين` | 1:2، confident:true | درست |
| `الرحمن الرحيم` | 1:3، confident:true | مبهم (بین سوره‌ها) |
| `ذلك الكتاب لا ريب فيه` | 2:2، confident:true | درست |

## 3. بازتولید

```
cd C:/Users/Ibo/Documents/GitHub/quran-family
node C:/Users/Ibo/AppData/Local/Temp/quran-family-backup/asr_probe.cjs
```
متن آیات از `quran_all_pages.js` بارگذاری می‌شود. اسکریپت مرورگر نمی‌خواهد.

## 4. محیط، محدودیت دستگاه، و نیازهای آنلاین/آفلاین

- Windows 11، Git Bash، Node v26.13.1، npm 11.20.0.
- `@playwright/test` ^1.65.2؛ Chromium، Edge، Chrome.
- سرور محلی: `node tests/e2e/serve.cjs` روی `127.0.0.1:8090`.
- **دسترسی میکروفون:** `getUserMedia` نیاز به زمینه‌ی امن (HTTPS یا localhost) و اجازه‌ی کاربر دارد (کد: `quran_voice_ai_engine.js` 1019؛ رفتار مرورگر از کد تأیید نشده).
- **آفلاین:** مدل کوچک حدود ۳۶ مگابایت، مدل Whisper سطح `base` حدود ۱۰۰ مگابایت، `tiny` کوچک‌تر. دانلود اولیه به اینترنت نیاز دارد؛ پس از کش‌شدن، اجرا آفلاین ممکن است (کد: کش `quran-asr-small-v1`).
- **آنلاین:** Groq و پروکسی نیاز به اینترنت دارند.
- **محدودیت:** در محیط عامل میکروفون، اجرای مدل، و تماس با Groq/HF انجام نشد. زمان اجرای واقعی ASR تأیید نشده است.

## 5. فایل‌های درگیر

| فایل | خطوط | نقش |
|---|---|---|
| `quran_voice_ai_engine.js` | 2276 | موتور صوتی، مسیر Groq، `normalizeQuranWord` (266)، `tokenizeQuranText` (350)، `extractCleanVerseWords` (372)، `doQuranWordsMatch` (484)، `createRecitationAligner` (589)، `window.QuranVoiceAI` (2274) |
| `quran_asr_engines_v5.js` | 1155 | `normalizeAr` (147)، `matchQuran` (212)، `window.QuranASR5` (1117)، UI موتورها و آدرس‌های ابری |
| `quran_asr_small_worker.js` | 176 | ورکر مدل کوچک CTC؛ `importScripts` از `vendor/ort/ort.wasm.min.js` و `quran_asr_fbank.js` |
| `quran_asr_fbank.js` | 117 | ویژگی fbank به سبک Kaldi، ۸۰ باند |
| `quran_offline_whisper_worker.js` | 241 | Whisper آفلاین؛ Transformers.js از jsDelivr؛ سطوح tiny/base؛ آینه‌ی خودی |
| `murajaa_features_engine.js` | 2075 | `normalizeArabic` (259) |
| `app_ultimate_extensions.js` | 3403 | `normalizeArabicForMatch` (1905)؛ `createRecitationAligner` (2486)؛ `feedTokens` (2600)؛ `tarteelState` (1802)؛ کلاس‌های هایلایت (2977–2984) |
| `app_v4_master_overhaul.js` | — | `normalizeArabicSearch` (1326)، جستجو، نه تطابق قرائت |
| `backend-worker/worker.js` | 221 | پروکسی Cloudflare برای Groq؛ مسیرهای `/api/transcribe` و `/transcribe`؛ سقف ۲۵ مگابایت؛ ۴۵ درخواست در دقیقه |
| `vendor/ort/` | — | `ort.wasm.min.js`، `ort-wasm-simd-threaded.mjs`، `ort-wasm-simd-threaded.wasm` |
| `quran_all_pages.js` | 609 | `QURAN_ALL_PAGES`: متن عثمانی |
| `index.html` | — | تگ‌های اسکریپت ASR (4273–4279، 9334، 9344) |
| `sw.js` | — | precache؛ `./quran_asr_fbank.js?v=v3_r85` و `./vendor/ort/ort.wasm.min.js` |

## 6. گزیده‌های کد (عین متن)

`quran_voice_ai_engine.js` 20–28:
```js
const GROQ_PROXY_URL = (typeof window.QURAN_GROQ_PROXY_URL === 'string' && window.QURAN_GROQ_PROXY_URL.trim())
  ? window.QURAN_GROQ_PROXY_URL.trim()
  : 'https://quran-voice-proxy.YOUR-SUBDOMAIN.workers.dev/api/transcribe';
const GROQ_DIRECT_URL = 'https://api.groq.com/openai/v1/audio/transcriptions';
const GROQ_KEY_STORAGE = 'quran_groq_api_key';
```
خط 101: `const CLOUD_ENGINE_CONFIGURED = !/YOUR-SUBDOMAIN|example\.com|\/\/\s*$/i.test(GROQ_PROXY_URL);`

`quran_voice_ai_engine.js` 1201–1203: `AbortController` با `setTimeout(() => controller.abort(), 12000)`.

`quran_asr_small_worker.js` 4، 9–16:
```js
importScripts('vendor/ort/ort.wasm.min.js', 'quran_asr_fbank.js');
url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/model.int8.onnx', expected: 36081762
url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/tokens.txt', expected: 180
```
خط 63: `if (spec.expected && out.byteLength !== spec.expected)`. فقط بررسی اندازه؛ هش وجود ندارد.

`quran_offline_whisper_worker.js` 14–20:
```js
{ url: 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0/dist/transformers.min.js', v3: true },
{ url: 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js', v3: false }
const SELF_BASE = 'https://ibolaahmad-lab.github.io/quran-asr-models/';
```

## 7. مسیر ضبط (Capture pipeline)

1. `navigator.mediaDevices.getUserMedia` (`quran_voice_ai_engine.js` 1019).
2. `AudioContext` با نرخ دستگاه (معمولاً ۴۸ کیلوهرتز)؛ `createScriptProcessor(4096, 1, 1)` (1058).
3. تبدیل به ۱۶ کیلوهرتز مونو؛ کاهش نرخ با میانگین/درون‌یابی (822–851).
4. انباشت PCM؛ شرط بخش قطعه: `speechDur >= 5500` و حداقل ۴.۵ ثانیه نمونه (1100).
5. کدگذاری WAV ۱۶ بیت مونو ۱۶ کیلوهرتز (`encodeWav16kMono`، 873–892).
6. حداقل نمونه و اوج RMS قبل از ارسال: ۳۲۰۰ نمونه و ۰.۰۰۷۵ (`dispatchPcmUtterance`، 1252–1255؛ برای flush نهایی ۲۴۰۰ و ۰.۰۰۶۵).
7. ارسال به موتور انتخاب‌شده.

**ریسک:** `ScriptProcessorNode` منسوخ است. این یک ریسک سازگاری است، نه خطای تأییدشده.

## 8. موتورها، فال‌بک‌ها، و مجوزها

| موتور (شناسه) | مسیر | فال‌بک | مجوز/منبع | وضعیت |
|---|---|---|---|---|
| `groq_whisper` | پروکسی یا مستقیم Groq | تلاش مجدد HTTP | Groq (شرایط سرویس بررسی نشده) | کلید در مرورگر (بخش 15) |
| `local_whisper` | Transformers.js + Whisper آفلاین | سطوح tiny/base، مخازن HF | Transformers.js (jsDelivr)؛ مدل‌ها بررسی نشده | بدون هش |
| `quran_asr_small` | ORT + CTC | — | `Abdou/quran-asr-small` (کد: MIT، بررسی نشده) | فقط اندازه |
| `google_speech` | Web Speech مرورگر | — | سیاست Google | بدون ضبط |
| `tajweedformer` | SDK (`sdk.quranlab.ai`) | نیاز به کلید مجوز | مجوز تجاری | نامشخص |
| `whisper_quran_ft` | `wasimlhr/whisper-quran-v1` یا سرور سفارشی | — | نامشخص | placeholder |

## 9. نقاط نهایی و مسیرهای شبکه

| مسیر | نوع |
|---|---|
| `POST https://quran-voice-proxy.YOUR-SUBDOMAIN.workers.dev/api/transcribe` | پروکسی (placeholder؛ پیش‌فرض) |
| `POST https://api.groq.com/openai/v1/audio/transcriptions` | مستقیم از مرورگر با کلید کاربر |
| `GET /health` و `/api/health` روی پروکسی | سلامت |
| `https://huggingface.co/Abdou/quran-asr-small/resolve/main/model.int8.onnx` و `tokens.txt` | دانلود مدل کوچک |
| `https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0/...` | Transformers.js (v3) |
| `https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/...` | Transformers.js (v2) |
| `https://ibolaahmad-lab.github.io/quran-asr-models/` | آینه‌ی خودی؛ هش ثبت نشده |
| `omartariq612/tarteel-ai-whisper-tiny-ar-quran-onnx`، `eventhorizon0/tarteel-ai-onnx-whisper-base-ar-quran`، `Xenova/whisper-tiny`، `Xenova/whisper-base` | فال‌بک‌های HF (`quran_offline_whisper_worker.js` 25–38) |
| `https://huggingface.co/wasimlhr/whisper-quran-v1` و `https://my-server/transcribe` | `quran_asr_engines_v5.js` 734–735 (لینک مدل و placeholder برای سرور سفارشی) |

## 10. فال‌بک و failover

- **Groq (کد مسیر):** برای ۴۲۹، ۵۰۲، ۵۰۴ تا دو بار با تأخیر نمایی (۱ و ۲ ثانیه) یا `Retry-After` تا ۴ ثانیه تلاش مجدد می‌شود (خطوط 1220–1227). برای ۴۰۱/۴۰۳ و ۴۲۹/۵۰۳ پیام کاربر نشان داده می‌شود (خطوط 1230–1235). در شکست، `null` برمی‌گردد. یعنی **هیچ سوئیچ خودکار به موتور دیگر در همین تابع نیست**؛ تصمیم به فراخواننده واگذار شده (بررسی نشده).
- **زمان‌تمام‌شدن:** ۱۲ ثانیه برای هر درخواست Groq؛ ۶۰ ثانیه برای موتور کوچک؛ ۹۰ ثانیه برای Tarteel.
- **آفلاین:** `isOfflineReady` = false اگر مدل دانلود نشده باشد. فال‌بک مخازن HF به ترتیب و سپس Xenova (`quran_offline_whisper_worker.js`).
- **سطوح مدل:** `tiny` (q4)، `base` (fp16؛ حدود ۹۹.۷ مگابایت).

## 11. ساختارهای خروجی و رابط‌های سازگار

- **`doQuranWordsMatch(spoken, target) → boolean`**.
- **`matchQuran(text) → { surah, ayah, rank, coverage, shared, words, confident }`**.
- **موتورهای ابری/آفلاین:** `{ text: string, ... }` یا `{ text: '', error: 'timeout' }` (`quran_asr_engines_v5.js` 355، 538).
- **Groq:** پاسخ JSON با فیلد متن؛ `res.json()` برگردانده می‌شود.
- **تراز:** `aligner.feedTokens(tokens, { allowOpeningBasmalah })` (`quran_voice_ai_engine.js` 633).
- **آیه‌ی `QURAN_ALL_PAGES`:** `{ num, globalNum, surahNum, surahAr, surahDe, juz, hizbQuarter, ar, ... }`.
- **رابط‌های سازگار (نباید شکسته شوند):**
  - `window.QuranVoiceAI` (2274): `getEngine`، `setEngine`، `getEnginesList`، `engineCardClick`، `isListening`، `isFlushing`، `isOfflineReady`، `normalizeQuranWord`، `tokenizeQuranText`، `extractCleanVerseWords`، `doQuranWordsMatch`، `createRecitationAligner`.
  - `window.QuranASR5.matchQuran` (1117).
  - `window.normalizeArabicForMatch` (`app_ultimate_extensions.js` 1939).
  - شناسه‌های موتور: `groq_whisper`، `local_whisper`، `google_speech`، `quran_asr_small`، `tajweedformer`، `whisper_quran_ft`.

## 12. ماتچر، نرمال‌سازی، و تقسیم حروف عربی

- **نرمال‌سازها (چهار نسخه):** `normalizeQuranWord` (`quran_voice_ai_engine.js` 266؛ حذف نشانه‌های وقف، سجده، شماره‌ی آیه)، `normalizeAr` (`quran_asr_engines_v5.js` 147)، `normalizeArabicForMatch` (`app_ultimate_extensions.js` 1905)، `normalizeArabic` (`murajaa_features_engine.js` 259)، و `normalizeArabicSearch` (`app_v4_master_overhaul.js` 1326؛ جستجو). تفاوت‌ها ثبت نشده‌اند.
- **تقسیم کلمه:** `normalizeArabicForMatch(...).split(' ')` (`app_ultimate_extensions.js` 2036–2038) روی فاصله؛ `tokenizeQuranText` (350) برای متن قرآن. تقسیم حروف (letter splitting) برای مقایسه‌ی تک‌حرف وجود ندارد؛ مقایسه روی کلمه است.
- **ماتچر آیه:** `matchQuran` با سطل کلمه‌ی اول و سقف ۶۰ کاندیدا؛ امتیاز `rank` و `coverage`؛ `confident` بر اساس آستانه.
- **ماتچر کلمه:** `doQuranWordsMatch` با قواعد کاراکتری و تحمل املا.

## 13. جداسازی متن عثمانی (Uthmani separation)

- متن نمایش: `QURAN_ALL_PAGES` (عثمانی، با اعراب) — **نباید تغییر کند**.
- متن تطبیق: نرمال‌شده از همان متن؛ نشانه‌های وقف و سجده حذف می‌شوند، اعراب و املا برای تطبیق کنار گذاشته می‌شوند.
- خطر: اگر نرمال‌سازی برای نمایش هم استفاده شود، متن قرآن تغییر می‌کند. کد فعلی این کار را نمی‌کند (تأیید شده در `normalizeQuranWord` و `extractCleanVerseWords`).
- **شرط:** هیچ تغییری روی `quran_all_pages.js` یا متن نمایش نباید انجام شود.

## 14. هایلایت و نمایش جایگاه

- کلاس‌ها روی عناصر آیه: `recited`، `active-word`، `upcoming`، `veiled` (`app_ultimate_extensions.js` 2977–2984). `veiled` فقط وقتی `tarteelState.svStrictVeil` فعال است.
- ورودی هایلایت: خروجی `feedTokens` (2600).
- ویژگی‌های داده: `[data-sv-ayah="سوره:آیه"]`.
- خطر: اگر ماتچر کلمه‌ی غلط را بپذیرد، هایلایت پیشروی نادرست نشان می‌دهد (مرتبط با نگرانی A).

## 15. کلیدهای ذخیره‌سازی (بدون استفاده، بازنویسی، یا مهاجرت)

- `quran_voice_engine`: موتور انتخاب‌شده.
- `quran_offline_model_tier`: `tiny` یا `base`.
- `quran_whisper_quran_server`: آدرس سرور سفارشی.
- `quran_groq_api_key`: **کلید Groq در localStorage**؛ مرورگر آن را مستقیم به `api.groq.com` می‌فرستد (`getGroqKey`، خط 29).
- کش ورکر مدل کوچک: `quran-asr-small-v1` (`CACHE_NAME`، `quran_asr_small_worker.js` 6).

## 16. خطاهای کنسول و شبکه

- در پروب مرورگر روی ۴ زبان و ۳ نما خطای جدیدی ثبت نشد (Playwright 42/42).
- اجرای زمان واقعی ASR انجام نشده؛ خطاهای کنسول و شبکه‌ی مسیر ضبط/ارسال تأیید نشده‌اند.
- خطاهای مورد انتظار: ۴۰۱/۴۰۳ (کلید)، ۴۲۹/۵۰۲/۵۰۳/۵۰۴ (محدودیت/سرویس)، زمان‌تمام‌شدن، شبکه‌ی قطع.

## 17. آزمون‌ها و فیکسچرها

**فیکسچرهای پذیرش (بدون صدا، با متن آیه بدون تغییر):**

| شناسه | ورودی | انتظار |
|---|---|---|
| F1 | متن دقیق 112:1 | 112:1 یا اطمینان پایین (نه 8:1 با `confident:true`) |
| F2 | `doQuranWordsMatch('يستنبئك','يستنطئك')` | `false` |
| F3 | `doQuranWordsMatch('الضالين','الظالمين')` و `('عليهم','عليهن')` | `false` |
| F4 | `مالك يوم الدين` | 1:4 با اطمینان |
| F5 | `('الصراط','السراط')`، `('ءامنوا','امنوا')`، `('الصلوة','الصلاه')` | `true` (محافظ رگرسیون) |

**آزمون‌های موجود:** `node --test "tests/*.test.cjs"` (22 تست؛ گذشت)؛ Playwright 42/42 (گذشت). هیچ آزمون ASR موجود نیست. پیشنهاد: `tests/asr_matcher.test.cjs` (جدید).

## 18. نگرانی‌ها (A–G)

| نگرانی | شرح | شاهد | شدت |
|---|---|---|---|
| A. صحت تطابق | ماتچر کلمه و آیه، پذیرش نادرست | بخش 2، F1–F3 | بالا |
| B. نرمال‌سازی | چهار نرمال‌ساز متفاوت؛ املای استاندارد نامنطبق | بخش 2 (`مالك`، F4)، بخش 12 | بالا |
| C. حریم خصوصی و کلید | کلید Groq در مرورگر؛ صدا به Groq | بخش 9، 15 | بالا |
| D. زنجیره‌ی تأمین | jsDelivr و HF بدون هش؛ مدل کوچک فقط بایت | بخش 9، 10 | بالا |
| E. آفلاین و دسترس‌پذیری | مدل‌های بزرگ؛ دانلود اولیه؛ فال‌بک محدود | بخش 4، 10 | متوسط |
| F. کش و نسخه | `sw.js` precache با نسخه‌ی متفاوت از صفحه؛ `quran-asr-small-v1` | بخش 15، `sw.js` | متوسط |
| G. سازمان کد | پنج نرمال‌ساز؛ تکرار منطق؛ فایل‌های بزرگ | بخش 5، 12 | متوسط |

**حریم خصوصی:** اگر صدا به Groq فرستاده شود، تطابق روی دستگاه نباید «محافظت‌شده‌ی حریم خصوصی» معرفی شود.

## 19. فایل‌های بازگشتی و پذیرش

**فایل‌هایی که متخصص باید بازگرداند (همان شاخه و همان مسیرها):**
- `quran_voice_ai_engine.js`، `quran_asr_engines_v5.js`، `quran_asr_small_worker.js`، `quran_asr_fbank.js`، `quran_offline_whisper_worker.js`، `murajaa_features_engine.js`، `app_ultimate_extensions.js`، `sw.js`، `index.html` (فقط نسخه‌ی اسکریپت‌ها)، `backend-worker/worker.js` (در صورت R4)، `tests/asr_matcher.test.cjs` (جدید)، و یادداشت در `CHANGELOG_FA.md`.
- هر فایل CRLF باشد، `node --check` را بگذراند، و رابط‌های بخش 11 حفظ شوند.

**پذیرش:** F1–F5 گذرا؛ ۲۲ آزمون `node --test` گذرا؛ ۴۲ آزمون Playwright گذرا؛ خطای کنسول جدید نباشد؛ کلیدهای بخش 15 بدون تغییر.

## 20. REQUEST FOR INFINALL CHAT

**وضعیت ویژگی:** تشخیص قرائت قرآن — **در انتظار کد متخصص (AWAITING SPECIALIST CODE)**. تا زمانی که کدی که F1–F5 و پذیرش بخش 19 را بگذراند بازنگردد، هیچ تغییر موتوری اعمال نمی‌شود.

**درخواست‌ها:**
- **R1.** ماتچر کلمه: F2 و F3 رد شوند؛ F5 پذیرفته بماند؛ هر پذیرش مجاز با منبع مستند شود.
- **R2.** `matchQuran`: متن دقیق آیه به خودش نگاشت شود؛ آیه‌ی نادرست نتواند `confident:true` بگیرد. سطل کلمه‌ی اول حفظ یا مستند شود.
- **R3.** نرمال‌سازی املای استاندارد برای تطبیق (F4)؛ متن نمایش عثمانی بماند.
- **R4.** مسیر مستقیم Groq در مرورگر با پروکسی جایگزین، یا توجیه مستند. کلید نباید در localStorage بماند.
- **R5.** SRI برای jsDelivr؛ هش واقعی برای مدل‌ها و فایل‌های HF (نه فقط بایت).
- **R6.** یکپارچه‌سازی نرمال‌سازها؛ یا مستندسازی پنج نسخه‌ی فعلی (بخش 12).
- **R7.** هم‌ترازی نسخه‌های precache در `sw.js` با درخواست صفحه.

**قوانین:** لطفاً روی `quran-family-next` کار کنید؛ به `main` دست نزنید؛ کلید واقعی، توکن، یا کد دسترسی در مخزن نگذارید؛ متن قرآن را تغییر ندهید؛ هر ناهمخوانی با کد را پیش از تغییر گزارش دهید.
