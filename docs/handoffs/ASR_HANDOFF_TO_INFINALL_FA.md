# ASR_HANDOFF_TO_INFINALL_FA — Quran recitation recognition

**Status:** AWAITING SPECIALIST CODE. No engine replacement, no matcher change, and no new ASR code have been made by the local agent. Only audit, read-only probes, and this handoff exist.
**Branch:** `quran-family-next` (base commit `156965b`). Do not apply to `main`.
**Date:** v3_r119 audit.

---

## 1. Problem

The recitation feature must recognise what the user recites, match it to a Quran verse without false accepts, and follow the user's position. The audit found the matcher accepts wrong words and wrong verses. The recognition pipeline also has several sources of silent failure (CDN/model URLs, no integrity hashes, a Groq key in the browser, duplicated normalisers).

## 2. Observed behaviour (facts from probes)

Probe script: `quran-family-backup/asr_probe.cjs` (outside repo). Loads the real `quran_all_pages.js`, `quran_voice_ai_engine.js`, and `quran_asr_engines_v5.js` in a `vm` sandbox, then calls the functions.

**`doQuranWordsMatch(spoken, target)` results:**

| spoken | target | result | expected |
|---|---|---|---|
| الصراط | السراط | true | acceptable qira'a variant |
| يستنبئك | يستنطئك | true | **false accept**, different roots |
| ملكيوم | مالكيوم | true | acceptable (spelling) |
| الضالين | الظالمين | true | **false accept**, different words |
| عليهم | عليهن | true | **false accept**, different pronoun |
| أنعمت | أنعمتم | true | **false accept**, different form |
| ءامنوا | امنوا | true | acceptable (hamza) |
| الصلوة | الصلاه | true | acceptable (orthography) |
| الرحمن | الرحيم | false | correct |
| الغضب | الكتب | false | correct |
| لكم | لهم | false | correct |
| الذين | الذي | false | correct |

**`QuranASR5.matchQuran(text)` results:**

| input | result | expected |
|---|---|---|
| exact 112:1 `بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ` | **8:1**, confident:true | 112:1 (wrong verse, confident) |
| exact 1:4 `مَٰلِكِ يَوْمِ ٱلدِّينِ` | 1:4, confident:true | correct |
| plain `مالك يوم الدين` (standard spelling) | **79:6**, confident:false | 1:4 (miss) |
| `قل هو الله احد` | **9:51**, confident:true | 112:1 (wrong verse, confident) |
| `الحمد لله رب العالمين` | 1:2, confident:true | correct |
| `الرحمن الرحيم` | 1:3, confident:true | correct (but short phrase, ambiguous across surahs) |
| `ذلك الكتاب لا ريب فيه` | 2:2, confident:true | correct |

**Conclusion of probes:** (a) the word matcher is too permissive for some non-qira'a substitutions; (b) `matchQuran` returns `confident:true` for wrong verses, including an exact verse text; (c) the standard (non-Uthmani) spelling of a verse does not match, so user input in ordinary orthography fails; (d) the matcher ranks by first-word bucket and capped candidate set (`slice` cap 60).

## 3. Reproduction

```
cd C:/Users/Ibo/Documents/GitHub/quran-family
node <path-to-asr_probe.cjs>        # see section 15 for the probe itself
```
The probe needs only Node and does not use the browser. It is not in the repo; recreate it from the file list in section 5 and the fixtures in section 14.

## 4. Environment

- OS: Windows 11, Git Bash for scripts.
- Node v26.13.1, npm 11.20.0. Playwright `@playwright/test` ^1.65.2.
- Browser: Chromium (Playwright), Edge and Chrome installed locally.
- Repo branch: `quran-family-next`. HEAD `156965b`.
- Local server: `node tests/e2e/serve.cjs` on `127.0.0.1:8090`.

## 5. Affected files (ASR / recitation scope)

