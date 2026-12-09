const test = require('node:test');
const assert = require('node:assert');
const M = require('../qf_quran_match.js');

// --- F2 / F3: false accepts must be rejected ---
test('F2 - different roots rejected', () => {
  assert.strictEqual(M.doQuranWordsMatch('يستنبئك', 'يستنطئك'), false);
});
test('F3 - different word and pronoun rejected', () => {
  assert.strictEqual(M.doQuranWordsMatch('الضالين', 'الظالمين'), false);
  assert.strictEqual(M.doQuranWordsMatch('عليهم', 'عليهن'), false);
  assert.strictEqual(M.doQuranWordsMatch('أنعمت', 'أنعمتم'), false);
});

// --- F5: genuine variants must stay accepted ---
test('F5 - qira/orthography variants accepted', () => {
  assert.strictEqual(M.doQuranWordsMatch('الصراط', 'السراط'), true);
  assert.strictEqual(M.doQuranWordsMatch('ءامنوا', 'امنوا'), true);
  assert.strictEqual(M.doQuranWordsMatch('الصلوة', 'الصلاه'), true);
  assert.strictEqual(M.doQuranWordsMatch('ملكيوم', 'مالكيوم'), true);
});

// --- Regression: the "false" rows from the probe table ---
test('clearly different words stay rejected', () => {
  assert.strictEqual(M.doQuranWordsMatch('الرحمن', 'الرحيم'), false);
  assert.strictEqual(M.doQuranWordsMatch('الغضب', 'الكتب'), false);
  assert.strictEqual(M.doQuranWordsMatch('لكم', 'لهم'), false);
  assert.strictEqual(M.doQuranWordsMatch('الذين', 'الذي'), false);
});

// --- Verse index fixture (deterministic; no big data file needed) ---
function fixtureIndex() {
  const ix = M.createIndex();
  const F = [
    [1,1,'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'],
    [1,2,'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ'],
    [1,3,'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'],
    [1,4,'مَٰلِكِ يَوْمِ ٱلدِّينِ'],
    [1,5,'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ'],
    [1,6,'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ'],
    [1,7,'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ'],
    [2,2,'ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ'],
    [8,1,'يَسْـَٔلُونَكَ عَنِ ٱلْأَنفَالِ قُلِ ٱلْأَنفَالُ لِلَّهِ وَٱلرَّسُولِ'],
    [9,51,'قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا'],
    [79,6,'يَوْمَ تَرْجُفُ ٱلرَّاجِفَةُ'],
    [112,1,'قُلْ هُوَ ٱللَّهُ أَحَدٌ'],
    [112,2,'ٱللَّهُ ٱلصَّمَدُ']
  ];
  F.forEach(r => ix.add(r[0], r[1], r[2]));
  return ix;
}

// --- F1: exact wrong-verse must not map to 8:1 confident ---
test('F1 - 112:1 with basmala maps to 112:1, never 8:1 confident', () => {
  const ix = fixtureIndex();
  const r = ix.match('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ');
  assert.strictEqual(r.surah, 112);
  assert.strictEqual(r.ayah, 1);
  assert.ok(!(r.surah === 8 && r.confident), 'must not be 8:1 confident');
});

test('plain 112:1 maps to itself confidently', () => {
  const r = fixtureIndex().match('قل هو الله احد');
  assert.strictEqual(r.surah, 112);
  assert.strictEqual(r.ayah, 1);
  assert.strictEqual(r.confident, true);
});

// --- F4: standard spelling must match 1:4 ---
test('F4 - standard spelling مالك يوم الدين -> 1:4 confident', () => {
  const r = fixtureIndex().match('مالك يوم الدين');
  assert.strictEqual(r.surah, 1);
  assert.strictEqual(r.ayah, 4);
  assert.strictEqual(r.confident, true);
});

test('correct verses still match', () => {
  const ix = fixtureIndex();
  const a = ix.match('الحمد لله رب العالمين');
  assert.strictEqual(a.surah, 1); assert.strictEqual(a.ayah, 2);
  assert.strictEqual(a.confident, true);
  const b = ix.match('ذلك الكتاب لا ريب فيه');
  assert.strictEqual(b.surah, 2); assert.strictEqual(b.ayah, 2);
});

test('short ambiguous phrase is not confident', () => {
  const r = fixtureIndex().match('الرحمن الرحيم');
  assert.strictEqual(r.confident, false);
});

// --- Low-confidence contract: display-only, never selects a verse ---
test('acceptVerse: low-confidence candidate is NOT applied', () => {
  const r = fixtureIndex().match('الرحمن الرحيم');
  let calls = 0;
  const applied = M.acceptVerse(r, () => { calls++; });
  assert.strictEqual(applied, false);
  assert.strictEqual(calls, 0);
});

test('acceptVerse: non-Quran sentence yields no accepted verse', () => {
  const r = fixtureIndex().match('كلمات لا علاقة لها بالقرآن أبدا');
  assert.strictEqual(r.confident, false);
  let calls = 0;
  assert.strictEqual(M.acceptVerse(r, () => { calls++; }), false);
  assert.strictEqual(calls, 0);
});

test('acceptVerse: confident match IS applied exactly once', () => {
  const r = fixtureIndex().match('قل هو الله احد');
  let got = null;
  assert.strictEqual(M.acceptVerse(r, (x) => { got = x; }), true);
  assert.strictEqual(got.surah, 112);
  assert.strictEqual(got.ayah, 1);
});

test('acceptVerse: null / zero-verse results are never applied', () => {
  assert.strictEqual(M.acceptVerse(null, () => { throw new Error('applied'); }), false);
  assert.strictEqual(M.acceptVerse({ surah: 0, ayah: 0, confident: true }, () => { throw new Error('applied'); }), false);
});
