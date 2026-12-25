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
    window.addEventListener('resize', function () { if (window.innerWidth > 1100 && root.classList.contains('open')) openMenu(false); });
  }

  /* 글자 크게 */
  $$('[data-fs]').forEach(function (b) {
    function show() { var on = root.classList.contains('big'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); $('.fs__w', b).textContent = EN ? (on ? 'Default text' : 'Larger text') : (on ? '글자 원래대로' : '글자 크게'); $('.fs__n', b).textContent = EN ? (on ? 'A\u2212' : 'A+') : (on ? '원래대로' : '큰 글자'); }
    show();
    b.addEventListener('click', function () { root.classList.toggle('big'); store.set('hh-big', root.classList.contains('big') ? '1' : '0'); show(); window.dispatchEvent(new Event('resize')); });
  });

  /* 예배 시간: 한국 시각으로 다음 예배를 찾는다 */
  var DAY = EN ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['주일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function kst(ms) { return new Date(ms + 9 * 3600e3); }   /* UTC 함수로 읽으면 한국 시각 */
  function clock(t) {
    var p = t.split(':'), h = +p[0], m = +p[1];
    if (EN) return (h % 12 || 12) + ':' + p[1] + (h < 12 ? '\u00a0a.m.' : '\u00a0p.m.');
    var k = h < 6 ? '새벽' : h < 12 ? '오전' : h < 18 ? '오후' : '저녁';
    return k + ' ' + (h % 12 || 12) + '시' + (m ? ' ' + m + '분' : '');
  }
  function timeFor(w, month) { return w.winter && (S.winterMonths || []).indexOf(month) >= 0 ? w.winter : w.time; }
  function findNext(now, only) {   /* only: 이 순서의 예배만 찾는다 */
    var n = kst(now), y = n.getUTCFullYear(), mo = n.getUTCMonth(), d = n.getUTCDate(), best = null;
    for (var i = 0; i < 8; i++) {
      var day = new Date(Date.UTC(y, mo, d + i));
      (S.worship || []).forEach(function (w, wi) {
        if ((only != null && wi !== only) || w.days.indexOf(day.getUTCDay()) < 0) return;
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
    return (d.getUTCMonth() + 1) + '월\u00a0' + d.getUTCDate() + '일 ' + (d.getUTCDay() ? DAY[d.getUTCDay()] : '주일') + ' ' + clock(b.t);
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
  /* 날짜가 정해진 특별 예배 가운데 아직 끝나지 않은 것, 가까운 순서 */
  function specials(now, days) {
    return (S.special || []).map(function (x) { var d = x.date.split('-'), p = x.time.split(':'); return { w: x, t: x.time, day: new Date(Date.UTC(+d[0], d[1] - 1, +d[2])), at: Date.UTC(+d[0], d[1] - 1, +d[2], +p[0], +p[1]) - 9 * 3600e3 }; }).filter(function (x) { return x.at > now - 3600e3 && x.at < now + days * 864e5; }).sort(function (a, b) { return a.at - b.at; });
  }
  function dateText(d) { return EN ? DAY[d.getUTCDay()] + ', ' + MON[d.getUTCMonth()] + ' ' + d.getUTCDate() : (d.getUTCMonth() + 1) + '월\u00a0' + d.getUTCDate() + '일 ' + DAY[d.getUTCDay()]; }
  function paintWorship() {
    var now = Date.now(), b = findNext(now); if (!b) return;
    /* 방문객이 가장 많이 찾는 주일예배(목록의 첫 예배)를 앞에 세우고, 그보다 먼저 있는 예배는 아래에 한 줄로 */
    var m = findNext(now, 0), far = new Date().getTimezoneOffset() !== -540, sp = specials(now, 8)[0], wm = kst(now).getUTCMonth() + 1;
    $$('[data-next]').forEach(function (el) {
      var md = (m.day.getUTCMonth() + 1) + '월\u00a0' + m.day.getUTCDate() + '일', ed = MON[m.day.getUTCMonth()] + '\u00a0' + m.day.getUTCDate();
      var near = b.ahead === 0 ? (EN ? 'today' : '오늘') : b.ahead === 1 ? (EN ? 'tomorrow' : '내일') : (EN ? 'on ' + DAY[b.day.getUTCDay()] : DAY[b.day.getUTCDay()]);
      var last = b.i === 0 ? left(b, now) : EN ? 'Before that: ' + b.w.en + ', ' + near + ' at ' + clock(b.t) : '그 전에는 ' + near + ' ' + clock(b.t) + ' ' + b.w.name;
      if (sp && sp.at <= m.at) {   /* 이번 주에 특별 예배가 있으면 그것부터 */
        el.classList.add('has-sp');
        el.innerHTML = '<div class="next__k">' + (EN ? sp.w.en : sp.w.name) + '</div><div class="next__n">' + clock(sp.t) + '</div><div class="next__t">' + dateText(sp.day) + (EN && far ? ' (Korea time)' : '') + '</div><div class="next__d">' + (EN ? m.w.en + ': ' + dateText(m.day) + ', ' + clock(m.t) : m.w.name + '는 ' + dateText(m.day) + ' ' + clock(m.t)) + '</div>';
        el.hidden = false; return;
      }
      el.innerHTML = '<div class="next__k">' + (EN ? m.w.en : m.w.name) + '</div><div class="next__n">' + (EN ? 'Sundays, ' : '주일 ') + clock(m.t) + '</div><div class="next__t">' + (m.ahead === 0 ? (EN ? 'Today, ' + ed : '오늘, ' + md) : EN ? 'Next: ' + ed : '돌아오는 주일은 ' + md) + (EN && far ? ' (Korea time)' : '') + '</div><div class="next__d">' + last + '</div>';
      el.hidden = false;
    });
    $$('[data-worship]').forEach(function (el) {
      el.innerHTML = specials(now, 45).map(function (x) {
        return '<li class="svc__row is-sp"><div class="svc__name">' + (EN ? x.w.en : x.w.name) + '</div><div class="svc__day">' + dateText(x.day) + '</div><div class="svc__time">' + clock(x.t) + '</div></li>';
      }).join('') + S.worship.map(function (w, i) {
        var c = timeFor(w, wm), t = clock(c);   /* 지금 철의 시간을 크게, 다른 철의 시간을 작게 */
        if (w.winter) t += '<small>' + (c === w.winter ? (EN ? 'Winter time. ' + clock(w.time) + ' from spring' : '겨울철 시간입니다. 봄부터는 ' + clock(w.time) + '입니다.') : (EN ? 'Winter ' + clock(w.winter) : '겨울철은 ' + clock(w.winter) + '입니다.')) + '</small>';
        var nt = el.getAttribute('data-worship') === 'note' && (EN ? w.noteEn : w.note);
        return '<li class="svc__row' + (i === b.i ? ' is-next' : '') + '"><div class="svc__name">' + (EN ? w.en : w.name) + (i === b.i ? '<span class="svc__tag">' + (EN ? 'Next' : '가장 가까운 예배') + '</span>' : '') + '</div><div class="svc__day">' + daysText(w) + (nt ? '<span class="svc__note">' + nt + '</span>' : '') + '</div><div class="svc__time">' + t + '</div></li>';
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
    var label = function () { if (!pb) return; var t = hv.paused ? (EN ? 'Play background' : '배경 재생') : (EN ? 'Pause background' : '배경 멈춤'); pb.innerHTML = '<i></i><span>' + t + '</span>'; pb.setAttribute('aria-label', t); pb.classList.toggle('is-off', hv.paused); };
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
  var LOCAL = location.protocol === 'file:', UA = navigator.userAgent, APPLE = /iP(hone|ad|od)/.test(UA) || (/Safari\//.test(UA) && !/Chrom|CriOS|Edg|Android|FxiOS/.test(UA));
  /* 영상 자료를 잇는다. from: 시작할 자리(초) */
  function feed(v, hls, mp4, from) {
    var list = BASE + hls;
    if (LOCAL) v.src = BASE + mp4;
    else if (APPLE) v.src = list;
    else loadJs(BASE + 'vendor/hls.light.min.js', function () {
      if (!window.Hls || !window.Hls.isSupported()) { v.src = list; return; }
      var h = new window.Hls({ maxBufferLength: 40, backBufferLength: 60, startPosition: from() });
      h.on(window.Hls.Events.ERROR, function (e, d) { if (!d.fatal) return; if (d.type === 'networkError') setTimeout(function () { h.startLoad(); }, 1500); else if (d.type === 'mediaError') h.recoverMediaError(); else h.destroy(); });
      h.loadSource(list); h.attachMedia(v);
    }, function () { v.src = list; });
  }
  function subs(v, box) {
    var tr = [['ko', '해설 자막', 'ko.vtt'], ['en', 'English', 'en.vtt']]; if (EN) tr.reverse(); if (LOCAL) return;
    var small = function () { return window.innerWidth <= 860 || root.classList.contains('big'); };
    /* 영상 속 자막은 휴대전화에서 너무 작다. 해설과 말씀을 모두 담은 자막을 영상 아래에 글로 보여 준다 */
    if (!EN) tr.push(['ko', '전체 자막', 'ko-full.vtt']);
    tr.forEach(function (x, i) { var t = D.createElement('track'); t.kind = 'subtitles'; t.srclang = x[0]; t.label = x[1]; t.src = BASE + 'video/' + x[2]; t.default = !i; v.appendChild(t); });
    var cap = D.createElement('p'), full = false, T = v.textTracks, own = EN ? 0 : 2; cap.className = 'cap'; cap.lang = EN ? 'en' : 'ko'; box.parentNode.insertBefore(cap, box.nextSibling);
    var paint = function () {
      var c = T[own] && T[own].mode === 'hidden' && T[own].activeCues; cap.textContent = c && c.length ? [].map.call(c, function (q) { return q.text; }).join(' ').replace(/\s+/g, ' ') : '';
    };
    var lay = function () {
      var below = small() && !full; cap.hidden = !below; root.classList.toggle('cap-on', below);
      if (below) { T[own].mode = 'hidden'; if (own) T[0].mode = 'disabled'; } else if (T[own].mode === 'hidden') { T[own].mode = own ? 'disabled' : 'showing'; if (own) T[0].mode = 'showing'; }
      paint();
    };
    T[own].addEventListener('cuechange', paint); window.addEventListener('resize', lay);
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (e) { D.addEventListener(e, function () { full = !!(D.fullscreenElement || D.webkitFullscreenElement); lay(); }); });
    v.addEventListener('webkitbeginfullscreen', function () { full = true; lay(); }); v.addEventListener('webkitendfullscreen', function () { full = false; lay(); });
    setTimeout(lay, 0);
  }
  var quiet = function () { $$('video').forEach(function (x) { if (!x.muted && !x.paused) x.pause(); }); };   /* 두 영상이 함께 소리 내지 않게 */
  $$('[data-film]').forEach(function (box) {
    var btn = $('.player__btn', box), v = null, want = null;
    function make() {
      if (v) return v;
      v = D.createElement('video'); v.controls = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-label', EN ? 'The Hahoe Church film' : '하회교회 이야기 영상');
      box.appendChild(v); box.classList.add('on'); subs(v, box);
      feed(v, box.getAttribute('data-hls'), box.getAttribute('data-film'), function () { return want == null ? -1 : want; });
      return v;
    }
    function bring() {   /* 조절 단추와 자막까지 한눈에 보이는 자리로 옮긴다 */
      var r = box.getBoundingClientRect(), hd = top ? top.offsetHeight : 0, room = root.classList.contains('cap-on') ? 130 : 0, H = window.innerHeight;
      if (r.top >= hd && r.bottom + room <= H) return;
      window.scrollTo({ top: window.pageYOffset + r.top - Math.max(hd + 10, (H + hd - r.height - room) / 2), behavior: calm ? 'auto' : 'smooth' });
    }
    function go(t) {
      if (t != null) want = t; make(); setTimeout(bring, 40);
      var f = function () { if (want != null) { v.currentTime = want; want = null; } var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      quiet(); if (v.readyState >= 1) f(); else { v.addEventListener('loadedmetadata', f, { once: true }); var q = v.play(); if (q && q.catch) q.catch(function () {}); }
      v.focus({ preventScroll: true });
    }
    if (btn) btn.addEventListener('click', function () { go(null); });
    window.filmGo = go;
    var h = /^#t=(\d+)$/.exec(location.hash); if (h) { want = +h[1]; make(); setTimeout(bring, 60); v.addEventListener('loadedmetadata', function () { if (want != null) { v.currentTime = want; want = null; } }, { once: true }); }
  });
  $$('[data-t]').forEach(function (b) { b.addEventListener('click', function (e) { if (window.filmGo) { e.preventDefault(); window.filmGo(+b.getAttribute('data-t')); } }); });

  /* 말씀 듣기: 영상에서 그분의 말씀 대목만 창으로 보여 준다 */
  var says = $$('[data-say]');
  if (says.length && 'HTMLDialogElement' in window) {
    var dg = D.createElement('dialog'), sv = null, seg = null, raf = 0, wish = false;   /* wish: 눌렀지만 아직 소리가 나지 않는 동안 */
    dg.className = 'say'; dg.setAttribute('aria-labelledby', 'say-n');
    dg.innerHTML = '<div class="say__s"><div class="say__v"><img alt=""></div><div class="say__bar"><i></i></div></div><div class="say__t"><h2 id="say-n"></h2><p class="say__r"></p><p class="q say__q"></p></div><div class="say__b"><button class="more" type="button" data-on></button><button class="btn btn--river" type="button" data-again autofocus></button><button class="btn btn--line" type="button" data-close></button></div>';
    D.body.appendChild(dg);
    var tx = $('.say__t', dg), cut = function () { tx.classList.toggle('is-cut', tx.scrollHeight - tx.clientHeight - tx.scrollTop > 6); };   /* 아래에 글이 더 있으면 끝을 흐려 알린다 */
    tx.addEventListener('scroll', cut, { passive: true }); window.addEventListener('resize', cut);
    var ag = $('[data-again]', dg), on = $('[data-on]', dg), bar = $('.say__bar i', dg);
    on.textContent = EN ? 'Watch the film from here' : '여기부터 전체 영상 보기'; $('[data-close]', dg).textContent = EN ? 'Close' : '닫기';
    var word = function () { ag.textContent = wish ? (EN ? 'Loading' : '불러오는 중') : !sv || !sv.paused ? (EN ? 'Pause' : '멈춤') : seg && sv.currentTime >= seg.b - .1 ? (EN ? 'Listen again' : '다시 듣기') : (EN ? 'Listen' : '듣기'); };
    var tick = function () {
      cancelAnimationFrame(raf); if (!seg || !sv || sv.paused) return;
      var t = sv.currentTime;
      dg.classList.toggle('on', t >= seg.v && t < seg.w);
      if (t >= seg.a - 1.5 && t < seg.b) { sv.volume = Math.max(0, Math.min(1, .5 + (t - seg.a) / .25, (seg.b - t) / .45)); bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (t - seg.a) / (seg.b - seg.a))) + ')'; }
      if (t >= seg.b && t < seg.b + 4) { sv.pause(); dg.classList.remove('on'); bar.style.transform = 'scaleX(1)'; word(); return; }
      raf = requestAnimationFrame(tick);
    };
    /* 영상 자료가 붙기 전에 튼 것은 브라우저가 취소한다. 준비됐다는 신호가 올 때마다 다시 틀어, 한 번만 눌러도 들리게 한다 */
    var start = function () {
      if (!wish || !sv) return; var p = sv.play();
      if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') { wish = false; word(); } });
    };
    var hear = function () { wish = true; word(); if (sv.readyState >= 1) sv.currentTime = seg.a; start(); };   /* 처음부터 듣기 */
    var open = function (b) {
      quiet(); seg = { a: +b.getAttribute('data-a'), b: +b.getAttribute('data-b'), w: +b.getAttribute('data-e') }; seg.v = +(b.getAttribute('data-v') || seg.a); dg.classList.remove('on'); bar.style.transform = 'scaleX(0)';
      $('h2', dg).innerHTML = b.getAttribute('data-n').replace(/[&<>]/g, '').replace(/\S+-\S+/g, '<span class="nb">$&</span>'); $('.say__r', dg).textContent = b.getAttribute('data-r'); $('.say__q', dg).textContent = '\u201c' + b.getAttribute('data-q') + '\u201d';
      $('img', dg).src = BASE + 'img/people-' + b.getAttribute('data-say') + '.webp';
      if (!sv) {
        sv = D.createElement('video'); sv.playsInline = true; sv.preload = 'auto'; sv.setAttribute('aria-label', EN ? 'Interview from the Hahoe Church film' : '하회교회 이야기 영상 속 인터뷰'); $('.say__v', dg).appendChild(sv);   /* 말씀 전체가 옆에 글로 있으므로 자막 줄은 넣지 않는다 */
        sv.addEventListener('loadedmetadata', function () { if (wish) { sv.currentTime = seg.a; start(); } });
        sv.addEventListener('canplay', function () { if (wish && sv.paused) start(); });
        sv.addEventListener('playing', function () { wish = false; word(); tick(); });
        ['play', 'pause'].forEach(function (e) { sv.addEventListener(e, function () { word(); tick(); }); });
        sv.addEventListener('error', function () { wish = false; word(); });
        sv.addEventListener('timeupdate', tick); sv.addEventListener('click', function () { ag.click(); });
        feed(sv, 'video/hls/film.m3u8', 'video/film.mp4', function () { return seg.a; });
      }
      dg.showModal(); tx.scrollTop = 0; cut(); hear();
    };
    says.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
    ag.addEventListener('click', function () { if (wish) { wish = false; sv.pause(); word(); } else if (!sv.paused) sv.pause(); else if (sv.currentTime >= seg.b - .1 || sv.currentTime < seg.a - 1.5) hear(); else { wish = true; start(); } });
    on.addEventListener('click', function () { var t = Math.floor(seg.a); dg.close(); if (window.filmGo) window.filmGo(t); else location.href = 'video.html#t=' + t; });
    $('[data-close]', dg).addEventListener('click', function () { dg.close(); });
    dg.addEventListener('click', function (e) { if (e.target === dg) dg.close(); });
    dg.addEventListener('close', function () { wish = false; if (sv) sv.pause(); });
  }

  /* 넓은 화면에서는 접힌 표를 펼쳐 둔다 */
  $$('details[data-wide]').forEach(function (d) { if (window.matchMedia('(min-width: 861px)').matches) d.open = true; });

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
    loadJs(BASE + 'data/check.js', function () { $$('[data-ck]').forEach(function (c) { c.textContent = (window.CHECK || [])[+c.getAttribute('data-ck')] || '확인 필요'; }); });
    var bar = D.createElement('div'); bar.className = 'draftbar'; bar.innerHTML = '<button type="button" title="노란 표시는 교회 확인이 필요한 곳입니다"></button>';
    var say = function () { var on = root.classList.contains('draft'); $('button', bar).textContent = on ? '시안: 노란 표시 끄기' : '시안: 확인할 곳 보기'; };
    say(); $('button', bar).addEventListener('click', function () { root.classList.toggle('draft'); store.set('hh-draft', root.classList.contains('draft') ? '1' : '0'); say(); window.dispatchEvent(new Event('resize')); }); D.body.appendChild(bar);
  }
})();
