// Unit tests for prayer_schedule.js. Run: node --test "tests/*.test.cjs"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'prayer_schedule.js'));

const BERLIN = { id: 'berlin', country: 'de', lat: 52.52, lng: 13.405 };
const ERBIL = { id: 'erbil', country: 'iq_krd', lat: 36.19, lng: 44.01 };
const MIN = 60 * 1000;

// Helper: instant for a wall-clock time in a zone (uses Intl to resolve the offset).
function instantIn(tz, y, m, d, h, mi) {
  let guess = Date.UTC(y, m - 1, d, h, mi);
  for (let i = 0; i < 3; i++) {
    const off = P.zoneOffsetMinutes(guess, tz);
    guess = Date.UTC(y, m - 1, d, h, mi) - off * MIN;
  }
  return guess;
}

function entryFor(list, dateKey, key) {
  return list.find(e => e.dateKey === dateKey && e.key === key);
}

test('Berlin winter times are within a few minutes of standard values', () => {
  const day = P.getDayPrayers(BERLIN, 2026, 1, 15);
  const hm = ms => P.formatHM(ms, 'Europe/Berlin');
  const near = (got, want, tol) => {
    const [gh, gm] = got.split(':').map(Number);
    const [wh, wm] = want.split(':').map(Number);
    assert.ok(Math.abs((gh * 60 + gm) - (wh * 60 + wm)) <= tol, `${got} vs ${want}`);
  };
  near(hm(day.times.fajr), '06:07', 3);
  near(hm(day.times.dhuhr), '12:15', 2);
  near(hm(day.times.asr), '14:01', 3);
  near(hm(day.times.maghrib), '16:20', 3);
  near(hm(day.times.isha), '18:17', 3);
  assert.equal(day.fallback.fajr, false);
  assert.equal(day.fallback.isha, false);
});

test('Berlin midsummer: Fajr and Isha use the seventh-of-night fallback and stay distinct', () => {
  const day = P.getDayPrayers(BERLIN, 2026, 6, 21);
  assert.equal(day.fallback.fajr, true);
  assert.equal(day.fallback.isha, true);
  assert.ok(day.times.fajr < day.times.sunrise, 'fajr before sunrise');
  assert.ok(day.times.isha > day.times.maghrib, 'isha after maghrib');
  assert.notEqual(day.times.fajr, day.times.isha, 'fajr and isha must not collapse');
  const fajrLocal = P.formatHM(day.times.fajr, 'Europe/Berlin');
  assert.ok(fajrLocal >= '02:00' && fajrLocal <= '04:30', fajrLocal);
});

test('prayer times do not depend on the device time zone', () => {
  const nowMs = Date.UTC(2026, 2, 10, 9, 0);
  const script = `
    const P = require(${JSON.stringify(path.join(ROOT, 'prayer_schedule.js'))});
    const city = ${JSON.stringify(BERLIN)};
    const out = P.prayerEntries(city, ${nowMs}).map(e => [e.id, e.ms]);
    process.stdout.write(JSON.stringify(out));`;
  const run = tz => {
    const r = spawnSync(process.execPath, ['-e', script], { env: { ...process.env, TZ: tz }, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  assert.equal(run('America/New_York'), run('Asia/Tokyo'));
  assert.equal(run('America/New_York'), run('Europe/Berlin'));
});

test('Berlin DST: offset changes from +1 to +2 on the spring transition', () => {
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 2, 28, 12), 'Europe/Berlin'), 60);
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 2, 30, 12), 'Europe/Berlin'), 120);
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 9, 24, 12), 'Europe/Berlin'), 120);
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 9, 26, 12), 'Europe/Berlin'), 60);
});

test('Berlin DST: Dhuhr stays near 13:00 local in summer and near 12:00 in winter', () => {
  const summer = P.formatHM(P.getDayPrayers(BERLIN, 2026, 7, 10).times.dhuhr, 'Europe/Berlin');
  const winter = P.formatHM(P.getDayPrayers(BERLIN, 2026, 12, 10).times.dhuhr, 'Europe/Berlin');
  assert.ok(summer >= '12:55' && summer <= '13:15', summer);
  assert.ok(winter >= '11:45' && winter <= '12:05', winter);
});

