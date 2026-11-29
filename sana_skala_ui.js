// Sana wa Shikaya — full-screen reader with synced audio.
// Web port of SanaAudioCardPlayer.kt + SanaPart01..08.kt (Quran Family V3).
(function () {
  'use strict';
  var PARTS = window.SANA_SKALA_PARTS || [];
  var KU = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  var modal = null, audio = null, currentPart = null, activeIndex = -1, rafId = 0, seeking = false, pendingSeek = 0;

  function el(id) { return document.getElementById(id); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + pad(t % 60); }
  function kuNum(n) { return String(n).split('').map(function (d) { return KU[+d] || d; }).join(''); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function injectStyles() {
    if (el('sanaSkalaStyles')) return;
    var st = document.createElement('style');
    st.id = 'sanaSkalaStyles';
    st.textContent = [
      '#sanaSkalaModal .sana-card{background:linear-gradient(150deg,rgba(20,33,48,.96),rgba(10,18,28,.96));border:1px solid rgba(148,163,184,.18);border-radius:14px;padding:12px 14px;cursor:pointer;transition:border-color .2s,background .2s,box-shadow .2s;}',
      '#sanaSkalaModal .sana-card.active{border-color:rgba(16,185,129,.85);background:linear-gradient(150deg,rgba(13,52,44,.96),rgba(7,24,21,.96));box-shadow:inset 0 0 0 1px rgba(16,185,129,.25);}',
      '#sanaSkalaModal .sana-card .sana-label{font-size:.72rem;color:#94a3b8;margin-bottom:6px;font-weight:800;}',
      '#sanaSkalaModal .sana-card.active .sana-label{color:#34d399;}',
      '#sanaSkalaModal .sana-card .sana-text{color:#e2e8f0;font-size:1.02rem;line-height:2.05;white-space:pre-wrap;text-align:right;}',
      '#sanaSkalaModal .sana-chip{flex:0 0 auto;border:1px solid rgba(148,163,184,.25);background:rgba(15,23,42,.9);color:#cbd5e1;border-radius:999px;padding:7px 12px;font-size:.78rem;font-weight:800;cursor:pointer;font-family:inherit;}',
      '#sanaSkalaModal .sana-chip.active{background:linear-gradient(135deg,#10b981,#0e7490);color:#06251f;border-color:transparent;}',
      '#sanaSkalaModal .sana-time{font-size:.72rem;color:#94a3b8;font-variant-numeric:tabular-nums;min-width:38px;text-align:center;}',
      '#sanaSkalaModal .sana-icon-btn{width:38px;height:38px;border-radius:12px;border:1px solid rgba(148,163,184,.25);background:rgba(15,23,42,.9);color:#e2e8f0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}',
      '#sanaSkalaModal .sana-icon-btn.main{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#10b981,#0e7490);color:#04140f;font-size:1.05rem;border:none;}',
      '#sanaCards::-webkit-scrollbar{width:6px;}',
      '#sanaCards::-webkit-scrollbar-thumb{background:rgba(16,185,129,.45);border-radius:6px;}',
      '#sanaSeek{accent-color:#10b981;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function build() {
    if (modal) return;
    injectStyles();
    var wrap = document.createElement('div');
    wrap.id = 'sanaSkalaModal';
    wrap.setAttribute('dir', 'rtl');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:13000;display:none;background:rgba(2,6,12,.78);backdrop-filter:blur(6px);';
    wrap.innerHTML = [
      '<div id="sanaSkalaBackdrop" style="position:absolute;inset:0;"></div>',
      '<div style="position:absolute;inset:0;margin:auto;max-width:880px;width:calc(100% - 12px);height:calc(100% - 16px);display:flex;flex-direction:column;background:linear-gradient(165deg,#0b1622,#050a10);border:1px solid rgba(16,185,129,.35);border-radius:20px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.65);">',
      '  <div style="padding:12px 14px;display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(255,255,255,.08);">',
      '    <div class="neo3d-orb-icon" style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#10b981,#0e7490);font-size:1.05rem;color:#eafff8;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-microphone-lines"></i></div>',
      '    <div style="flex:1;min-width:0;">',
      '      <div style="font-weight:900;color:#fff;font-size:1.02rem;">سەنا و سکاڵا</div>',
      '      <div style="font-size:.72rem;color:#94a3b8;">کتێبی سەنا و سکاڵا · ٨ بەش · دەنگ: مودریک ڕۆستەمی</div>',
      '    </div>',
      '    <button id="sanaCloseBtn" class="neo3d-close-btn" title="داخستن"><i class="fa-solid fa-xmark"></i></button>',
      '  </div>',
      '  <div id="sanaPartChips" style="display:flex;gap:8px;overflow-x:auto;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.06);"></div>',
      '  <div id="sanaCards" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;"></div>',
      '  <div style="padding:10px 14px max(14px, env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.08);background:rgba(5,12,20,.92);">',
      '    <div id="sanaNowLabel" style="font-size:.72rem;color:#34d399;margin-bottom:8px;min-height:16px;"></div>',
      '    <div style="display:flex;align-items:center;gap:8px;direction:ltr;">',
      '      <span id="sanaCurTime" class="sana-time">0:00</span>',
      '      <input id="sanaSeek" type="range" min="0" max="100" value="0" step="0.5" style="flex:1;direction:ltr;" />',
      '      <span id="sanaDurTime" class="sana-time">0:00</span>',
      '    </div>',
      '    <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:8px;">',
      '      <button id="sanaBackBtn" class="sana-icon-btn" title="١٠ چرکە دواوە"><i class="fa-solid fa-rotate-left"></i></button>',
      '      <button id="sanaPlayBtn" class="sana-icon-btn main" title="لێدان/وەستان"><i class="fa-solid fa-play"></i></button>',
      '      <button id="sanaFwdBtn" class="sana-icon-btn" title="١٠ چرکە پێشەوە"><i class="fa-solid fa-rotate-right"></i></button>',
      '    </div>',
      '    <div id="sanaStatus" style="font-size:.7rem;color:#fca5a5;margin-top:6px;min-height:14px;"></div>',
      '  </div>',
      '</div>'
    ].join('');
    document.body.appendChild(wrap);
    modal = wrap;

    audio = new Audio();
    audio.preload = 'metadata';

    el('sanaCloseBtn').addEventListener('click', close);
    el('sanaSkalaBackdrop').addEventListener('click', close);
    el('sanaPlayBtn').addEventListener('click', toggle);
    el('sanaBackBtn').addEventListener('click', function () { seekBy(-10); });
    el('sanaFwdBtn').addEventListener('click', function () { seekBy(10); });
    el('sanaSeek').addEventListener('input', function () {
      seeking = true;
      el('sanaCurTime').textContent = fmt(+this.value);
    });
    el('sanaSeek').addEventListener('change', function () {
      seeking = false;
      if (audio && isFinite(audio.duration)) {
        var pc = currentPart || {};
        audio.currentTime = Math.min(Math.max(+this.value, pc.introEnd || 0), (pc.speechEnd || audio.duration) - 0.2);
      }
    });
    audio.addEventListener('loadedmetadata', function () {
      el('sanaDurTime').textContent = fmt(audio.duration);
      var p0 = currentPart || {};
      var lo0 = p0.introEnd || 0, hi0 = Math.min(p0.speechEnd || audio.duration, audio.duration);
      el('sanaSeek').min = lo0;
      el('sanaSeek').max = hi0;
      if (isFinite(audio.duration)) {
        audio.currentTime = Math.min(Math.max(pendingSeek > 0 ? pendingSeek : lo0, lo0), Math.max(lo0, hi0 - 0.5));
        pendingSeek = 0;
      }
      if (!audio.paused) startLoop();
    });
    audio.addEventListener('play', function () {
      el('sanaPlayBtn').innerHTML = '<i class="fa-solid fa-pause"></i>';
      startLoop();
    });
    audio.addEventListener('pause', function () {
      el('sanaPlayBtn').innerHTML = '<i class="fa-solid fa-play"></i>';
      savePos();
    });
    audio.addEventListener('ended', function () {
      el('sanaPlayBtn').innerHTML = '<i class="fa-solid fa-play"></i>';
      savePos();
    });
    audio.addEventListener('timeupdate', function () {
      if (!audio.paused) { paint(audio.currentTime); syncFromTime(audio.currentTime); }
    });
    audio.addEventListener('error', function () {
      el('sanaStatus').textContent = 'دەنگی ئەم بەشە نەتوانرا باربکرێت. پەیوەندی هێڵەکە بسەلمێنە.';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.style.display !== 'none') close();
    });
  }

  function startLoop() {
    if (rafId) return;
    var step = function () {
      if (!audio || audio.paused) { rafId = 0; return; }
      paint(audio.currentTime);
      syncFromTime(audio.currentTime);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  function paint(t) {
    el('sanaCurTime').textContent = fmt(t);
    if (!seeking) {
      var s = el('sanaSeek');
      var p = currentPart || {};
      var lo = p.introEnd || 0, hi = Math.min(p.speechEnd || audio.duration || 0, audio.duration || 0);
      s.min = lo;
      if (hi > lo) s.max = hi;
      s.value = Math.min(Math.max(t, lo), hi || t);
    }
  }

  function syncFromTime(t) {
    if (!currentPart) return;
    var ms = t * 1000, idx = 0;
    for (var i = 0; i < currentPart.cards.length; i++) if (ms >= currentPart.cards[i].start) idx = i;
    setActive(idx, true);
  }

  function setActive(i, scroll) {
    if (i === activeIndex) return;
    var cards = el('sanaCards') ? el('sanaCards').children : [];
    if (cards[activeIndex]) cards[activeIndex].classList.remove('active');
    activeIndex = i;
    var cur = cards[i];
    if (cur) {
      cur.classList.add('active');
      if (scroll) { try { cur.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { cur.scrollIntoView(); } }
    }
    var now = el('sanaNowLabel');
    if (now && currentPart && currentPart.cards[i]) now.textContent = currentPart.cards[i].label + ' · ' + currentPart.title;
  }

  function renderChips() {
    var box = el('sanaPartChips');
    box.innerHTML = PARTS.map(function (p) {
      return '<button class="sana-chip" data-part="' + p.id + '" title="' + esc(p.title) + '">بەشی ' + kuNum(p.id) + '</button>';
    }).join('');
    Array.prototype.forEach.call(box.children, function (btn) {
      btn.addEventListener('click', function () { loadPart(+btn.dataset.part, true); });
    });
  }

  function renderCards() {
    var box = el('sanaCards');
    box.innerHTML = currentPart.cards.map(function (c, i) {
      return '<div class="sana-card" data-i="' + i + '" data-start="' + c.start + '">' +
        '<div class="sana-label">' + esc(c.label) + '</div>' +
        '<div class="sana-text">' + esc(c.text) + '</div></div>';
    }).join('');
    Array.prototype.forEach.call(box.children, function (card) {
      card.addEventListener('click', function () {
        var sec = (+card.dataset.start) / 1000;
        if (audio) {
          if (isFinite(audio.duration)) audio.currentTime = Math.min(sec + 0.05, audio.duration - 0.2);
          else pendingSeek = sec;
        }
        activeIndex = -1;
        setActive(+card.dataset.i, false);
        if (audio && audio.paused) toggle();
      });
    });
  }

  function savePos() {
    if (!currentPart || !audio) return;
    try { localStorage.setItem('quran_sana_pos_' + currentPart.id, String(audio.currentTime || 0)); } catch (e) {}
    try { localStorage.setItem('quran_sana_part', String(currentPart.id)); } catch (e) {}
  }

  function loadPart(partId, autoplay) {
    if (!PARTS.length) return;
    var wasPlaying = autoplay || (audio && !audio.paused);
    if (audio) { savePos(); audio.pause(); }
    currentPart = PARTS.find(function (p) { return p.id === partId; }) || PARTS[0];
    activeIndex = -1;
    Array.prototype.forEach.call(el('sanaPartChips').children, function (b) {
      var on = +b.dataset.part === currentPart.id;
      b.classList.toggle('active', on);
      if (on) { try { b.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
    });
    el('sanaNowLabel').textContent = currentPart.title;
    el('sanaStatus').textContent = '';
    renderCards();
    pendingSeek = currentPart.introEnd || 0;
    var saved = 0;
    try { saved = +localStorage.getItem('quran_sana_pos_' + currentPart.id) || 0; } catch (e) {}
    if (saved > (currentPart.introEnd || 0) + 5) pendingSeek = saved;
    paint(0);
    el('sanaDurTime').textContent = '0:00';
    el('sanaSeek').value = 0;
    if (audio) {
      audio.src = currentPart.audio;
      audio.load();
      if (wasPlaying) audio.play().catch(function () {});
    }
  }

  function toggle() {
    if (!audio || !currentPart) return;
    if (audio.paused) {
      el('sanaStatus').textContent = '';
      if (isFinite(audio.duration) && audio.currentTime < (currentPart.introEnd || 0) - 0.5) audio.currentTime = currentPart.introEnd || 0;
      audio.play().catch(function (err) {
        el('sanaStatus').textContent = 'لێدان سەرکەوتوو نەبوو: ' + (err && err.message ? err.message : 'هەڵە');
      });
    } else {
      audio.pause();
    }
  }

  function seekBy(d) {
    if (!audio) return;
    if (!isFinite(audio.duration)) return;
    var pc2 = currentPart || {};
    audio.currentTime = Math.max(pc2.introEnd || 0, Math.min((pc2.speechEnd || audio.duration) - 0.2, audio.currentTime + d));
  }

  function open(partId) {
    build();
    if (!el('sanaPartChips').children.length) renderChips();
    var saved = 1;
    try { saved = +localStorage.getItem('quran_sana_part') || 1; } catch (e) {}
    var id = partId || saved;
    if (!PARTS.some(function (p) { return p.id === id; })) id = PARTS[0] ? PARTS[0].id : 1;
    modal.style.display = 'block';
    document.documentElement.style.overflow = 'hidden';
    loadPart(id, false);
  }

  function close() {
    if (!modal) return;
    savePos();
    if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); }
    modal.style.display = 'none';
    document.documentElement.style.overflow = '';
  }

  window.openSanaSkalaModal = open;
  window.closeSanaSkalaModal = close;
  window.sanaSkalaSeekBy = seekBy;
  window.SanaSkala = { open: open, close: close, parts: PARTS, get audio() { return audio; } };
})();