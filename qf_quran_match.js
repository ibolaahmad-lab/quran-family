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