| file | lines | role |
|---|---|---|
| `quran_voice_ai_engine.js` | 2276 | engine switcher, Groq cloud path, `normalizeQuranWord` (266), `MUQATTAAT_SEQUENCES` (464), `doQuranWordsMatch` (484), `stripOpeningFormulas` (549), `createRecitationAligner` (589), exports at ~1693 and `window.QuranVoiceAI` ~2274 |
| `quran_asr_engines_v5.js` | 1155 | `normalizeAr` (147), `matchQuran` (212), `window.QuranASR5` (1117), bucket cap 60 |
| `quran_asr_small_worker.js` | 176 | web worker: ORT model download, `importScripts('vendor/ort/ort.wasm.min.js','quran_asr_fbank.js')` |
| `quran_asr_fbank.js` | 117 | 80-bin kaldi-style fbank features; used only by the small worker and `sw.js` |
| `quran_offline_whisper_worker.js` | 241 | offline Whisper: Transformers.js from jsDelivr, model tiers, self-mirror base |
| `murajaa_features_engine.js` | 2075 | separate Arabic normaliser `normalizeArabic` (259) |
| `smart_voice_fx.js` | 145 | voice FX helper |
| `app_ultimate_extensions.js` | — | `normalizeArabicForMatch` (1905); calls `window.QuranVoiceAI.createRecitationAligner()` at 2484/2486; `feedTokens` at 2600; global `tarteelState` (1802) |
| `app_v4_master_overhaul.js` | — | `normalizeArabicSearch` (1326) |
| `backend-worker/worker.js` | 221 | Cloudflare Worker proxy for Groq: CORS allow-list, 25 MB limit, per-IP rate limit 45, `env.GROQ_API_KEY` secret |
| `vendor/ort/` | — | `ort.wasm.min.js`, `ort-wasm-simd-threaded.mjs`, `ort-wasm-simd-threaded.wasm` (~11 MB) |
| `index.html` | ~4273, 4274, 4279, 9344 | script tags for recognition files |
| `sw.js` | — | precache list with versions differing from page requests (see G-6) |
| `quran_all_pages.js` | — | `QURAN_ALL_PAGES`: Uthmani Arabic text, 604 pages |

## 6. Relevant excerpts (verbatim, trimmed)

`quran_voice_ai_engine.js` lines 20–28:
```js
const GROQ_PROXY_URL = (typeof window.QURAN_GROQ_PROXY_URL === 'string' && window.QURAN_GROQ_PROXY_URL.trim())
  ? window.QURAN_GROQ_PROXY_URL.trim()
  ...
const GROQ_DIRECT_URL = 'https://api.groq.com/openai/v1/audio/transcriptions';
const GROQ_KEY_STORAGE = 'quran_groq_api_key';
```
Line 101: `const CLOUD_ENGINE_CONFIGURED = !/YOUR-SUBDOMAIN|example\.com|\/\/\s*$/i.test(GROQ_PROXY_URL);`
Line 1190: `// Direct Groq OpenAI-compatible transcription API (browser -> api.groq.com).`

`quran_offline_whisper_worker.js` lines 14–20:
```js
{ url: 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0/dist/transformers.min.js', v3: true },
{ url: 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js', v3: false }
const SELF_BASE = 'https://ibolaahmad-lab.github.io/quran-asr-models/';
```

`quran_asr_small_worker.js` line 4 and 9–14:
```js
importScripts('vendor/ort/ort.wasm.min.js', 'quran_asr_fbank.js');
url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/model.int8.onnx',
url: 'https://huggingface.co/Abdou/quran-asr-small/resolve/main/tokens.txt',
```
Line 11 `expected: 36081762`; line 72 checks `bytes.byteLength !== spec.expected`. This is a size check only; no hash.

`quran_asr_engines_v5.js` line 212: `function matchQuran(text) {`; line 1117: `window.QuranASR5 = {`.

## 7. Data structures

- Verse index entry (from `QURAN_ALL_PAGES`): `{ num, globalNum, surahNum, surahAr, surahDe, juz, hizbQuarter, ar, ... }`.
- `matchQuran` result: `{ surah, ayah, rank, coverage, shared, words, confident }`.
- Aligner `feedTokens(tokens, {allowOpeningBasmalah})` returns alignment state (see `createRecitationAligner`, line 589).

## 8. Compatible interfaces (must not break)

- `window.QuranVoiceAI` (set near line 2274) with: `getEngine`, `setEngine`, `getEnginesList`, `engineCardClick`, `isListening`, `isFlushing`, `isOfflineReady`, `normalizeQuranWord`, `tokenizeQuranText`, `extractCleanVerseWords`, `doQuranWordsMatch`, `createRecitationAligner`.
- `window.QuranASR5` with `matchQuran` (1127).
- `window.normalizeArabicForMatch` (app_ultimate_extensions.js 1939).
- Engine IDs: `groq_whisper`, `local_whisper`, `google_speech`, `quran_asr_small`, `tajweedformer`, `whisper_quran_ft`.

## 9. Storage keys (must not be reused or migrated)

- `quran_voice_engine` — selected engine.
- `quran_offline_model_tier` — `tiny` (q4) or `base` (fp16).
- `quran_whisper_quran_server` — server setting.
- `quran_groq_api_key` — **Groq key stored in localStorage** (see G-1).

