/* =============================================================
   qf_jump_gate.js  (v2)
   Decides whether the live recitation may abandon the current
   ayah and follow the reciter to a different verse.

   Design rule: the decision is driven by EVIDENCE (how many
   spoken words actually matched the guessed verse), not by the
   raw number of words the recogniser returned. Unmatched words
   are noise and must never help open the gate.

   Fails closed: if evidence cannot be measured, no jump.
   ============================================================= */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.QFJumpGate = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var T = {
    maxRecitedSoFar: 1,     // no real progress on the current ayah
    minMatchedTokens: 4,    // at least 4 words really matched the guess
    minMatchRatio: 0.70,    // matched / heard, rejects noisy chunks
    minGuessScore: 0.80,    // was 0.75
    maxTargetScore: 0.15    // was 0.20
  };

  function num(v) {
    return (typeof v === 'number' && isFinite(v)) ? v : NaN;
  }

  /* Returns a short reason string when blocked, or '' when allowed.
     Kept separate so tests and debug logs can explain decisions. */
  function explain(o) {
    if (!o) return 'no_input';
    if (o.sameTarget) return 'same_verse';

    var recited = num(o.recitedSoFar);
    var seen    = num(o.tokensSeen);
    var matched = (o.matchedTokens === null || o.matchedTokens === undefined)
      ? NaN : num(o.matchedTokens);
    var gScore  = num(o.guessScore);
    var tScore  = num(o.targetScore);

    // Fail closed on unmeasurable input.
    if (isNaN(recited) || isNaN(seen) || isNaN(gScore) || isNaN(tScore)) {
      return 'unmeasurable_input';
    }
    if (isNaN(matched)) return 'no_matched_token_count';

    if (recited > T.maxRecitedSoFar)   return 'progress_on_current_ayah';
    if (matched < T.minMatchedTokens)  return 'not_enough_matched_words';
    if (seen <= 0)                     return 'no_tokens';
    if ((matched / seen) < T.minMatchRatio) return 'too_much_noise';
    if (gScore < T.minGuessScore)      return 'guess_too_weak';
    if (tScore > T.maxTargetScore)     return 'current_ayah_still_plausible';

    return '';
  }

  function canJumpVerse(o) {
    return explain(o) === '';
  }

  return {
    canJumpVerse: canJumpVerse,
    explain: explain,
    THRESHOLDS: T
  };
});
