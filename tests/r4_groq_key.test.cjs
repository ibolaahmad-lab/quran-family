const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'quran_voice_ai_engine.js'), 'utf8');

test('R4: a legacy localStorage key is purged on load', () => {
  assert.match(src, /localStorage\.removeItem\(\s*GROQ_KEY_STORAGE\s*\)/);
});

test('R4: getGroqKey reads from sessionStorage only', () => {
  const m = src.match(/function\s+getGroqKey\s*\(\)\s*\{[\s\S]*?\}/);
  assert.ok(m, 'getGroqKey must exist');
  assert.match(m[0], /sessionStorage/);
  assert.doesNotMatch(m[0], /localStorage/);
});

test('R4: direct Groq URL is disabled by default', () => {
  assert.match(src, /CLOUD_DIRECT_ALLOWED\s*=\s*\(typeof window\.QURAN_ALLOW_DIRECT_GROQ[\s\S]*?\?\s*window\.QURAN_ALLOW_DIRECT_GROQ\s*:\s*false/);
});

test('R4: cloudTranscribeUrl prefers the proxy', () => {
  const m = src.match(/function\s+cloudTranscribeUrl\s*\(\)\s*\{[\s\S]*?\}/);
  assert.ok(m, 'cloudTranscribeUrl must exist');
  assert.match(m[0], /CLOUD_ENGINE_CONFIGURED/);
  assert.match(m[0], /GROQ_PROXY_URL/);
});

test('R4: transcription fetch goes through cloudTranscribeUrl, not the raw constants', () => {
  assert.match(src, /const\s+endpoint\s*=\s*cloudTranscribeUrl\(\)/);
  assert.doesNotMatch(src, /endpoint\s*=\s*GROQ_DIRECT_URL/);
});
