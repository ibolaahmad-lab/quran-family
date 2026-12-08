/* Prayer schedule engine: pure logic, no DOM access.
 * Prayer times are absolute instants (UTC ms). They are shown in the city's own
 * IANA time zone, so the device's time zone never changes the result.
 * Methods: Fajr/Isha by solar angle (Fajr 18°/17.7°, Isha 17°/14° by region),
 * Asr = Shafi (shadow factor 1). When an angle is not reached (high latitude in
 * summer), Fajr/Isha fall back to the "seventh of the night" rule.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.QFPrayer = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const DEG = Math.PI / 180;
  const PRAYER_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const MODES = ['adhan', 'notify', 'off'];
  const DEFAULT_MODE = 'off';
  const SETTINGS_KEY = 'qf_adhan_settings_v1';
  const FIRED_KEY = 'qf_adhan_fired_v1';
  // A prayer is only announced if the app notices it within this window after its time.
  const GRACE_MS = 5 * 60 * 1000;
  const DAY_MS = 24 * 60 * 60 * 1000;

  const ZONE_BY_COUNTRY = { de: 'Europe/Berlin', iq_krd: 'Asia/Baghdad', ir_krd: 'Asia/Tehran' };
  const ANGLES_BY_COUNTRY = {
    de: { fajr: 18, isha: 17 },
    iq_krd: { fajr: 18, isha: 17 },
    ir_krd: { fajr: 17.7, isha: 14 }
  };

  function zoneFor(city) {
    return ZONE_BY_COUNTRY[city.country] || 'UTC';
  }

  const formatterCache = {};
  function partsFormatter(tz) {
    if (!formatterCache[tz]) {
      formatterCache[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    }
    return formatterCache[tz];
  }

  // Civil date/time of an instant inside the given IANA zone.
  function zonedParts(ms, tz) {
    const p = {};
    partsFormatter(tz).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, h: (+p.hour) % 24, mi: +p.minute, s: +p.second };
  }

  function pad2(n) { return String(n).padStart(2, '0'); }

  function dateKeyOf(parts) {
    return parts.y + '-' + pad2(parts.m) + '-' + pad2(parts.d);
  }

  // Offset of the zone from UTC at the given instant, in minutes (e.g. 60 for CET).
  function zoneOffsetMinutes(ms, tz) {
    const z = zonedParts(ms, tz);
    const asUtc = Date.UTC(z.y, z.m - 1, z.d, z.h, z.mi, z.s);
    return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
  }

  function formatHM(ms, tz) {
    const z = zonedParts(ms, tz);
    return pad2(z.h) + ':' + pad2(z.mi);
  }

  function addCivilDays(y, m, d, n) {
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  // Solar calculation for one civil date of the city. Works in UTC hours.
  function getDayPrayers(city, y, m, d) {
    const dayStart = Date.UTC(y, m - 1, d);
    const doy = Math.floor((dayStart - Date.UTC(y, 0, 1)) / DAY_MS) + 1;
    const B = 2 * Math.PI * (doy - 81) / 365;
    const eqMin = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    const decl = 23.45 * DEG * Math.sin(2 * Math.PI * (doy - 81) / 365);
    const latR = city.lat * DEG;
    const noonH = 12 - city.lng / 15 - eqMin / 60;

    // Hours from solar noon at which the sun reaches altitude alt (radians); null if never.
    function hourAngle(alt) {
      const c = (Math.sin(alt) - Math.sin(latR) * Math.sin(decl)) / (Math.cos(latR) * Math.cos(decl));
      if (c > 1 || c < -1) return null;
      return Math.acos(c) / DEG / 15;
    }

    const angles = ANGLES_BY_COUNTRY[city.country] || ANGLES_BY_COUNTRY.de;
    const sunriseH = hourAngle(-0.8333 * DEG);
    const fajrH = hourAngle(-angles.fajr * DEG);
    const ishaH = hourAngle(-angles.isha * DEG);
    const asrH = hourAngle(Math.atan(1 / (1 + Math.tan(Math.abs(latR - decl)))));

    const nightH = 24 - 2 * sunriseH;
    const fajrFallback = fajrH === null;
    const ishaFallback = ishaH === null;
    const fajr = fajrFallback ? noonH - sunriseH - nightH / 7 : noonH - fajrH;
    const isha = ishaFallback ? noonH + sunriseH + nightH / 7 : noonH + ishaH;
    const asr = asrH === null ? noonH + sunriseH : noonH + asrH;

    function toMs(h) { return dayStart + Math.round(h * 3600000); }

    return {
      dateKey: pad2(y) + '-' + pad2(m) + '-' + pad2(d),
      times: {
        fajr: toMs(fajr),
        sunrise: toMs(noonH - sunriseH),
        dhuhr: toMs(noonH),
        asr: toMs(asr),
        maghrib: toMs(noonH + sunriseH),
        isha: toMs(isha)
      },
      fallback: { fajr: fajrFallback, isha: ishaFallback }
    };
  }

  // Prayers of the city's civil day that contains nowMs.
  function todayPrayers(city, nowMs) {
    const z = zonedParts(nowMs, zoneFor(city));
    return getDayPrayers(city, z.y, z.m, z.d);
  }

  // Prayer entries for yesterday, today and tomorrow, sorted by time.
  function prayerEntries(city, nowMs) {
    const z = zonedParts(nowMs, zoneFor(city));
    const out = [];
    for (let n = -1; n <= 1; n++) {
      const c = addCivilDays(z.y, z.m, z.d, n);
      const day = getDayPrayers(city, c.y, c.m, c.d);
      PRAYER_KEYS.forEach(function (key) {
        out.push({
          id: day.dateKey + ':' + key,
          key: key,
          dateKey: day.dateKey,
          ms: day.times[key],
          fallback: !!day.fallback[key]
        });
      });
    }
    out.sort(function (a, b) { return a.ms - b.ms; });
    return out;
  }

  function nextPrayer(city, nowMs) {
    return prayerEntries(city, nowMs).find(function (e) { return e.ms > nowMs; }) || null;
  }

  // Splits prayers that are not yet marked as fired into due (noticed within the grace window)
  // and missed (older than the window). Missed ones must be marked fired without playing.
  function collectDue(city, nowMs, fired, graceMs) {
    const grace = graceMs === undefined ? GRACE_MS : graceMs;
    const due = [];
    const missed = [];
    prayerEntries(city, nowMs).forEach(function (e) {
      if (e.ms > nowMs || (fired && fired[e.id])) return;
      if (nowMs - e.ms <= grace) due.push(e);
      else missed.push(e);
    });
    return { due: due, missed: missed };
  }

  // Drops fired markers older than two civil days.
  function pruneFired(fired, city, nowMs) {
    const z = zonedParts(nowMs, zoneFor(city));
    const cutoff = dateKeyOf(addCivilDays(z.y, z.m, z.d, -2));
    const out = {};
    Object.keys(fired || {}).forEach(function (id) {
      if (id.slice(0, 10) >= cutoff) out[id] = fired[id];
    });
    return out;
  }

  function formatCountdown(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return pad2(h) + ':' + pad2(m) + ':' + pad2(s);
  }

  function normalizeSettings(raw) {
    const modes = {};
    PRAYER_KEYS.forEach(function (key) {
      const v = raw && raw.modes ? raw.modes[key] : undefined;
      modes[key] = MODES.indexOf(v) !== -1 ? v : DEFAULT_MODE;
    });
    return { v: 1, modes: modes };
  }

  function readJson(storage, key) {
    try { return JSON.parse(storage.getItem(key)); } catch (e) { return null; }
  }

  function loadSettings(storage) {
    return normalizeSettings(storage ? readJson(storage, SETTINGS_KEY) : null);
  }

  function saveSettings(storage, settings) {
    const s = normalizeSettings(settings);
    storage.setItem(SETTINGS_KEY, JSON.stringify(s));
    return s;
  }

  function loadFired(storage) {
    const f = storage ? readJson(storage, FIRED_KEY) : null;
    return f && typeof f === 'object' && !Array.isArray(f) ? f : {};
  }

  function saveFired(storage, fired) {
    storage.setItem(FIRED_KEY, JSON.stringify(fired || {}));
  }

  return {
    PRAYER_KEYS: PRAYER_KEYS,
    MODES: MODES,
    DEFAULT_MODE: DEFAULT_MODE,
    SETTINGS_KEY: SETTINGS_KEY,
    FIRED_KEY: FIRED_KEY,
    GRACE_MS: GRACE_MS,
    zoneFor: zoneFor,
    zonedParts: zonedParts,
    zoneOffsetMinutes: zoneOffsetMinutes,
    formatHM: formatHM,
    getDayPrayers: getDayPrayers,
    todayPrayers: todayPrayers,
    prayerEntries: prayerEntries,
    nextPrayer: nextPrayer,
    collectDue: collectDue,
    pruneFired: pruneFired,
    formatCountdown: formatCountdown,
    normalizeSettings: normalizeSettings,
    loadSettings: loadSettings,
    saveSettings: saveSettings,
    loadFired: loadFired,
    saveFired: saveFired
  };
});