## 10. Logs

No new console errors in browser probe over 4 languages (`ku`, `ar`, `en`, `de`) and 3 viewports (42/42 Playwright). The probes above did not log errors. No ASR runtime was exercised (no microphone, no model download in the sandbox).

## 11. Attempts already made

- Read-only inspection of all listed files.
- `node --check` on all changed JS: pass.
- Matcher probes (section 2): run against real files.
- Confirmed the aligner is a call-site dependency (`app_ultimate_extensions.js` calls `window.QuranVoiceAI.createRecitationAligner`), not a duplicate copy.
- Did **not** replace or tune any engine. No model downloaded, no network call to Groq or HF.

## 12. Facts vs. assumptions

**Facts (verified):**
- `doQuranWordsMatch` accepts `يستنبئك/يستنطئك`, `الضالين/الظالمين`, `عليهم/عليهن`, `أنعمت/أنعمتم`.
- `matchQuran` returns `confident:true` for exact 112:1 text mapped to 8:1, and for `قل هو الله احد` mapped to 9:51.
- Standard-orthography `مالك يوم الدين` does not map to 1:4 (returns 79:6, `confident:false`).
- Groq key is in localStorage and sent to `api.groq.com` directly from the browser (GROQ_DIRECT_URL).
- Offline worker loads Transformers.js from jsDelivr with no integrity hash.
- Small model size check is by byte count only (36081762).
- `quran_asr_fbank.js` is referenced only by the small worker and `sw.js`.
- `sw.js` precache versions differ from page-requested versions (G-6).

**Assumptions (not verified):**
- That the Quran word-matching failures above affect real users at the rate implied. No user data was measured.
- That `Abdou/quran-asr-small` is the intended model and its licence permits use. Not verified.
- That the three third-party HF repos (`omartariq612/...`, `eventhorizon0/...`, `Xenova/...`) serve the expected weights. Not verified.
- That the self-mirror `ibolaahmad-lab.github.io/quran-asr-models/` contents match the listed hashes (none recorded).

## 13. Constraints

- Do not change Quran text (`QURAN_ALL_PAGES`) or tafsir. Any normalisation is for matching only; display text must stay Uthmani.
- Do not present on-device matching as privacy-protected if audio is sent to Groq.
- Do not reuse, overwrite, or migrate the storage keys in section 9.
- Keep offline behaviour; do not add a required network dependency.
- Keep `CRLF` line endings on touched JS files.
- Kurdish teacher-lessons section (`hujra_lessons_*`) is out of scope and must not change.
- No secrets, tokens, or real access codes in the repo or handoff.

## 14. Tests

**Five fixtures (for specialist to implement as deterministic unit tests, no audio):**

1. **F1 — wrong-verse exact text:** input 112:1 exact → must NOT return 8:1 with confident:true. Expected: 112:1 or low-confidence.
2. **F2 — false word accept:** `doQuranWordsMatch('يستنبئك','يستنطئك')` → must be `false`.
3. **F3 — false word accept:** `doQuranWordsMatch('الضالين','الظالمين')` and `('عليهم','عليهن')` → must be `false`.
4. **F4 — standard spelling:** `مالك يوم الدين` → must match 1:4 (confident).
5. **F5 — accepted variants:** `doQuranWordsMatch('الصراط','السراط')`, `('ءامنوا','امنوا')`, `('الصلوة','الصلاه')` → must remain `true` (regression guard).

Each fixture must run in `node --test`. Playwright is not needed for unit fixtures.

## Annex A — Dependency graph (supports section 5)

```
index.html
 ├─ quran_all_pages.js ─────────────┐ (Uthmani text, read by all matchers)
 ├─ quran_voice_ai_engine.js ───────┤
 │    ├─ normalizeQuranWord / doQuranWordsMatch / createRecitationAligner
 │    └─ Groq path → backend-worker/worker.js OR api.groq.com (direct, key in localStorage)
 ├─ quran_asr_engines_v5.js ── matchQuran (uses QURAN_ALL_PAGES)
 ├─ app_ultimate_extensions.js
 │    ├─ normalizeArabicForMatch (1905)
 │    └─ calls QuranVoiceAI.createRecitationAligner (2484/2486), feedTokens (2600)
 ├─ murajaa_features_engine.js ── normalizeArabic (259)
 └─ smart_voice_fx.js

quran_asr_small_worker.js ── importScripts ──► vendor/ort/ort.wasm.min.js
                          └──────────────────► quran_asr_fbank.js (also in sw.js)
                          └── fetch ──► huggingface.co/Abdou/quran-asr-small (no hash)
quran_offline_whisper_worker.js ── import ──► cdn.jsdelivr.net (transformers 3.4.0 / 2.17.2)
                                 └── fetch ──► ibolaahmad-lab.github.io (self-mirror) + HF fallbacks
sw.js (precache) ── lists the above with versions that differ from page requests
```

