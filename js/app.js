/* 하회교회 홈페이지 공통 동작 */
(function () {
  'use strict';
  var D = document, root = D.documentElement, S = window.SITE || {};
  var EN = root.lang === 'en';
  var BASE = ((D.currentScript && D.currentScript.src) || '').replace(/js\/app\.js.*$/, '');   /* 영어판은 en 폴더 안에 있어 사이트 뿌리 주소가 따로 필요하다 */
  var $ = function (s, p) { return (p || D).querySelector(s); };
  var $$ = function (s, p) { return Array.prototype.slice.call((p || D).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* 머리: 첫 화면 위에서는 투명, 내려가면 바탕색 */
  var top = $('.top');
  function onScroll() { if (top) top.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var menu = $('[data-menu]');
  function openMenu(on) {
    root.classList.toggle('open', on);
    menu.setAttribute('aria-expanded', on ? 'true' : 'false');
    menu.textContent = on ? (EN ? 'Close' : '닫기') : (EN ? 'Menu' : '메뉴');
  }
  if (menu) {
    menu.addEventListener('click', function () { openMenu(!root.classList.contains('open')); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) { openMenu(false); menu.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 860 && root.classList.contains('open')) openMenu(false); });
  }

  /* 글자 크게 */
  $$('[data-fs]').forEach(function (b) {
    function show() { var on = root.classList.contains('big'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = EN ? (on ? 'Default text' : 'Larger text') : (on ? '글자 원래대로' : '글자 크게'); }
    show();
    b.addEventListener('click', function () { root.classList.toggle('big'); store.set('hh-big', root.classList.contains('big') ? '1' : '0'); show(); window.dispatchEvent(new Event('resize')); });
  });

  /* 예배 시간: 한국 시각으로 다음 예배를 찾는다 */
  var DAY = EN ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['주일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function kst(ms) { return new Date(ms + 9 * 3600e3); }   /* UTC 함수로 읽으면 한국 시각 */
  function clock(t) {
    var p = t.split(':'), h = +p[0], m = +p[1];
    if (EN) return (h % 12 || 12) + ':' + p[1] + (h < 12 ? ' a.m.' : ' p.m.');
    var k = h < 6 ? '새벽' : h < 12 ? '오전' : h < 18 ? '오후' : '저녁';
    return k + ' ' + (h % 12 || 12) + '시' + (m ? ' ' + m + '분' : '');
  }
  function timeFor(w, month) { return w.winter && (S.winterMonths || []).indexOf(month) >= 0 ? w.winter : w.time; }
  function findNext(now) {
    var n = kst(now), y = n.getUTCFullYear(), mo = n.getUTCMonth(), d = n.getUTCDate(), best = null;
    for (var i = 0; i < 8; i++) {
      var day = new Date(Date.UTC(y, mo, d + i));
      (S.worship || []).forEach(function (w, wi) {
        if (w.days.indexOf(day.getUTCDay()) < 0) return;
        var t = timeFor(w, day.getUTCMonth() + 1), p = t.split(':');
        var at = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), +p[0], +p[1]) - 9 * 3600e3;
        if (at > now && (!best || at < best.at)) best = { at: at, i: wi, w: w, t: t, day: day, ahead: i };
      });
      if (best) break;
    }
    return best;
  }
  function when(b) {
    var d = b.day;
    if (EN) return DAY[d.getUTCDay()] + ', ' + MON[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + clock(b.t) + (new Date().getTimezoneOffset() === -540 ? '' : ' (Korea time)');
    return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일 ' + (d.getUTCDay() ? DAY[d.getUTCDay()] : '주일') + ' ' + clock(b.t);
  }
  function left(b, now) {
    var min = Math.max(1, Math.round((b.at - now) / 6e4)), h = Math.floor(min / 60), m = min % 60;
    if (EN) return b.ahead >= 2 ? 'in ' + b.ahead + ' days' : h ? 'in ' + h + (h > 1 ? ' hours ' : ' hour ') + (m ? m + ' min' : '') : 'starts in ' + m + ' min';
    if (b.ahead >= 2) return b.ahead + '일 뒤';
    if (h >= 1) return (b.ahead ? '내일, ' : '오늘, ') + h + '시간 ' + (m ? m + '분 ' : '') + '뒤';
    return m + '분 뒤에 시작합니다';
  }
  function daysText(w) {
    if (w.days.length === 7) return EN ? 'Every day' : '매일';
    return w.days.map(function (x) { return EN ? DAY[x] : (x ? '매주 ' + DAY[x] : '매주 주일'); }).join(', ');
  }
  function paintWorship() {
    var now = Date.now(), b = findNext(now); if (!b) return;
    $$('[data-next]').forEach(function (el) {
      el.innerHTML = '<div class="next__k">' + (EN ? 'Next service' : '다음 예배') + '</div><div class="next__n">' + (EN ? b.w.en : b.w.name) + '</div><div class="next__t">' + when(b) + '</div><div class="next__d">' + left(b, now) + '</div>';
      el.hidden = false;
    });
    $$('[data-worship]').forEach(function (el) {
      el.innerHTML = S.worship.map(function (w, i) {
        var t = clock(w.time);
        if (w.winter) t = EN ? clock(w.time) + '<small>Winter ' + clock(w.winter) + '</small>' : clock(w.time) + '<small>겨울철은 ' + clock(w.winter) + '</small>';
        return '<li class="svc__row' + (i === b.i ? ' is-next' : '') + '"><div class="svc__name">' + (EN ? w.en : w.name) + (i === b.i ? '<span class="svc__tag">' + (EN ? 'Next' : '다음 예배') + '</span>' : '') + '</div><div class="svc__day">' + daysText(w) + '</div><div class="svc__time">' + t + '</div></li>';
      }).join('');
    });
  }
  if (S.worship) { paintWorship(); setInterval(paintWorship, 30000); }

  /* 전화: 적어 둔 때만 보인다 */
  $$('[data-phone]').forEach(function (el) {
    if (!S.phone) { el.hidden = true; return; }
    el.hidden = false; var a = $('a', el); if (a) { a.href = 'tel:' + S.phone.replace(/[^0-9+]/g, ''); a.textContent = S.phone; }
  });

  /* 소식 */
  $$('[data-news]').forEach(function (el) {
    var n = (S.news || []).map(function (x) { var t = EN ? x.en : x; return t && { date: t.date, title: t.title, text: t.text, alt: t.alt, img: BASE + x.img }; }).filter(Boolean); if (!n.length) { var s = el.closest('section'); if (s) s.hidden = true; return; }
    el.innerHTML = '';
    n.forEach(function (x) {
      var a = D.createElement('article'); a.className = 'news__i';
      var im = D.createElement('img'); im.src = x.img; im.alt = x.alt || ''; im.loading = 'lazy'; im.width = 1600; im.height = 1000;
      var t = D.createElement('div'); [['p', 'news__d', x.date], ['h3', '', x.title], ['p', '', x.text]].forEach(function (r) { var e = D.createElement(r[0]); if (r[1]) e.className = r[1]; e.textContent = r[2]; t.appendChild(e); });
      a.appendChild(im); a.appendChild(t); el.appendChild(a);
    });
  });

  /* 첫 화면 영상: 화면 모양에 맞는 파일만 내려받는다 */
  var hv = $('[data-hero]');
  if (hv) {
    var pb = $('[data-hero-pause]');
    var label = function () { if (pb) pb.textContent = hv.paused ? (EN ? 'Play video' : '영상 재생') : (EN ? 'Pause video' : '영상 멈춤'); };
    var tall = window.innerHeight > window.innerWidth, save = navigator.connection && navigator.connection.saveData;
    if (tall) hv.poster = hv.getAttribute('data-poster-m');
    if (!calm && !save) { hv.src = hv.getAttribute(tall ? 'data-m' : 'data-w'); var p = hv.play(); if (p && p.catch) p.catch(label); }
    ['play', 'pause'].forEach(function (e) { hv.addEventListener(e, label); });
    if (pb) pb.addEventListener('click', function () { if (!hv.src) hv.src = hv.getAttribute(tall ? 'data-m' : 'data-w'); if (hv.paused) hv.play(); else hv.pause(); });
    label();
    if ('IntersectionObserver' in window) { var held = false; new IntersectionObserver(function (es) { es.forEach(function (e) { if (!hv.src) return; if (!e.isIntersecting && !hv.paused) { held = true; hv.pause(); } else if (e.isIntersecting && held) { held = false; hv.play().catch(function () {}); } }); }).observe(hv); }
  }

  /* 하회교회 이야기 영상: 웹에서는 8초 조각(HLS)으로 이어 틀고, 폴더에서 바로 열면 mp4로 튼다 */
  function loadJs(u, ok, no) { var s = D.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; D.head.appendChild(s); }
  $$('[data-film]').forEach(function (box) {
    var btn = $('.player__btn', box), v = null, want = null, local = location.protocol === 'file:';
    var ua = navigator.userAgent, apple = /iP(hone|ad|od)/.test(ua) || (/Safari\//.test(ua) && !/Chrom|CriOS|Edg|Android|FxiOS/.test(ua));
    function make() {
      if (v) return v;
      v = D.createElement('video'); v.controls = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-label', EN ? 'The Hahoe Church film' : '하회교회 이야기 영상');
      var tr = [['ko', '해설 자막'], ['en', 'English']]; if (EN) tr.reverse();
      if (!local) tr.forEach(function (x, i) { var t = D.createElement('track'); t.kind = 'subtitles'; t.srclang = x[0]; t.label = x[1]; t.src = BASE + 'video/' + x[0] + '.vtt'; t.default = !i; v.appendChild(t); });
      box.appendChild(v); box.classList.add('on');
      var list = BASE + box.getAttribute('data-hls');
      if (local) v.src = BASE + box.getAttribute('data-film');
      else if (apple) v.src = list;
      else loadJs(BASE + 'vendor/hls.light.min.js', function () {
        if (!window.Hls || !window.Hls.isSupported()) { v.src = list; return; }
        var h = new window.Hls({ maxBufferLength: 40, backBufferLength: 60, startPosition: want == null ? -1 : want });
        h.on(window.Hls.Events.ERROR, function (e, d) { if (!d.fatal) return; if (d.type === 'networkError') setTimeout(function () { h.startLoad(); }, 1500); else if (d.type === 'mediaError') h.recoverMediaError(); else h.destroy(); });
        h.loadSource(list); h.attachMedia(v);
      }, function () { v.src = list; });
      return v;
    }
    function go(t) {
      if (t != null) want = t; make();
      var f = function () { if (want != null) { v.currentTime = want; want = null; } var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      if (v.readyState >= 1) f(); else { v.addEventListener('loadedmetadata', f, { once: true }); var q = v.play(); if (q && q.catch) q.catch(function () {}); }
      v.focus({ preventScroll: true });
    }
    if (btn) btn.addEventListener('click', function () { go(null); });
    window.filmGo = function (t) { go(t); box.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); };
    var h = /^#t=(\d+)$/.exec(location.hash); if (h) { box.scrollIntoView({ block: 'center' }); want = +h[1]; make(); v.addEventListener('loadedmetadata', function () { if (want != null) { v.currentTime = want; want = null; } }, { once: true }); }
  });
  $$('[data-t]').forEach(function (b) { b.addEventListener('click', function (e) { if (window.filmGo) { e.preventDefault(); window.filmGo(+b.getAttribute('data-t')); } }); });

  /* 초가와 기와 견주기 */
  $$('.cmp').forEach(function (c) {
    var r = $('input', c); var set = function (v) { c.style.setProperty('--x', v + '%'); };
    r.addEventListener('input', function () { set(r.value); }); set(r.value);
    var drag = false, move = function (e) { var b = c.getBoundingClientRect(); var v = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100)); r.value = v; set(v); };
    c.addEventListener('pointerdown', function (e) { drag = true; move(e); }); window.addEventListener('pointermove', function (e) { if (drag) move(e); }, { passive: true }); ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function () { drag = false; }); });
  });

  /* 사진 크게 보기 */
  var zs = $$('[data-zoom]');
  if (zs.length && 'HTMLDialogElement' in window) {
    var box = D.createElement('dialog'); box.className = 'box'; box.setAttribute('aria-label', EN ? 'Larger photo' : '사진 크게 보기'); box.innerHTML = '<img alt=""><p></p><button class="box__x" type="button">' + (EN ? 'Close' : '닫기') + '</button>'; D.body.appendChild(box);
    zs.forEach(function (z) { z.addEventListener('click', function () { var i = $('img', z), f = z.closest('figure'), c = f && $('figcaption', f); var t = $('img', box); t.src = z.getAttribute('data-zoom'); t.alt = i.alt; var q = $('p', box); q.textContent = ''; if (c) { var b = $('b', c), tt = b ? b.textContent.trim() : ''; if (tt) { var bb = D.createElement('b'); bb.textContent = tt; q.appendChild(bb); } var k = c.cloneNode(true); [].forEach.call(k.querySelectorAll('b, .ck'), function (n) { n.remove(); }); q.appendChild(D.createTextNode(k.textContent.replace(/\s+/g, ' ').trim())); } box.showModal(); }); });
    box.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') box.close(); });
  }

  /* 주소 복사 */
  $$('[data-copy]').forEach(function (b) {
    var o = b.textContent;
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-copy'), ok = function () { b.textContent = EN ? 'Copied' : '주소를 복사했습니다'; setTimeout(function () { b.textContent = o; }, 2200); };
      var old = function () { var a = D.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; D.body.appendChild(a); a.select(); try { D.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, old); else old();
    });
  });

  /* 종소리: 실제 녹음 파일이 있을 때만 */
  $$('[data-bell]').forEach(function (b) {
    if (!S.bell) { b.hidden = true; return; }
    var a = new Audio(BASE + S.bell); b.hidden = false;
    b.addEventListener('click', function () { if (a.paused) { a.currentTime = 0; a.play(); } else a.pause(); });
    var idle = b.textContent; a.addEventListener('play', function () { b.textContent = EN ? 'Stop the bell' : '종소리 멈추기'; }); ['pause', 'ended'].forEach(function (e) { a.addEventListener(e, function () { b.textContent = idle; }); });
  });

  /* 글이 화면에 들어올 때 */
  var rs = $$('.rise');
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rs.forEach(function (r) { io.observe(r); });
  } else rs.forEach(function (r) { r.classList.add('in'); });

  /* 언어: 한국어를 쓰지 않는 방문객에게 영어판이 있다고 알린다 */
  var lk = $('.lang');
  if (lk) lk.addEventListener('click', function () { store.set('hh-lang', EN ? 'ko' : 'en'); });
  if (lk && !EN && !store.get('hh-lang') && !/^ko/i.test(navigator.language || 'ko')) {
    var tip = D.createElement('div'); tip.className = 'tip'; tip.lang = 'en'; tip.innerHTML = '<a>Read this site in English</a><button type="button" aria-label="Close">&times;</button>';
    $('a', tip).href = lk.href; $('a', tip).addEventListener('click', function () { store.set('hh-lang', 'en'); });
    $('button', tip).addEventListener('click', function () { store.set('hh-lang', 'ko'); tip.remove(); }); D.body.appendChild(tip);
  }

  /* 점검용 표시: 주소 끝에 ?check를 붙여 열면 교회 확인이 필요한 곳이 노랗게 보인다. 보통 방문객에게는 보이지 않는다 */
  if (/[?&]check\b/.test(location.search)) store.set('hh-draft', '1');
  /* 시안인 동안 바닥글에 한 줄로 알린다. data/site.js의 draft를 false로 바꾸면 사라진다 */
  if (S.draft && $('.foot__in')) { var dn = D.createElement('p'); dn.className = 'foot__draft'; dn.textContent = /^en/.test(root.lang) ? 'This site is a draft awaiting the church\u2019s review. Service times and visitor details may change.' : '교회 확인을 앞둔 시안입니다. 예배 시간과 관람 안내는 바뀔 수 있습니다.'; $('.foot__in').insertBefore(dn, $('.foot__note')); }
  if (S.draft && store.get('hh-draft') !== null) {
    if (store.get('hh-draft') === '1') root.classList.add('draft');
    var bar = D.createElement('div'); bar.className = 'draftbar'; bar.innerHTML = '<button type="button" title="노란 표시는 교회 확인이 필요한 곳입니다"></button>';
    var say = function () { var on = root.classList.contains('draft'); $('button', bar).textContent = on ? '시안: 노란 표시 끄기' : '시안: 확인할 곳 보기'; };
    say(); $('button', bar).addEventListener('click', function () { root.classList.toggle('draft'); store.set('hh-draft', root.classList.contains('draft') ? '1' : '0'); say(); window.dispatchEvent(new Event('resize')); }); D.body.appendChild(bar);
  }
})();
