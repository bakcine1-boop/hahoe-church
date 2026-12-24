/* 하회 이야기: 강줄기와 가마
   하회(河回)는 물이 돌아 나간다는 뜻이다. 이야기의 디딤돌 사이로 강이 좌우로 굽이쳐 흐르고, 읽는 만큼 물이 차오른다. */
(function () {
  'use strict';
  var box = document.querySelector('[data-river]'); if (!box) return;
  var NS = 'http://www.w3.org/2000/svg';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'river'); svg.setAttribute('aria-hidden', 'true');
  var bed = document.createElementNS(NS, 'path'), water = document.createElementNS(NS, 'path'), glint = document.createElementNS(NS, 'path');
  bed.setAttribute('class', 'river__bed'); water.setAttribute('class', 'river__water'); glint.setAttribute('class', 'river__glint');
  svg.appendChild(bed); svg.appendChild(water); svg.appendChild(glint); box.insertBefore(svg, box.firstChild);
  var stones = Array.prototype.slice.call(box.querySelectorAll('.stone'));
  var gama = document.querySelector('[data-gama]');
  var L = 0, table = [], queued = false, lastW = 0, lastH = 0;

  function build() {
    var W = box.clientWidth, H = box.scrollHeight; if (!W || !H) return;
    lastW = W; lastH = H;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.height = H + 'px';
    var narrow = W < 861, edge = narrow ? 4 : Math.max(22, Math.min(64, W * 0.026));
    var top = box.getBoundingClientRect().top, side = -1, x = W * 0.5, y = 0, d = 'M' + x + ' ' + (-20);
    stones.forEach(function (s, i) {
      var r = s.getBoundingClientRect(), c = r.top - top + r.height / 2, g = narrow ? 118 : 178;   /* 강이 건너가는 폭의 절반 */
      var from = i === 0 ? x : (side < 0 ? edge : W - edge), next = -side, to = next < 0 ? edge : W - edge;
      if (i === 0) { d += ' C' + x + ' ' + (c - g * 1.1) + ' ' + x + ' ' + (c - g * 0.6) + ' ' + x + ' ' + (c - 8); d += ' C' + x + ' ' + (c + g * 0.62) + ' ' + to + ' ' + (c + g * 0.28) + ' ' + to + ' ' + (c + g * 1.25); }
      else { d += ' L' + from + ' ' + (c - g); d += ' C' + from + ' ' + (c + g * 0.42) + ' ' + to + ' ' + (c - g * 0.42) + ' ' + to + ' ' + (c + g); }
      side = next; y = c + g;
    });
    var ex = side < 0 ? edge : W - edge; d += ' L' + ex + ' ' + (H + 20);
    [bed, water, glint].forEach(function (p) { p.setAttribute('d', d); });
    L = water.getTotalLength(); table = []; var n = 700, my = -1e9;
    for (var i = 0; i <= n; i++) { var p = water.getPointAtLength(L * i / n); my = Math.max(my, p.y); table.push(my); }
    water.style.strokeDasharray = L + ' ' + L; paint();
  }
  function lenAt(y) { var a = 0, b = table.length - 1; if (y <= table[0]) return 0; if (y >= table[b]) return L; while (b - a > 1) { var m = (a + b) >> 1; if (table[m] < y) a = m; else b = m; } var t = (y - table[a]) / Math.max(1e-6, table[b] - table[a]); return L * (a + t) / (table.length - 1); }
  function paint() {
    queued = false; var vh = window.innerHeight, r = box.getBoundingClientRect();
    if (table.length) water.style.strokeDashoffset = calm ? 0 : Math.max(0, L - lenAt(vh * 0.72 - r.top));
    if (gama && !calm) { var g = gama.parentNode.getBoundingClientRect(), k = (vh - g.top) / (vh + g.height); k = Math.max(0, Math.min(1, k)); var span = Math.max(0, g.width - gama.offsetWidth); gama.style.transform = 'translate3d(' + (span * (1 - k)).toFixed(1) + 'px,' + (Math.sin(k * 34) * 3).toFixed(1) + 'px,0)'; }
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', function () { build(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { if (Math.abs(box.clientWidth - lastW) > 1 || Math.abs(box.scrollHeight - lastH) > 1) build(); }).observe(box);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  window.addEventListener('load', build); build();
})();