## 15. Specific request for Infinall Chat

Please review and, if you agree, return code for:

- **R1.** Fix the word matcher so F2 and F3 are rejected while F5 stays accepted. Keep qira'a variants and orthography tolerance. Document each accepted variant pair with a source.
- **R2.** Fix `matchQuran` so an exact verse maps to itself, and so that a wrong-verse exact match cannot return `confident:true`. Preserve the bucket behaviour or document its replacement.
- **R3.** Add normalisation for standard (non-Uthmani) spelling so F4 passes. Normalisation must be used for matching only; display text stays unchanged.
- **R4.** Replace the Groq direct browser path with the proxy, or document why direct use is acceptable. The key must not be stored in localStorage.
- **R5.** Add SRI/integrity hashes for jsDelivr and Hugging Face downloads, and a real hash check for the small model (size check alone is insufficient).
- **R6.** Unify the Arabic normaliser or document the four current versions and their differences.
- **R7.** Align `sw.js` precache versions with page-requested versions.

## 16. File return list

**Return list (files to return, same branch and paths):**
- `quran_voice_ai_engine.js`, `quran_asr_engines_v5.js`, `quran_asr_small_worker.js`, `quran_asr_fbank.js`, `quran_offline_whisper_worker.js`, `murajaa_features_engine.js`, `app_ultimate_extensions.js`, `sw.js`, `index.html` (script versions only), `backend-worker/worker.js` (if R4 changes), `tests/asr_matcher.test.cjs` (new), plus a short changelog note.
- Each file must be CRLF, pass `node --check`, and keep the `window.QuranVoiceAI` and `window.QuranASR5` interfaces (section 8).

**Acceptance:** F1–F5 pass; all existing 22 `node --test` tests pass; 42 Playwright tests pass; no new console errors; storage keys unchanged.

---

## Concerns for Infinall Chat (A–G)

**A. Matching correctness (high).** Section 2 table. False accepts for different words and wrong verses with `confident:true`. Affects the core promise of the feature.

**B. Normalisation (high).** Standard-orthography input fails (`مالك`). Four separate normalisers (`normalizeAr`, `normalizeQuranWord`, `normalizeArabicForMatch`, `normalizeArabic`, plus `normalizeArabicSearch` and `normalizeMuqattaatPhrase`) with different rules.

**C. Privacy and secrets (high).** Groq API key in `localStorage` (`quran_groq_api_key`) sent from the browser to `api.groq.com`. The proxy path exists (`backend-worker`) but the placeholder URL is not configured by default. Users' audio goes to a third party when cloud engine is selected; this must be stated clearly in the UI.

**D. Supply chain and integrity (high).** jsDelivr CDN scripts and Hugging Face model downloads with no SRI or hash. Small model checked by size only. Third-party HF repos used as fallbacks have no recorded provenance.

**E. Offline and availability (medium).** Offline worker depends on jsDelivr at first load. Model tiers and fallbacks should be tested offline.

**F. Caching and versions (medium).** `sw.js` precache versions differ from page requests (`quran_voice_ai_engine.js?v=v3_r110` vs. page; `quran_asr_small_worker.js?v=v3_r85` vs. `v3_r41`; `quran_offline_whisper_worker.js?v=v3_r85` vs. `20261206_r107`). Risk of stale worker code.

**G. Code organisation (medium).** The aligner is consumed through `window.QuranVoiceAI.createRecitationAligner` (not duplicated). `quran_asr_fbank.js` is referenced by the small worker and `sw.js` only. `tarteelState` is a global in `app_ultimate_extensions.js` (1802).

## Feature status

**ASR / Quran recitation recognition: AWAITING SPECIALIST CODE.** No engine change until the specialist returns code that passes section 14 and the acceptance criteria in section 16.

---

## REQUEST FOR INFINALL CHAT

Please review this handoff against branch `quran-family-next` at `156965b` (or later on that branch). Implement R1–R7 with tests F1–F5 first. Return the files listed in section 16 on `quran-family-next` only. Do not change `main`. Do not add real access codes, Groq keys, or tokens to the repo. Report any mismatch between this handoff and the files you see before making changes.
