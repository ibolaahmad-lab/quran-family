const test = require('node:test');
const assert = require('node:assert');
const G = require('../qf_jump_gate.js');

function base(over) {
  return Object.assign({
    sameTarget: false,
    recitedSoFar: 0,
    tokensSeen: 6,
    matchedTokens: 6,
    guessScore: 0.90,
    targetScore: 0.05
  }, over || {});
}

test('allows a clean jump: fresh start, strong dominant guess', () => {
  assert.strictEqual(G.canJumpVerse(base()), true);
  assert.strictEqual(G.explain(base()), '');
});

test('never jumps to the same verse', () => {
  assert.strictEqual(G.explain(base({ sameTarget: true })), 'same_verse');
});

test('blocks when the reciter already progressed on the current ayah', () => {
  assert.strictEqual(
    G.explain(base({ recitedSoFar: 3 })), 'progress_on_current_ayah');
});

// F-19 core case
test('F-19: 3 matched words plus 1 unrelated word must not jump', () => {
  assert.strictEqual(
    G.explain(base({ tokensSeen: 4, matchedTokens: 3 })),
    'not_enough_matched_words');
});

test('F-19: noisy chunk is rejected even with enough matches', () => {
  // 4 matched out of 10 heard -> ratio 0.40
  assert.strictEqual(
    G.explain(base({ tokensSeen: 10, matchedTokens: 4 })),
    'too_much_noise');
});

test('blocks a 2-token chunk', () => {
  assert.strictEqual(
    G.explain(base({ tokensSeen: 2, matchedTokens: 2 })),
    'not_enough_matched_words');
});

test('blocks when the guess is below the absolute threshold', () => {
  assert.strictEqual(
    G.explain(base({ guessScore: 0.78 })), 'guess_too_weak');
});

test('blocks when the current ayah is still plausible', () => {
  assert.strictEqual(
    G.explain(base({ targetScore: 0.30 })), 'current_ayah_still_plausible');
});

test('boundary: guess 0.80 vs target 0.15 is allowed', () => {
  assert.strictEqual(
    G.explain(base({ guessScore: 0.80, targetScore: 0.15 })), '');
});

test('fails closed when matchedTokens is missing', () => {
  const o = base();
  delete o.matchedTokens;
  assert.strictEqual(G.explain(o), 'no_matched_token_count');
  assert.strictEqual(G.canJumpVerse(o), false);
});

test('fails closed on non-numeric input', () => {
  assert.strictEqual(G.canJumpVerse(base({ guessScore: 'high' })), false);
  assert.strictEqual(G.canJumpVerse(null), false);
});

test('thresholds are exported and stable', () => {
  assert.strictEqual(G.THRESHOLDS.minMatchedTokens, 4);
  assert.strictEqual(G.THRESHOLDS.minMatchRatio, 0.70);
  assert.strictEqual(G.THRESHOLDS.minGuessScore, 0.80);
  assert.strictEqual(G.THRESHOLDS.maxTargetScore, 0.15);
});