test('Iraq (Erbil) uses fixed UTC+3 with no DST', () => {
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 0, 15, 12), 'Asia/Baghdad'), 180);
  assert.equal(P.zoneOffsetMinutes(Date.UTC(2026, 6, 15, 12), 'Asia/Baghdad'), 180);
});

test('next prayer rolls over from Isha to tomorrow Fajr', () => {
  const nowMs = instantIn('Europe/Berlin', 2026, 1, 15, 23, 30);
  const next = P.nextPrayer(BERLIN, nowMs);
  assert.equal(next.key, 'fajr');
  assert.equal(next.dateKey, '2026-01-16');
});

test('next prayer before Fajr is today Fajr', () => {
  const nowMs = instantIn('Europe/Berlin', 2026, 1, 15, 4, 0);
  const next = P.nextPrayer(BERLIN, nowMs);
  assert.equal(next.key, 'fajr');
  assert.equal(next.dateKey, '2026-01-15');
});

test('collectDue reports a prayer within the grace window as due, older as missed', () => {
  const list = P.prayerEntries(BERLIN, 0);
  const dhuhr = entryFor(P.prayerEntries(BERLIN, instantIn('Europe/Berlin', 2026, 1, 15, 13, 0)), '2026-01-15', 'dhuhr');
  const soon = P.collectDue(BERLIN, dhuhr.ms + 1 * MIN, {});
  assert.ok(soon.due.some(e => e.id === dhuhr.id), 'due within grace');
  const late = P.collectDue(BERLIN, dhuhr.ms + 30 * MIN, {});
  assert.ok(!late.due.some(e => e.id === dhuhr.id), 'not due after grace');
  assert.ok(late.missed.some(e => e.id === dhuhr.id), 'missed after grace');
  assert.ok(list.length > 0);
});

test('fire-once guard: a fired prayer is not reported again', () => {
  const nowMs = entryFor(P.prayerEntries(BERLIN, instantIn('Europe/Berlin', 2026, 1, 15, 12, 0)), '2026-01-15', 'dhuhr').ms + MIN;
  const first = P.collectDue(BERLIN, nowMs, {});
  assert.ok(first.due.length >= 1);
  const fired = {};
  // The app marks both due and missed prayers as handled, so neither is replayed later.
  first.due.concat(first.missed).forEach(e => { fired[e.id] = nowMs; });
  const second = P.collectDue(BERLIN, nowMs + 60 * 1000, fired);
  assert.equal(second.due.length, 0);
  assert.equal(second.missed.length, 0);
});

test('pruneFired keeps two civil days and drops older markers', () => {
  const nowMs = instantIn('Europe/Berlin', 2026, 1, 15, 12, 0);
  const fired = {
    '2026-01-12:fajr': 1,
    '2026-01-13:fajr': 1,
    '2026-01-14:isha': 1,
    '2026-01-15:dhuhr': 1
  };
  const out = P.pruneFired(fired, BERLIN, nowMs);
  assert.ok(!('2026-01-12:fajr' in out));
  assert.ok('2026-01-13:fajr' in out);
  assert.ok('2026-01-15:dhuhr' in out);
});

test('settings: unknown modes fall back to off; storage round-trip works', () => {
  const data = {};
  const storage = {
    getItem: k => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); }
  };
  assert.deepEqual(P.loadSettings(storage).modes, { fajr: 'off', dhuhr: 'off', asr: 'off', maghrib: 'off', isha: 'off' });
  const saved = P.saveSettings(storage, { modes: { fajr: 'adhan', dhuhr: 'bogus', asr: 'notify' } });
  assert.equal(saved.modes.fajr, 'adhan');
  assert.equal(saved.modes.dhuhr, 'off');
  assert.equal(saved.modes.asr, 'notify');
  assert.ok(P.SETTINGS_KEY in data);
  const loaded = P.loadSettings(storage);
  assert.equal(loaded.modes.fajr, 'adhan');
});

test('settings: corrupt JSON in storage does not throw', () => {
  const storage = { getItem: () => '{not json', setItem() {} };
  assert.equal(P.loadSettings(storage).modes.isha, 'off');
  assert.deepEqual(P.loadFired(storage), {});
});

test('formatCountdown renders HH:MM:SS and clamps negatives', () => {
  assert.equal(P.formatCountdown(3725 * 1000), '01:02:05');
  assert.equal(P.formatCountdown(-5000), '00:00:00');
  assert.equal(P.formatCountdown(59 * 1000), '00:00:59');
});
