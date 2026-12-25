/*! 하회교회 오시는 길 3D · three.js r149(MIT) · 데이터 data/way3d-data.js
    지도 © OpenStreetMap contributors (ODbL) · 고도 Mapzen/AWS Terrain Tiles · Contains modified Copernicus Sentinel data 2026 */
(function () {
'use strict';
/* ================================================================ 화면 문구
   3D 화면에 나오는 글은 모두 여기에 있습니다. 따옴표 안만 고치세요.
   <html lang="en"> 이면 en, 그 밖에는 ko 를 씁니다. */
var TEXT = /*TEXT-BEGIN*/{
  ko: {
    steps: [
      { id: 'bend', title: '물이 돌아 나가는 마을', lines: ['낙동강이 마을을 크게 감싸고 돌아 하회(河回)라 부릅니다.', '교회는 마을 동남쪽, 논과 맞닿은 자리에 있습니다.'] },
      { id: 'road', title: '전서로를 따라', lines: ['하회삼거리에서 전서로로 들어와 남쪽으로 내려옵니다.'], dist: '하회삼거리에서 매표소까지 약 2.1km' },
      { id: 'park', title: '주차장과 매표소', lines: ['관람하러 오시면 차는 하회마을 주차장에 세우고 매표소로 걸어갑니다.', '예배드리러 오시는 분은 관람료 없이 교회까지 차로 오실 수 있습니다.'], dist: '주차장에서 매표소까지 약 400m' },
      { id: 'shuttle', title: '셔틀버스로 마을까지', lines: ['매표소를 지나 셔틀버스를 타고 탈놀이 전수관 앞에서 내립니다.', '걸어서 들어갈 수도 있습니다.'], dist: '매표소에서 내리는 곳까지 약 1.1km' },
      { id: 'lane', title: '마을 안길을 걸어', lines: ['마을 입구에서 왼쪽, 남쪽으로 난 길을 따라 걸어옵니다.'], dist: '셔틀 내린 곳에서 교회까지 약 700m' },
      { id: 'church', title: '하회교회', lines: ['경북 안동시 풍천면 하회남촌길 47-11', '초가 종각과 벽돌로 쌓은 십자가 종탑이 보이면 다 오셨습니다.'] },
      { id: 'real', title: '오늘의 하회교회', lines: ['하늘에서 담은 지금 모습입니다.'] }
    ],
    nav: ['마을 전체', '하회삼거리', '주차장', '셔틀버스', '마을 안길', '하회교회', '지금 모습'],
    labels: { church: '하회교회', village: '하회마을', buyong: '부용대', river: '낙동강', hwasan: '화산', pine: '만송정 솔숲', fork: '하회삼거리', park: '하회마을 주차장', ticket: '매표소', stop: '셔틀버스 내리는 곳', d1: '약 2.1km', d2: '약 1.1km', d3: '약 700m' },
    ui: {
      play: '길 따라가기', pause: '잠시 멈춤', replay: '처음부터 다시', next: '다음 구간',
      explore: '직접 둘러보기', exploreEnd: '둘러보기 마치기',
      hintMouse: '끌면 돌아갑니다. Ctrl(맥은 ⌘)을 누른 채 휠을 굴리면 가까워지고, 이름표를 누르면 그곳으로 갑니다.',
      hintTouch: '한 손가락으로 돌리고, 두 손가락으로 벌리면 가까워집니다. 이름표를 누르면 그곳으로 갑니다.',
      more: '아래로 내리면 교회까지 길이 이어집니다.',
      loading: '마을을 그리고 있습니다',
      nogl: '이 기기에서는 3D 화면을 열 수 없어 그림으로 보여 드립니다. 길은 아래 글로 안내합니다.',
      missing: '3D 자료를 불러오지 못했습니다.',
      nav: '구간 바로 가기', alt: '낙동강이 크게 감싸고 도는 하회마을과 가을 논을 하늘에서 내려다본 3D 그림',
      copy: '주소 복사', worship: '예배 시간 보기'
    },
    credits: ['지도 © OpenStreetMap contributors (ODbL)', '고도 Mapzen/AWS Terrain Tiles (SRTM, GMTED2010 courtesy of the U.S. Geological Survey)', '위성 Contains modified Copernicus Sentinel data 2026', '교회 둘레 땅 무늬와 끝 장면은 2026년 하회교회 영상 제작 때 찍은 드론 영상', '3D three.js (MIT)']
  },
  en: {
    steps: [
      { id: 'bend', title: 'Where the river turns around', lines: ['The Nakdong River almost circles this village. Hahoe (河回) means “the river turns around.”', 'The church stands on the southeast side, beside the rice fields.'] },
      { id: 'road', title: 'Down Jeonseo-ro', lines: ['From Hahoe junction, follow Jeonseo-ro south toward the village.'], dist: 'About 2.1 km from the junction to the ticket office' },
      { id: 'park', title: 'Parking and the ticket office', lines: ['Visiting the village? Leave your car in the Hahoe Village parking lot and walk to the ticket office.', 'Coming to worship? There is no fee, and you may drive on to the church.'], dist: 'About 400 m from the parking lot' },
      { id: 'shuttle', title: 'Shuttle bus to the village', lines: ['Past the ticket office, take the shuttle bus and get off in front of the Mask Dance Theater.', 'You can also walk in.'], dist: 'About 1.1 km from the ticket office to the shuttle stop' },
      { id: 'lane', title: 'On foot through the lanes', lines: ['At the village entrance, turn left and follow the lane south.'], dist: 'About 700 m from the shuttle stop to the church' },
      { id: 'church', title: 'Hahoe Church', lines: ['47-11 Hahoenamchon-gil, Pungcheon-myeon, Andong-si', 'When you see a thatched bell pavilion and a tall brick bell tower with a cross, you have arrived.'] },
      { id: 'real', title: 'The church today', lines: ['Filmed from the air, just as it looks now.'] }
    ],
    nav: ['Overview', 'Junction', 'Parking', 'Shuttle bus', 'Village lanes', 'The church', 'Today'],
    labels: { church: 'Hahoe Church', village: 'Hahoe Village', buyong: 'Buyongdae Cliff', river: 'Nakdong River', hwasan: 'Mt. Hwasan', pine: 'Mansongjeong pine grove', fork: 'Hahoe junction', park: 'Parking lot', ticket: 'Ticket office', stop: 'Shuttle bus stop', d1: 'about 2.1 km', d2: 'about 1.1 km', d3: 'about 700 m' },
    ui: {
      play: 'Show the way', pause: 'Pause', replay: 'Start over', next: 'Next stop',
      explore: 'Look around', exploreEnd: 'Finish looking around',
      hintMouse: 'Drag to turn. Hold Ctrl (⌘ on a Mac) and scroll to zoom. Click a place name to fly there.',
      hintTouch: 'Drag with one finger to turn, spread two fingers to zoom in. Tap a place name to fly there.',
      more: 'Scroll down and the road leads on to the church.',
      loading: 'Drawing the village',
      nogl: 'This device cannot open the 3D view, so here is a still picture. Written directions are below.',
      missing: 'The 3D files could not be loaded.',
      nav: 'Jump to a stop', alt: 'A 3D view from the air of Hahoe Village, its autumn rice fields and the Nakdong River looping around them',
      copy: 'Copy the Korean address', worship: 'Service times'
    },
    credits: ['Map © OpenStreetMap contributors (ODbL)', 'Elevation: Mapzen Terrain Tiles on AWS (SRTM and GMTED2010 courtesy of the U.S. Geological Survey)', 'Satellite: contains modified Copernicus Sentinel data 2026', 'Ground around the church and closing shot: drone footage from the 2026 Hahoe church film', '3D: three.js (MIT)']
  }
}/*TEXT-END*/;
var LANG = /^en/i.test(document.documentElement.lang || '') ? 'en' : 'ko', TX = TEXT[LANG];

/* 이 파일이 놓인 자리(js/way3d.js)를 기준으로 vendor, data, img, video 폴더를 찾습니다.
   다른 곳에 두려면 이 파일보다 먼저 window.WAY3D_BASE = '홈페이지 폴더 주소/' 를 적어 두세요. */
var BASE = typeof window.WAY3D_BASE === 'string' ? window.WAY3D_BASE : ((document.currentScript && document.currentScript.src) || 'js/way3d.js').replace(/[?#].*$/, '').replace(/js\/[^\/]*$/, '');
var loading = null;
function load() {
  if (loading) return loading;
  function one(u, has) { return has() ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement('script'); s.src = BASE + u; s.async = true; s.onload = function () { if (has()) ok(); else no(new Error(TX.ui.missing + ' ' + u)); }; s.onerror = function () { no(new Error(TX.ui.missing + ' ' + u)); }; document.head.appendChild(s); }); }
  loading = Promise.all([one('vendor/three.min.js', function () { return !!window.THREE; }), one('data/way3d-data.js', function () { return !!window.W3D; })]); loading.catch(function () { loading = null; }); return loading;
}

var T = window.THREE;
var DEG = Math.PI / 180;
var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
var mix = function (a, b, t) { return a + (b - a) * t; };
var ss = function (a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
function Rand(s) { s = s || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function b64(s) { var t = atob(s), n = t.length, a = new Uint8Array(n); for (var i = 0; i < n; i++) a[i] = t.charCodeAt(i); return a; }
var tick = function () { return new Promise(function (r) { setTimeout(r, 0); }); };

/* 해: 실제 드론 영상에서 잰 방위(265도)에 맞추고 높이만 조금 올렸다 */
var SUN_AZ = 262 * DEG, SUN_EL = 21 * DEG;
var SUN = [Math.sin(SUN_AZ) * Math.cos(SUN_EL), Math.sin(SUN_EL), -Math.cos(SUN_AZ) * Math.cos(SUN_EL)];
function f3(a) { return 'vec3(' + a.map(function (v) { return v.toFixed(4); }).join(',') + ')'; }

/* ---------------------------------------------------------------- 셰이더 공통 손질 */
var chunksDone = false;
function patchChunks() {
  if (chunksDone) return; chunksDone = true;
  var C = T.ShaderChunk;
  C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogW;\n#endif';
  C.fog_vertex = '#ifdef USE_FOG\n { vec4 w3p = vec4( transformed, 1. );\n #ifdef USE_INSTANCING\n  w3p = instanceMatrix * w3p;\n #endif\n vFogW = ( modelMatrix * w3p ).xyz; }\n#endif';
  C.fog_pars_fragment = [
    '#ifdef USE_FOG',
    ' uniform vec3 fogColor; varying vec3 vFogW;',
    ' #ifdef FOG_EXP2',
    '  uniform float fogDensity;',
    ' #else',
    '  uniform float fogNear; uniform float fogFar;',
    ' #endif',
    ' vec3 w3Cam() { return -viewMatrix[ 3 ].xyz * mat3( viewMatrix ); }',
    ' vec3 w3Haze( vec3 rd ) { float s = max( dot( normalize( vec3( rd.x, max( rd.y, 0. ), rd.z ) ), ' + f3(SUN) + ' ), 0. );',
    '  return mix( vec3( .765, .805, .830 ), vec3( .975, .890, .760 ), s * s * .92 ); }',
    ' vec3 w3Fog( vec3 c, vec3 wp ) { vec3 cp = w3Cam(); vec3 d = wp - cp; float L = length( d ); d /= L;',
    '  float y0 = max( cp.y, 0. ), y1 = max( wp.y, 0. ), hk = .0026; float a = exp( -y0 * hk ), b = exp( -y1 * hk );',
    '  float dn = abs( y1 - y0 ) < 1. ? a : abs( ( a - b ) / ( ( y1 - y0 ) * hk ) );',
    '  float od = max( L - 120., 0. ) * .000205 * mix( dn, 1., .28 );',
    '  return mix( c, w3Haze( d ), clamp( 1. - exp( -pow( od, 1.08 ) ), 0., .965 ) ); }',
    '#endif'].join('\n');
  C.fog_fragment = '#ifdef USE_FOG\n gl_FragColor.rgb = w3Fog( gl_FragColor.rgb, vFogW );\n#endif';
  /* 그림자 지도 두 장: 0 = 마을 전체, 1 = 교회 둘레 */
  var L = C.lights_fragment_begin, a = L.indexOf('#if ( NUM_DIR_LIGHTS > 0 )'), b = L.indexOf('#if ( NUM_RECT_AREA_LIGHTS');
  C.lights_fragment_begin = L.slice(0, a) + [
    '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )',
    ' DirectionalLight directionalLight = directionalLights[ 0 ];',
    ' getDirectionalLightInfo( directionalLight, geometry, directLight );',
    ' #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2',
    '  if ( receiveShadow ) {',
    '   vec3 cB = vDirectionalShadowCoord[ 1 ].xyz / vDirectionalShadowCoord[ 1 ].w, eB = min( cB, 1. - cB ), cA = vDirectionalShadowCoord[ 0 ].xyz / vDirectionalShadowCoord[ 0 ].w, eA = min( cA, 1. - cA ), cC = vDirectionalShadowCoord[ 2 ].xyz / vDirectionalShadowCoord[ 2 ].w, eC = min( cC, 1. - cC );',
    '   float inB = smoothstep( .0, .05, min( min( eB.x, eB.y ), eB.z ) ), inA = smoothstep( .0, .03, min( min( eA.x, eA.y ), eA.z ) ), inC = smoothstep( .0, .03, min( min( eC.x, eC.y ), eC.z ) );',
    '   DirectionalLightShadow sA = directionalLightShadows[ 0 ], sB = directionalLightShadows[ 1 ], sC = directionalLightShadows[ 2 ];',
    '   float sh = 1.;',
    '   if ( inC > 0. && inA < 1. && inB < 1. ) sh = mix( sh, getShadow( directionalShadowMap[ 2 ], sC.shadowMapSize, sC.shadowBias, sC.shadowRadius, vDirectionalShadowCoord[ 2 ] ), inC );',
    '   if ( inA > 0. && inB < 1. ) sh = mix( sh, getShadow( directionalShadowMap[ 0 ], sA.shadowMapSize, sA.shadowBias, sA.shadowRadius, vDirectionalShadowCoord[ 0 ] ), inA );',
    '   if ( inB > 0. ) sh = mix( sh, getShadow( directionalShadowMap[ 1 ], sB.shadowMapSize, sB.shadowBias, sB.shadowRadius, vDirectionalShadowCoord[ 1 ] ), inB );',
    '   directLight.color *= sh;',
    '  }',
    ' #endif',
    ' RE_Direct( directLight, geometry, material, reflectedLight );',
    '#endif\n'].join('\n') + L.slice(b);
  /* 색 보정: 부드러운 어깨 곡선, 밝은 곳은 따뜻하게 어두운 곳은 살짝 차게 */
  C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', [
    'vec3 CustomToneMapping( vec3 c ) { c *= toneMappingExposure;',
    ' c = ( c * ( 2.51 * c + .03 ) ) / ( c * ( 2.43 * c + .59 ) + .14 );',
    ' float l = dot( c, vec3( .299, .587, .114 ) );',
    ' c = mix( vec3( l ), c, 1.04 ); c *= mix( vec3( .965, .99, 1.05 ), vec3( 1.025, 1., .955 ), smoothstep( .02, .6, l ) );',
    ' return clamp( c, 0., 1. ); }'].join('\n'));
}

/* ---------------------------------------------------------------- 캔버스로 만드는 무늬 */
function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function texOf(c, rep, aniso) {
  var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = aniso || 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}
function loadTex(src, o) {
  return new Promise(function (ok, no) {
    var im = new Image(); im.onload = function () {
      var t = new T.Texture(im); t.encoding = T.LinearEncoding; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.generateMipmaps = true;
      t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = (o && o.aniso) || 4; t.needsUpdate = true; ok(t);
    }; im.onerror = function () { no(new Error('texture')); }; im.src = src;
  });
}
/* 이어 붙는 잡음: R 고운 결, G 덩어리, B 잔물결, A 큰 얼룩 */
function noiseTex() {
  var N = 256, r = Rand(4711), d = new Uint8Array(N * N * 4), lat = {};
  function L(n, k) { var key = n + '_' + k; if (!lat[key]) { var a = new Float32Array(n * n); for (var i = 0; i < a.length; i++) a[i] = r(); lat[key] = a; } return lat[key]; }
  function vn(x, y, n, k) { var a = L(n, k), i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); i = ((i % n) + n) % n; j = ((j % n) + n) % n; var i1 = (i + 1) % n, j1 = (j + 1) % n; return mix(mix(a[j * n + i], a[j * n + i1], u), mix(a[j1 * n + i], a[j1 * n + i1], u), v); }
  for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
    var o = (y * N + x) * 4, u = x / N, v = y / N;
    var fine = vn(u * 128, v * 128, 128, 1) * .55 + r() * .45, clump = vn(u * 20, v * 20, 20, 2) * .5 + vn(u * 44, v * 44, 44, 3) * .32 + vn(u * 90, v * 90, 90, 4) * .18;
    var rip = vn(u * 14 + Math.sin(v * 6.2832) * .8, v * 64, 64, 5) * .6 + vn(u * 32, v * 32, 32, 6) * .4, big = vn(u * 4, v * 4, 4, 7) * .55 + vn(u * 9, v * 9, 9, 8) * .3 + vn(u * 20, v * 20, 20, 9) * .15;
    d[o] = fine * 255; d[o + 1] = clamp((clump - .5) * 1.7 + .5, 0, 1) * 255; d[o + 2] = rip * 255; d[o + 3] = clamp((big - .5) * 1.9 + .5, 0, 1) * 255;
  }
  var t = new T.DataTexture(d, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/* ---------------------------------------------------------------- 지형 높이 */
function Ground(D) {
  var gx = D.gx, gy = D.gy, nx = gx.length, ny = gy.length, h = new Int16Array(b64(D.h).buffer), F = D.far, fh = new Int16Array(b64(F.h).buffer), fn = F.n, fr = F.r, M0 = D.mid, mh = new Int16Array(b64(M0.h).buffer), mn = M0.n, mr = M0.r;
  function lift(a, u) { for (var i = 0; i < a.length; i++) { var z = a[i] / u; if (z > 20) a[i] = Math.round((z + (z - 20) * .16) * u); } } lift(h, 50); lift(mh, 10); lift(fh, 10);
  function find(a, v) { var lo = 0, hi = a.length - 1; if (v <= a[0]) return 0; if (v >= a[hi]) return hi - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (a[m] <= v) lo = m; else hi = m; } return lo; }
  function near(x, y) { x = clamp(x, gx[0], gx[nx - 1]); y = clamp(y, gy[0], gy[ny - 1]); var i = find(gx, x), j = find(gy, y), u = (x - gx[i]) / (gx[i + 1] - gx[i]), v = (y - gy[j]) / (gy[j + 1] - gy[j]), k = j * nx + i; return ((h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + nx] * (1 - u) + h[k + nx + 1] * u) * v) / 50; }
  function far(x, y) { var u = clamp((x + fr) / (2 * fr) * (fn - 1), 0, fn - 1.001), v = clamp((y + fr) / (2 * fr) * (fn - 1), 0, fn - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * fn + i; return ((fh[k] * (1 - a) + fh[k + 1] * a) * (1 - b) + (fh[k + fn] * (1 - a) + fh[k + fn + 1] * a) * b) / 10; }
  function wide(x, y) { var e = Math.max(Math.abs(x), Math.abs(y)); if (e >= mr) return far(x, y); var u = clamp((x + mr) / (2 * mr) * (mn - 1), 0, mn - 1.001), v = clamp((y + mr) / (2 * mr) * (mn - 1), 0, mn - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * mn + i, m = ((mh[k] * (1 - a) + mh[k + 1] * a) * (1 - b) + (mh[k + mn] * (1 - a) + mh[k + mn + 1] * a) * b) / 10; m += 9 * ss(14, 60, m); return e > mr - 400 ? mix(m, far(x, y), ss(mr - 400, mr, e)) : m; }
  function inside(x, y) { return x >= gx[0] && x <= gx[nx - 1] && y >= gy[0] && y <= gy[ny - 1]; }
  function at(x, y) { if (inside(x, y)) return near(x, y); var cx = clamp(x, gx[0], gx[nx - 1]), cy = clamp(y, gy[0], gy[ny - 1]), d = Math.hypot(x - cx, y - cy); return mix(near(cx, cy), wide(x, y), ss(0, 260, d)); }
  return { at: at, near: near, gx: gx, gy: gy, nx: nx, ny: ny, h: h };
}
function terrainNear(D, G, tex, noise, lite) {
  var gx = [], gy = [], i, j, st = lite ? 2 : 1; for (i = 0; i < G.nx; i += st) gx.push(G.gx[i]); if (gx[gx.length - 1] !== G.gx[G.nx - 1]) gx.push(G.gx[G.nx - 1]); for (j = 0; j < G.ny; j += st) gy.push(G.gy[j]); if (gy[gy.length - 1] !== G.gy[G.ny - 1]) gy.push(G.gy[G.ny - 1]);
  var nx = gx.length, ny = gy.length, P = new Float32Array(nx * ny * 3), N = new Float32Array(nx * ny * 3), k = 0;
  for (j = 0; j < ny; j++) for (i = 0; i < nx; i++, k += 3) { var x = gx[i], y = gy[j]; P[k] = x; P[k + 1] = G.near(x, y); P[k + 2] = -y; var e = Math.max(3.2, (gx[Math.min(nx - 1, i + 1)] - gx[Math.max(0, i - 1)]) / 2), f = Math.max(3.2, (gy[Math.min(ny - 1, j + 1)] - gy[Math.max(0, j - 1)]) / 2); var dx = (G.at(x + e, y) - G.at(x - e, y)) / (2 * e), dy = (G.at(x, y + f) - G.at(x, y - f)) / (2 * f), l = Math.hypot(dx, dy, 1); N[k] = -dx / l; N[k + 1] = 1 / l; N[k + 2] = dy / l; }
  var I = new Uint32Array((nx - 1) * (ny - 1) * 6), q = 0; for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) { var a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if (Math.abs(P[a * 3 + 1] - P[d * 3 + 1]) <= Math.abs(P[b * 3 + 1] - P[c * 3 + 1])) { I[q++] = a; I[q++] = b; I[q++] = d; I[q++] = a; I[q++] = d; I[q++] = c; } else { I[q++] = a; I[q++] = b; I[q++] = c; I[q++] = b; I[q++] = d; I[q++] = c; } }
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setIndex(new T.BufferAttribute(I, 1));
  var m = new T.Mesh(g, groundMat(D, tex, noise, false)); m.receiveShadow = true; m.castShadow = true; m.matrixAutoUpdate = false; return m;
}
function groundMat(D, tex, noise, raised) {
  var m = new T.MeshLambertMaterial({ color: 0xffffff }); if (raised) m.side = T.DoubleSide;
  m.onBeforeCompile = function (s) {
    s.uniforms.t0 = { value: tex.t0 }; s.uniforms.t1 = { value: tex.t1 }; s.uniforms.t2 = { value: tex.t2 }; s.uniforms.tm = { value: tex.tm }; s.uniforms.tn = { value: noise }; s.uniforms.tw = { value: tex.tmid };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n uniform sampler2D t0, t1, t2, tm, tn, tw;\n float w3Can( vec2 q ) { vec2 s = vec2( -0.990, -0.139 ) * 3.2; float a = texture2D( tn, q * .0068 ).g * .62 + texture2D( tn, q * .0171 + .37 ).g * .38, b = texture2D( tn, ( q + s ) * .0068 ).g * .62 + texture2D( tn, ( q + s ) * .0171 + .37 ).g * .38; return ( a - b ) * .95 + ( a - .5 ) * .46; }').replace('#include <map_fragment>', [
      ' vec2 q = vec2( vFogW.x, -vFogW.z ); float dc = length( vFogW - w3Cam() );',
      ' vec2 u0 = ( q - vec2( -1400., -1100. ) ) / vec2( 3000., 4000. ); vec2 u1 = ( q - vec2( -520., -340. ) ) / 1024.; vec2 u2 = ( q - vec2( -62., -56. ) ) / 100.;',
      ' vec3 c = texture2D( t0, u0 ).rgb; vec3 mk = texture2D( tm, u0 ).rgb;',
      ' vec2 g1 = min( u1, 1. - u1 ); c = mix( c, texture2D( t1, u1 ).rgb, smoothstep( .0, .05, min( g1.x, g1.y ) ) );',
      ' vec2 g2 = min( u2, 1. - u2 ); c = mix( c, texture2D( t2, u2 ).rgb, smoothstep( .0, .07, min( g2.x, g2.y ) ) );',
      ' { float lb = dot( c, vec3( .3, .59, .11 ) ); c = mix( c, vec3( lb ) * vec3( 1.10, 1.0, .80 ), smoothstep( -.03, .05, c.b - c.g * .90 ) * .9 ); }',
      ' { float gy = smoothstep( .0, .09, c.g - max( c.r * .92, c.b * 1.25 ) ) * ( 1. - max( mk.r, mk.g ) ); c = mix( c, vec3( c.g * .97, c.g * .90, c.b * .76 ), gy * .55 ); float yb = smoothstep( .30, .52, min( c.r, c.g ) - c.b ); c = mix( c, c * vec3( .86, .86, 1.25 ), yb * ( 1. - mk.g ) ); float rs = smoothstep( .07, .22, c.r - c.g ); { float l2 = dot( c, vec3( .3, .59, .11 ) ); c = mix( c, vec3( l2 ) * vec3( 1.24, .97, .72 ), rs * .62 ); } float li = smoothstep( -.01, .05, min( c.r, c.b ) - c.g * .96 ); float lb = dot( c, vec3( .3, .59, .11 ) ); c = mix( c, vec3( lb ) * vec3( 1.06, 1.0, .90 ), li * .85 ); }',
      ' vec4 n1 = texture2D( tn, q * .19 ), n2 = texture2D( tn, q * .031 ), n3 = texture2D( tn, q * .0043 ), n0 = texture2D( tn, q * .9 );',
      ' float near = 1. - smoothstep( 40., 380., dc ), vn = 1. - smoothstep( 12., 90., dc );',
      ' float soil = 1. - max( mk.g, mk.r );',
      ' c *= 1. + mk.g * ( ( n1.r - .5 ) * .62 * near + ( n0.r - .5 ) * .5 * vn + ( n2.g - .5 ) * .20 );',
      ' c = mix( c, c * vec3( .60, .515, .47 ), mk.r ); { float pv = texture2D( tn, q * .0031 + .21 ).a; c = mix( c, c * mix( vec3( .66, .69, 1.02 ), vec3( .77, .72, 1.00 ), pv ), mk.g ); } { float lm = dot( c, vec3( .3, .59, .11 ) ), sa = ( 1. - max( mk.g, mk.r ) ); c = mix( c, mix( vec3( lm ), c, .92 ) * vec3( .96, .92, .86 ), sa * smoothstep( .45, .75, lm ) ); }',
      ' c *= 1. + mk.r * ( w3Can( q ) + ( n1.g - .5 ) * .4 * near );',
      ' { float gs = smoothstep( -.01, .07, c.g - max( c.r * .97, c.b * 1.25 ) ); c *= 1. + soil * ( ( n1.r - .5 ) * .20 * near + ( n0.r - .5 ) * .16 * vn + ( n3.g - .5 ) * .16 + gs * ( ( n2.g - .5 ) * .55 + ( n1.g - .5 ) * .42 * near ) ); }',
      ' c *= 1. + ( n3.a - .5 ) * .16;',
      raised ? '' : ' vec3 wn = normalize( vNormal ) * mat3( viewMatrix ); float st = 1. - smoothstep( .60, .76, wn.y );',
      raised ? '' : ' if ( st > 0. ) { float r1 = texture2D( tn, vec2( q.x * .013 + n2.g * .05, vFogW.y * .045 ) ).g, r2 = texture2D( tn, vec2( q.x * .05, vFogW.y * .012 ) ).r, r3 = texture2D( tn, vec2( q.x * .021, vFogW.y * .017 ) ).a; vec3 rk = mix( vec3( .40, .365, .33 ), vec3( .74, .665, .575 ), smoothstep( .25, .8, r1 * .65 + r2 * .35 ) ); rk = mix( rk, vec3( .25, .33, .19 ) * ( .7 + n1.g * .6 ), smoothstep( .52, .72, r3 ) * .85 ); c = mix( c, rk, st ); }',
      raised ? ' c *= mix( .50, 1., vHt );' : '',
      ' { vec2 g0 = min( u0, 1. - u0 ); float ed = 1. - smoothstep( .0, .05, min( g0.x, g0.y ) ); if ( ed > 0. ) { vec3 w = texture2D( tw, ( q + 4600. ) / 9200. ).rgb; float gr = smoothstep( .015, .10, w.g - max( w.r, w.b ) ); w = mix( w, w * vec3( .60, .515, .47 ), gr ); w *= 1. + ( n2.g - .5 ) * .14 + gr * w3Can( q ) + ( n3.a - .5 ) * .16; c = mix( c, w, ed ); } }',
      ' diffuseColor.rgb = pow( max( c, 0. ), vec3( 2.2 ) );'].join('\n'));
    if (raised) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n attribute float ht; varying float vHt;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vHt = ht;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n varying float vHt;'); }
  };
  m.customProgramCacheKey = function () { return 'w3g' + (raised ? 1 : 0); }; return m;
}
function terrainFar(D, G, tex, noise) {
  var b = D.box0, R = 15900, i, j;
  function lines(a, c) { var o = [], x = a, s = 45; while (x > -R) { x -= s; s = Math.min(1100, s * 1.2); o.unshift(Math.max(-R, x)); } var n = Math.round((c - a) / 45); for (var k = 0; k <= n; k++) o.push(a + (c - a) * k / n); x = c; s = 45; while (x < R) { x += s; s = Math.min(1100, s * 1.2); o.push(Math.min(R, x)); } return o; }
  var gx = lines(b[0], b[2]), gy = lines(b[1], b[3]), nx = gx.length, ny = gy.length, P = [], N = [], I = [];
  for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var x = gx[i], y = gy[j]; P.push(x, G.at(x, y), -y); var e = 70, dx = (G.at(x + e, y) - G.at(x - e, y)) / (2 * e), dy = (G.at(x, y + e) - G.at(x, y - e)) / (2 * e), l = Math.hypot(dx, dy, 1); N.push(-dx / l, 1 / l, dy / l); }
  for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) { var cx = (gx[i] + gx[i + 1]) / 2, cy = (gy[j] + gy[j + 1]) / 2; if (cx > b[0] && cx < b[2] && cy > b[1] && cy < b[3]) continue; var a = j * nx + i; I.push(a, a + 1, a + nx + 1, a, a + nx + 1, a + nx); }
  /* 이음새 가리는 치마 */
  function lin(A, fn, v) { var q = 0; while (q < A.length - 2 && A[q + 1] < v) q++; var t = clamp((v - A[q]) / (A[q + 1] - A[q]), 0, 1); return mix(fn(A[q]), fn(A[q + 1]), t); }
  function collar(A, at2, pos) { var k0 = P.length / 3, n = A.length; for (var q = 0; q < n; q++) { var p = pos(A[q]), h = G.near(p[0], p[1]), w = at2(A[q]); P.push(p[0], Math.max(h, w) + .02, -p[1], p[0], Math.min(h, w) - 12, -p[1]); N.push(0, 1, 0, 0, 1, 0); if (q) { var z = k0 + q * 2; I.push(z - 2, z, z + 1, z - 2, z + 1, z - 1); } } }
  [b[1], b[3]].forEach(function (y) { collar(G.gx, function (x) { return lin(gx, function (v) { return G.at(v, y); }, x); }, function (x) { return [x, y]; }); }); [b[0], b[2]].forEach(function (x) { collar(G.gy, function (y) { return lin(gy, function (v) { return G.at(x, v); }, y); }, function (y) { return [x, y]; }); });
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I);
  var m = new T.MeshLambertMaterial({ side: T.DoubleSide }); m.onBeforeCompile = function (s) {
    s.uniforms.ta = { value: tex.tmid }; s.uniforms.tb = { value: tex.tfar }; s.uniforms.tn = { value: noise };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n uniform sampler2D ta, tb, tn;\n float w3Can( vec2 q ) { vec2 s = vec2( -0.990, -0.139 ) * 3.2; float a = texture2D( tn, q * .0068 ).g * .62 + texture2D( tn, q * .0171 + .37 ).g * .38, b = texture2D( tn, ( q + s ) * .0068 ).g * .62 + texture2D( tn, ( q + s ) * .0171 + .37 ).g * .38; return ( a - b ) * .95 + ( a - .5 ) * .46; }').replace('#include <map_fragment>', [
      ' vec2 q = vec2( vFogW.x, -vFogW.z ); vec2 ua = ( q + 4600. ) / 9200., ub = ( q + 16000. ) / 32000.; vec2 ga = min( ua, 1. - ua );',
      ' vec3 c = mix( texture2D( tb, ub ).rgb, texture2D( ta, ua ).rgb, smoothstep( .0, .06, min( ga.x, ga.y ) ) );',
      ' vec4 n2 = texture2D( tn, q * .031 ), n3 = texture2D( tn, q * .0043 ); float gr = smoothstep( .015, .10, c.g - max( c.r, c.b ) ); c = mix( c, c * vec3( .60, .515, .47 ), gr ); c *= mix( 1., .82, smoothstep( .45, .75, dot( c, vec3( .3, .59, .11 ) ) ) * ( 1. - gr ) ); c *= 1. + ( n2.g - .5 ) * .14 + gr * w3Can( q ) + ( n3.a - .5 ) * .16;',
      ' diffuseColor.rgb = pow( max( c, 0. ), vec3( 2.2 ) );'].join('\n')).replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal ); vec3 geometryNormal = normal; float faceDirection = 1.;');
  }; m.customProgramCacheKey = function () { return 'w3far'; };
  var me = new T.Mesh(g, m); me.matrixAutoUpdate = false; return me;
}
/* 벼가 선 논: 지면보다 반 미터쯤 올라온 판 */
function ricePads(D, G, tex, noise) {
  var P = [], N = [], H = [], I = [], hr = .52;
  function v(x, y, h, n, t) { P.push(x, G.near(x, y) + h, -y); N.push(n[0], n[1], n[2]); H.push(t); return P.length / 3 - 1; }
  function tri(a, b, c) { var A = Math.hypot(a[0] - b[0], a[1] - b[1]), B = Math.hypot(b[0] - c[0], b[1] - c[1]), C = Math.hypot(c[0] - a[0], c[1] - a[1]), M = Math.max(A, B, C); if (M > 13) { var m; if (M === A) { m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; tri(a, m, c); tri(m, b, c); } else if (M === B) { m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; tri(a, b, m); tri(a, m, c); } else { m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; tri(a, b, m); tri(m, b, c); } return; } var n = [0, 1, 0], i = v(a[0], a[1], hr, n, 1), j = v(b[0], b[1], hr, n, 1), k = v(c[0], c[1], hr, n, 1); I.push(i, j, k); }
  D.rice.forEach(function (f) {
    var p = [], i, A = 0; for (i = 0; i < f.length; i += 2) p.push(new T.Vector2(f[i], f[i + 1])); if (T.ShapeUtils.area(p) < 0) p.reverse();
    T.ShapeUtils.triangulateShape(p, []).forEach(function (t) { tri([p[t[0]].x, p[t[0]].y], [p[t[1]].x, p[t[1]].y], [p[t[2]].x, p[t[2]].y]); });
    for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], L = a.distanceTo(b), n = Math.max(1, Math.ceil(L / 12)), nn = [(b.y - a.y) / L, .25, (b.x - a.x) / L]; for (var k = 0; k < n; k++) { var x0 = mix(a.x, b.x, k / n), y0 = mix(a.y, b.y, k / n), x1 = mix(a.x, b.x, (k + 1) / n), y1 = mix(a.y, b.y, (k + 1) / n); var q = [v(x0, y0, -.2, nn, 0), v(x1, y1, -.2, nn, 0), v(x1, y1, hr, nn, .82), v(x0, y0, hr, nn, .82)]; I.push(q[0], q[1], q[2], q[0], q[2], q[3]); } }
  });
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('ht', new T.Float32BufferAttribute(H, 1)); g.setIndex(I);
  var mt = groundMat(D, tex, noise, true), m = new T.Mesh(g, mt); m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; return m;
}
/* 강물 */
function water(D, noise, sh) {
  var b = D.box0, g = new T.PlaneGeometry(b[2] - b[0], b[3] - b[1], 1, 1); g.rotateX(-Math.PI / 2); g.translate((b[0] + b[2]) / 2, D.wl, -(b[1] + b[3]) / 2);
  var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { tn: { value: noise }, tm: { value: 0 }, fogColor: { value: new T.Color() }, fogDensity: { value: 0 } },
    vertexShader: 'varying vec3 vFogW; void main(){ vec4 mvPosition = modelViewMatrix * vec4( position, 1. ); vFogW = ( modelMatrix * vec4( position, 1. ) ).xyz; gl_Position = projectionMatrix * mvPosition; }',
    fragmentShader: ['#define USE_FOG', '#define FOG_EXP2', 'uniform sampler2D tn; uniform float tm;', T.ShaderChunk.fog_pars_fragment.replace('#ifdef USE_FOG', '').replace(/#endif\s*$/, ''),
      'void main(){ vec3 V = normalize( cameraPosition - vFogW ); vec2 q = vFogW.xz; float d = length( cameraPosition - vFogW );',
      ' vec3 a = texture2D( tn, q * .017 + vec2( tm * .004, tm * .0025 ) ).rgb - .5, b = texture2D( tn, q * .061 + vec2( -tm * .009, tm * .006 ) ).rgb - .5;',
      ' float k = 1. / ( 1. + d * .0022 ); vec3 n = normalize( vec3( ( a.g * .16 + b.b * .13 ) * k, 1., ( a.b * .16 + b.g * .13 ) * k ) );',
      ' float fr = .03 + .97 * pow( 1. - clamp( dot( n, V ), 0., 1. ), 4.2 ); vec3 r = reflect( -V, n ); r.y = abs( r.y );',
      ' vec3 sky = mix( w3Haze( r ), vec3( .44, .61, .73 ), smoothstep( .02, .55, r.y ) ); vec3 deep = vec3( .165, .300, .310 );',
      ' vec3 c = mix( deep, sky, clamp( fr * 1.15, 0., 1. ) ); float s = max( dot( r, ' + f3(SUN) + ' ), 0. ); c += vec3( 1., .86, .62 ) * ( pow( s, 90. ) * .55 + pow( s, 14. ) * .10 );',
      ' gl_FragColor = vec4( w3Fog( c, vFogW ), mix( .74, .97, clamp( fr * 1.6, 0., 1. ) ) ); }'].join('\n') });
  var me = new T.Mesh(g, m); me.renderOrder = 1; me.matrixAutoUpdate = false; return me;
}
/* 하늘 */
function skyDome(noise) {
  var m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: true, fog: false, uniforms: { tn: { value: noise } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( position, 1. ); gl_Position = p.xyww; }',
    fragmentShader: ['uniform sampler2D tn; varying vec3 vD;', 'void main(){ vec3 d = normalize( vD ); float y = max( d.y, 0. ); vec3 S = ' + f3(SUN) + ';',
      ' float s = max( dot( d, S ), 0. ), sh = max( dot( normalize( vec3( d.x, 0., d.z ) ), normalize( vec3( S.x, 0., S.z ) ) ), 0. );',
      ' float s0 = max( dot( normalize( vec3( d.x, max( d.y, 0. ), d.z ) ), S ), 0. ); vec3 hz = mix( vec3( .765, .805, .830 ), vec3( .975, .890, .760 ), s0 * s0 * .92 );',
      ' vec3 zn = mix( vec3( .530, .635, .745 ), vec3( .64, .700, .750 ), sh * .7 ); vec3 c = mix( hz, zn, 1. - exp( -y * 2.9 ) );',
      ' vec2 q = d.xz / ( y + .16 ); mat2 R = mat2( .94, .34, -.34, .94 ); q = R * q; float w = texture2D( tn, q * .021 + .3 ).a;',
      ' float a = texture2D( tn, vec2( q.x * .035, q.y * .105 ) + w * .10 ).a * .6 + texture2D( tn, vec2( q.x * .11, q.y * .26 ) + w * .12 ).g * .28 + texture2D( tn, vec2( q.x * .3, q.y * .55 ) ).g * .12;',
      ' float cl = smoothstep( .30, .80, a + ( w - .5 ) * .45 ) * smoothstep( .03, .19, y ); vec3 cc = mix( vec3( .865, .890, .910 ), vec3( 1., .955, .87 ), s * .9 ); c = mix( c, cc, cl * .80 );',
      ' c += vec3( 1., .84, .58 ) * ( pow( s, 420. ) * 1.1 + pow( s, 40. ) * .22 + pow( s, 8. ) * .10 ); gl_FragColor = vec4( min( c, 1. ), 1. ); }'].join('\n') });
  var me = new T.Mesh(new T.SphereGeometry(10, 32, 20), m); me.frustumCulled = false; me.renderOrder = -10; me.matrixAutoUpdate = false; return me;
}
/* ---------------------------------------------------------------- 도형 모으기 */
function GB() { this.P = []; this.N = []; this.U = []; this.C = []; this.I = []; this.f = [0, 0, 0, 1, 0]; }
GB.prototype = {
  /* 자리: 동쪽 x, 북쪽 y, 바닥 높이 z, 각도 a. 안쪽 좌표는 (u 길이, v 너비, w 높이) */
  at: function (x, y, z, a) { this.f = [x, y, z, Math.cos(a || 0), Math.sin(a || 0)]; return this; },
  v: function (u, v, w, n, tu, tv, c) { var f = this.f; this.P.push(f[0] + u * f[3] - v * f[4], f[2] + w, -(f[1] + u * f[4] + v * f[3])); var l = Math.hypot(n[0], n[1], n[2]) || 1; this.N.push((n[0] * f[3] - n[1] * f[4]) / l, n[2] / l, -(n[0] * f[4] + n[1] * f[3]) / l); this.U.push(tu || 0, tv || 0); c = c || [1, 1, 1]; this.C.push(c[0], c[1], c[2]); return this.P.length / 3 - 1; },
  tri: function (a, b, c) { var P = this.P, N = this.N, x1 = P[b * 3] - P[a * 3], y1 = P[b * 3 + 1] - P[a * 3 + 1], z1 = P[b * 3 + 2] - P[a * 3 + 2], x2 = P[c * 3] - P[a * 3], y2 = P[c * 3 + 1] - P[a * 3 + 1], z2 = P[c * 3 + 2] - P[a * 3 + 2]; var nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; var d = nx * (N[a * 3] + N[b * 3] + N[c * 3]) + ny * (N[a * 3 + 1] + N[b * 3 + 1] + N[c * 3 + 1]) + nz * (N[a * 3 + 2] + N[b * 3 + 2] + N[c * 3 + 2]); if (d >= 0) this.I.push(a, b, c); else this.I.push(a, c, b); },
  quad: function (a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); },
  /* 네 점 평면 (법선 자동) p: [u,v,w]x4, uv: [u0,v0,u1,v1], c0 아래 색 c1 위 색 */
  face: function (p, uv, c0, c1, flip) { var a = p[0], b = p[1], d = p[3], x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = d[0] - a[0], y2 = d[1] - a[1], z2 = d[2] - a[2]; var n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; if (flip) n = [-n[0], -n[1], -n[2]]; uv = uv || [0, 0, 1, 1]; c1 = c1 || c0; this.quad(this.v(a[0], a[1], a[2], n, uv[0], uv[1], c0), this.v(b[0], b[1], b[2], n, uv[2], uv[1], c0), this.v(p[2][0], p[2][1], p[2][2], n, uv[2], uv[3], c1), this.v(d[0], d[1], d[2], n, uv[0], uv[3], c1)); },
  box: function (u0, u1, v0, v1, w0, w1, c, uv, sc, noBottom) { var s = sc || 1, c0 = c.map(function (x) { return x * .8; }); var U = uv || [0, 0, 1, 1]; var q = this; function F(p, L) { q.face(p, sc ? [0, w0 * s, L * s, w1 * s] : U, c0, c); }
    F([[u0, v0, w0], [u1, v0, w0], [u1, v0, w1], [u0, v0, w1]], u1 - u0); F([[u1, v1, w0], [u0, v1, w0], [u0, v1, w1], [u1, v1, w1]], u1 - u0); F([[u1, v0, w0], [u1, v1, w0], [u1, v1, w1], [u1, v0, w1]], v1 - v0); F([[u0, v1, w0], [u0, v0, w0], [u0, v0, w1], [u0, v1, w1]], v1 - v0);
    q.face([[u0, v0, w1], [u1, v0, w1], [u1, v1, w1], [u0, v1, w1]], sc ? [0, 0, (u1 - u0) * s, (v1 - v0) * s] : U, c); },
  cyl: function (u, v, w0, w1, r0, r1, n, c, uv, cap) { var i, a, k0 = this.P.length / 3; uv = uv || [0, 0, 1, 1]; for (i = 0; i <= n; i++) { a = i / n * 6.28319; var x = Math.cos(a), y = Math.sin(a), nz = (r0 - r1) / (w1 - w0 || 1); this.v(u + x * r0, v + y * r0, w0, [x, y, nz], mix(uv[0], uv[2], i / n), uv[1], c.map(function (q) { return q * .82; })); this.v(u + x * r1, v + y * r1, w1, [x, y, nz], mix(uv[0], uv[2], i / n), uv[3], c); } for (i = 0; i < n; i++) this.quad(k0 + i * 2, k0 + i * 2 + 2, k0 + i * 2 + 3, k0 + i * 2 + 1); if (cap) { var m = this.v(u, v, w1, [0, 0, 1], uv[0], uv[3], c); var f = this.P.length / 3; for (i = 0; i <= n; i++) { a = i / n * 6.28319; this.v(u + Math.cos(a) * r1, v + Math.sin(a) * r1, w1, [0, 0, 1], uv[0], uv[3], c); } for (i = 0; i < n; i++) this.tri(m, f + i, f + i + 1); } },
  /* 두 점 사이 막대 */
  bar: function (a, b, t, h, c, uvs) { var d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]) || 1, s = Math.hypot(d[0], d[1]) || 1e-6, n = [-d[1] / s * t / 2, d[0] / s * t / 2]; if (s < 1e-3) n = [t / 2, 0]; var o = [0, 0, h]; var A = [a[0] + n[0], a[1] + n[1], a[2]], B = [a[0] - n[0], a[1] - n[1], a[2]], C = [b[0] - n[0], b[1] - n[1], b[2]], D2 = [b[0] + n[0], b[1] + n[1], b[2]]; function up(p) { return [p[0], p[1], p[2] + h]; } var u = uvs ? [0, 0, L * uvs, h * uvs] : [.031, .021, .0312, .0212]; var c0 = c.map(function (x) { return x * .78; }); this.face([B, C, up(C), up(B)], u, c0, c); this.face([D2, A, up(A), up(D2)], u, c0, c); this.face([up(B), up(C), up(D2), up(A)], uvs ? [0, 0, L * uvs, t * uvs] : u, c); this.face([A, B, up(B), up(A)], u, c0, c); this.face([C, D2, up(D2), up(C)], u, c0, c); },
  mesh: function (mat) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); g.setIndex(this.P.length / 3 > 65535 ? new T.Uint32BufferAttribute(this.I, 1) : new T.Uint16BufferAttribute(this.I, 1)); var m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; return m; }
};

/* ---------------------------------------------------------------- 무늬 */
function texTile() { /* 기와골: 가로 8골 = 2.72m, 세로 = 2.72m */
  var S = 512, c = canvas(S, S), g = c.getContext('2d'), r = Rand(9), n = 8, w = S / n, i, j, x; g.fillStyle = '#56544f'; g.fillRect(0, 0, S, S);
  for (i = 0; i < n; i++) {
    x = i * w; var a = g.createLinearGradient(x, 0, x + w * .52, 0); a.addColorStop(0, '#2c2b29'); a.addColorStop(.28, '#827e76'); a.addColorStop(.52, '#a39e93'); a.addColorStop(.8, '#69665f'); a.addColorStop(1, '#262523'); g.fillStyle = a; g.fillRect(x, 0, w * .52, S);
    a = g.createLinearGradient(x + w * .52, 0, x + w, 0); a.addColorStop(0, '#21201f'); a.addColorStop(.5, '#524f4a'); a.addColorStop(1, '#262523'); g.fillStyle = a; g.fillRect(x + w * .52, 0, w * .48, S);
    for (j = 0; j < 9; j++) { var y = (j + .15 * (i % 2)) * S / 9, t = r(); g.fillStyle = 'rgba(20,22,24,.62)'; g.fillRect(x, y, w * .52, 3.2); g.fillStyle = 'rgba(200,206,206,.20)'; g.fillRect(x + 6, y + 3.4, w * .4, 2); g.fillStyle = t < .5 ? 'rgba(20,22,26,' + (.26 * r()) + ')' : 'rgba(196,190,170,' + (.24 * r()) + ')'; g.fillRect(x, y, w * .52, S / 9); g.fillStyle = 'rgba(12,14,16,.5)'; g.fillRect(x + w * .52, y + S / 18, w * .48, 3); }
  }
  for (i = 0; i < 900; i++) { g.fillStyle = r() < .6 ? 'rgba(190,188,170,' + r() * .16 + ')' : 'rgba(18,20,22,' + r() * .2 + ')'; g.beginPath(); g.arc(r() * S, r() * S, 1 + r() * 7, 0, 7); g.fill(); }
  return texOf(c, true, 8);
}
function texThatch() {
  var S = 512, c = canvas(S, S), g = c.getContext('2d'), r = Rand(31), i; g.fillStyle = '#7d7060'; g.fillRect(0, 0, S, S);
  for (i = 0; i < 9000; i++) { var x = r() * S, y = r() * S, l = 12 + r() * 44, t = r(); g.strokeStyle = t < .45 ? 'rgba(72,60,48,' + (.12 + r() * .25) + ')' : t < .82 ? 'rgba(164,147,122,' + (.10 + r() * .26) + ')' : 'rgba(150,146,140,' + r() * .4 + ')'; g.lineWidth = .8 + r() * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 7, y + l); g.stroke(); if (y + l > S) { g.beginPath(); g.moveTo(x, y - S); g.lineTo(x + (r() - .5) * 7, y + l - S); g.stroke(); } }
  for (i = 0; i < 4; i++) { var yy = (i + .5) * S / 4; g.strokeStyle = 'rgba(70,58,46,.42)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, yy + 2); g.bezierCurveTo(S * .3, yy + 12, S * .7, yy - 8, S, yy + 2); g.stroke(); g.strokeStyle = 'rgba(182,166,140,.75)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(S * .3, yy + 10, S * .7, yy - 10, S, yy); g.stroke(); }
  for (i = 0; i < 2; i++) { var xx = (i + .5) * S / 2; g.strokeStyle = 'rgba(216,200,170,.5)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 9, S * .3, xx - 9, S * .7, xx, S); g.stroke(); }
  return texOf(c, true, 8);
}
/* 벽 한 칸짜리 그림 모음. 가로 4칸, 세로 4줄: 0 회벽집 1 흙벽집 2 담장(이어 붙음) 3 현대식 */
function texWalls() {
  var W = 1024, H = 1024, c = canvas(W, H), g = c.getContext('2d'), r = Rand(5), i, k, R = 256;
  function noise(x, y, w, h, n, d, l) { for (var q = 0; q < n; q++) { g.fillStyle = r() < .5 ? d : l; g.globalAlpha = r() * .22; g.fillRect(x + r() * w, y + r() * h, 2 + r() * 22, 1 + r() * 7); } g.globalAlpha = 1; }
  function lattice(x, y, w, h, wood, paper) { g.fillStyle = wood; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = paper; g.fillRect(x, y, w, h); g.strokeStyle = wood; g.lineWidth = 2.6; for (var a = 1; a < 5; a++) { g.beginPath(); g.moveTo(x + w * a / 5, y); g.lineTo(x + w * a / 5, y + h); g.stroke(); } for (a = 1; a < 9; a++) { if (a === 4 || a === 5) continue; g.beginPath(); g.moveTo(x, y + h * a / 9); g.lineTo(x + w, y + h * a / 9); g.stroke(); } }
  for (k = 0; k < 2; k++) for (i = 0; i < 4; i++) {
    var x = i * R, y = k * R, wall = k ? '#ad875e' : '#dcd4c3', wood = k ? '#6b4a31' : '#6e4d36'; g.fillStyle = wall; g.fillRect(x, y, R, R); noise(x, y, R, R, 260, k ? '#8f6843' : '#c3b8a2', k ? '#dfbd92' : '#fbf7ee');
    g.fillStyle = k ? '#8d6c4d' : '#a7967e'; g.fillRect(x, y + R * .80, R, R * .2); for (var q = 0; q < 26; q++) { g.fillStyle = ['#8b8174', '#a59a88', '#746a5d', '#b5a997'][q & 3]; g.beginPath(); g.ellipse(x + r() * R, y + R * (.84 + r() * .14), 9 + r() * 10, 6 + r() * 6, r(), 0, 7); g.fill(); }
    g.fillStyle = wood; g.fillRect(x, y, R, 15); g.fillRect(x, y + R * .77, R, 9); g.fillRect(x, y, 11, R); g.fillRect(x + R - 11, y, 11, R);
    if (i === 0) { lattice(x + 52, y + 44, 68, 146, wood, '#d9cba9'); lattice(x + 134, y + 44, 68, 146, wood, '#d2c39f'); }
    if (i === 1) lattice(x + 84, y + 58, 88, 72, wood, '#d6c8a6');
    if (i === 2) { g.fillStyle = '#2c211a'; g.fillRect(x + 11, y + 20, R - 22, R * .77 - 20); g.fillStyle = 'rgba(150,108,68,.55)'; g.fillRect(x + 11, y + R * .66, R - 22, R * .11); g.fillStyle = 'rgba(214,196,160,.35)'; g.fillRect(x + 60, y + 44, 60, 112); g.fillRect(x + 136, y + 44, 60, 112); }
    if (i === 3 && !k) { g.fillStyle = wood; g.fillRect(x, y + R * .42, R, 8); }
  }
  g.fillStyle = '#a57d57'; g.fillRect(0, 512, W, R); noise(0, 512, W, R, 1500, '#7d5a3b', '#c8a57b'); for (i = 0; i < 9; i++) { g.globalAlpha = .16; g.fillStyle = i % 2 ? '#8f6843' : '#d9b688'; g.fillRect(0, 512 + i * R / 9, W, 6 + r() * 8); } for (i = 0; i < 420; i++) { var sy = Math.pow(r(), .55); g.fillStyle = ['#a8926f', '#94805f', '#b59d78', '#877456'][i & 3]; g.globalAlpha = .28 + sy * .5; g.beginPath(); g.ellipse(r() * W, 512 + R * (.44 + .54 * sy), 7 + r() * 10, 5 + r() * 5, r() - .5, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = '#d8d3c8'; g.fillRect(0, 768, W, R); noise(0, 768, W, R, 500, '#b8b2a4', '#f1ede4'); for (i = 0; i < 4; i++) { g.fillStyle = '#4b5a63'; g.fillRect(i * R + 40, 768 + 70, 176, 104); g.fillStyle = 'rgba(200,220,228,.35)'; g.fillRect(i * R + 40, 768 + 70, 176, 36); g.fillStyle = '#efeae0'; g.fillRect(i * R + 124, 768 + 70, 8, 104); }
  return texOf(c, true, 4);
}

/* ---------------------------------------------------------------- 기와지붕 · 초가지붕 */
function roofProfile(p) { return function (s) { return p.he + (p.hr - p.he) * ((1 - p.k) * s + p.k * Math.pow(s, 2.15)); }; }
/* p: hl hw 처마 반길이·반너비, hg 합각까지 반길이, sg 합각이 시작되는 비율, he hr 처마·용마루 높이, lift 추켜올림, k 휘어짐, nu ns 나눔 */
function tileRoof(G, p, tint) {
  var pr = roofProfile(p), S = 2.72, nu = p.nu || 8, ns = p.ns || 4, i, j, sg = p.sg, L = p.hr - p.he;
  function hU(s) { return s < sg ? p.hl - (p.hl - p.hg) * (s / sg) : p.hg; }
  function P(side, t, s) { /* side 0,1 긴 면(+v,-v) / 2,3 짧은 면(+u,-u) */
    var a = Math.abs(t), c = Math.pow(a, 3.6) * Math.pow(1 - s, 2.4), sw = Math.pow(a, 6) * (s > .85 ? (s - .85) / .15 : 0), u, v; if (side < 2) { u = t * hU(s); v = (side ? -1 : 1) * p.hw * (1 - s); u += Math.sign(t) * c * .34 * p.fl; v += (side ? -1 : 1) * c * .34 * p.fl; } else { u = (side === 2 ? 1 : -1) * hU(s); v = t * p.hw * (1 - s); v += Math.sign(t) * c * .34 * p.fl; u += (side === 2 ? 1 : -1) * c * .34 * p.fl; }
    return [u, v, pr(s) + c * p.lift + (side < 2 ? sw * .12 : 0)]; }
  function nrm(side, t, s) { var e = .02, a = P(side, clamp(t + e, -1, 1), s), b = P(side, clamp(t - e, -1, 1), s), c = P(side, t, Math.min(1, s + e)), d = P(side, t, Math.max(0, s - e)); var x1 = a[0] - b[0], y1 = a[1] - b[1], z1 = a[2] - b[2], x2 = c[0] - d[0], y2 = c[1] - d[1], z2 = c[2] - d[2]; var n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; return n[0] || n[1] || n[2] ? n : [0, 0, 1]; }
  function sheet(side, s0, s1, NU, NS) {
    var k0 = G.P.length / 3, arc = 0, last = null; for (j = 0; j <= NS; j++) { var s = mix(s0, s1, j / NS); var m = P(side, 0, s); if (last) arc += Math.hypot(m[side < 2 ? 1 : 0] - last[side < 2 ? 1 : 0], m[2] - last[2]); last = m; for (i = 0; i <= NU; i++) { var t = i / NU * 2 - 1; t = Math.sign(t) * Math.pow(Math.abs(t), .82); var q = P(side, t, s), sh = mix(.90, 1.04, s) * (1 - .10 * Math.pow(Math.abs(t), 8)); G.v(q[0], q[1], q[2], nrm(side, t, s), (side < 2 ? q[0] : q[1]) / S, arc / S, [tint[0] * sh, tint[1] * sh, tint[2] * sh]); } }
    for (j = 0; j < NS; j++) for (i = 0; i < NU; i++) { var a = k0 + j * (NU + 1) + i; G.quad(a, a + 1, a + NU + 2, a + NU + 1); }
  }
  if (sg > 0) { sheet(0, 0, sg, nu, Math.max(2, ns >> 1)); sheet(1, 0, sg, nu, Math.max(2, ns >> 1)); sheet(2, 0, sg, Math.max(4, nu >> 1), Math.max(2, ns >> 1)); sheet(3, 0, sg, Math.max(4, nu >> 1), Math.max(2, ns >> 1)); }
  if (sg < 1) { sheet(0, sg, 1, nu, Math.max(2, ns >> 1)); sheet(1, sg, 1, nu, Math.max(2, ns >> 1)); }
  return { P: P, pr: pr, hU: hU };
}
/* 용마루·내림마루·추녀마루 */
function ridges(G, R, p, tint, full, n) {
  var i, a, b, t = p.rt || .34, h = p.rh || .3, d = tint.map(function (x) { return x * .62; }), hg = p.hg, e = p.rl || .22;
  n = n || 6; function top(q) { return [q * (hg + .06), 0, p.hr - .08 + e * Math.pow(Math.abs(q), 2.6)]; } for (i = 0; i < n; i++) { a = top(i / n * 2 - 1); b = top((i + 1) / n * 2 - 1); G.bar(a, b, t, h, d); }
  if (!full) return; for (var su = -1; su <= 1; su += 2) for (var sv = 0; sv < 2; sv++) { var m = full > 1 ? 8 : 3; for (i = 0; i < m; i++) { a = R.P(sv, su, mix(0, 1, i / m)); b = R.P(sv, su, mix(0, 1, (i + 1) / m)); a[2] -= .05; b[2] -= .05; if (p.sg >= 0) G.bar(a, b, t * .72, h * (full > 1 ? .8 : .7), d); } }
}
function gable(G, p, pr, su, inset, c, uv) { /* 합각 삼각벽 */
  var n = [su, 0, 0], m = 5, u = su * (p.hg - inset), base = pr(p.sg) - .04, k, o = G.v(u, 0, base, n, uv[0], uv[1], c), prev = null; for (var i = -m; i <= m; i++) { var s = p.sg + (1 - p.sg) * (1 - Math.abs(i) / m), v = Math.sign(i) * p.hw * (1 - s), q = G.v(u, v, pr(s) - .1, n, uv[0], uv[1], c); if (prev !== null) G.tri(o, prev, q); prev = q; }
}
function thatchRoof(G, p, tint) { /* hl hw he hr */
  var na = p.na || 28, nr = p.nr || 6, i, j, lr = Math.max(0, p.hl - p.hw) * .92, S = 2.4, k0, e = p.edge || .34;
  function P(a, r) { var c = Math.cos(a), s = Math.sin(a), q = 1 / Math.pow(Math.pow(Math.abs(c), 3) + Math.pow(Math.abs(s), 3), 1 / 3), cu = c * q, sv = s * q; var u = Math.sign(c) * lr * Math.min(1, Math.abs(c) * 3.2) + cu * (p.hl - lr) * r, v = sv * p.hw * r; if (Math.abs(c) * 3.2 < 1) u = c * 3.2 * lr + cu * (p.hl - lr) * r; return [u, v, p.he + (p.hr - p.he) * (1 - .82 * Math.pow(r, 1.75) - .18 * Math.pow(r, 7)) + (p.wob ? Math.sin(a * 5 + p.wob) * .03 * r : 0)]; }
  function nr3(a, r) { var d = .03, x = P(a + d, r), y = P(a - d, r), z = P(a, Math.min(1, r + d)), w = P(a, Math.max(.02, r - d)); var x1 = x[0] - y[0], y1 = x[1] - y[1], z1 = x[2] - y[2], x2 = z[0] - w[0], y2 = z[1] - w[1], z2 = z[2] - w[2], n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; return n[2] ? n : [0, 0, 1]; }
  k0 = G.P.length / 3; var per = 0, lp = null, cum = []; for (i = 0; i <= na; i++) { var o = P(i / na * 6.28319, 1); if (lp) per += Math.hypot(o[0] - lp[0], o[1] - lp[1]); cum.push(per); lp = o; }
  for (j = 0; j <= nr; j++) { var r = Math.pow(j / nr, .9); for (i = 0; i <= na; i++) { var a = i / na * 6.28319, q = P(a, r), sh = mix(1.06, .94, r); G.v(q[0], q[1], q[2], j ? nr3(a, r) : [0, 0, 1], cum[i] / S, -r * p.hw * 1.12 / S, tint.map(function (x) { return x * sh; })); } }
  for (j = 0; j < nr; j++) for (i = 0; i < na; i++) { var b = k0 + j * (na + 1) + i; G.quad(b, b + 1, b + na + 2, b + na + 1); }
  k0 = G.P.length / 3; for (i = 0; i <= na; i++) { a = i / na * 6.28319; q = P(a, 1); var nn = nr3(a, 1); nn = [nn[0], nn[1], .12]; G.v(q[0], q[1], q[2], nn, cum[i] / S, .1, tint.map(function (x) { return x * .86; })); G.v(q[0] * .955, q[1] * .94, q[2] - e, nn, cum[i] / S, .3, tint.map(function (x) { return x * .46; })); } for (i = 0; i < na; i++) G.quad(k0 + i * 2, k0 + i * 2 + 2, k0 + i * 2 + 3, k0 + i * 2 + 1);
}
function wallsOf(G, hl, hw, z0, z1, row, rnd, cM) { /* 칸으로 나눈 벽 */
  function side(a, b) { var L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.3)); for (var i = 0; i < n; i++) { var p = [mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)], q = [mix(a[0], b[0], (i + 1) / n), mix(a[1], b[1], (i + 1) / n)], t = Math.floor(rnd() * 4), e = .004, v0 = 1 - (row + 1) / 4 + e, v1 = 1 - row / 4 - e; var c0 = [.86 * cM, .84 * cM, .8 * cM], c1 = [.60 * cM, .58 * cM, .56 * cM]; G.face([[p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1]], [t / 4 + e, v0, (t + 1) / 4 - e, v1], c0, c1); } }
  side([-hl, -hw], [hl, -hw]); side([hl, -hw], [hl, hw]); side([hl, hw], [-hl, hw]); side([-hl, hw], [-hl, -hw]);
}
function village(D, G, mats) {
  var tile = new GB(), that = new GB(), wall = new GB(), r = Rand(20260924);
  D.bld.forEach(function (b, i) {
    var x = b[0], y = b[1], a = b[2], L = Math.max(b[3], 3), W = Math.max(b[4], 2.6), ty = b[5], hl = L / 2 + .25, hw = W / 2 + .25, z = Math.min(G.near(x, y), G.near(x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2), G.near(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2)) + .02, big = W > 7.4 || L > 17, t = r();
    var ov = Math.min(1.05, W * .16), base = ty === 0 && big ? .55 : .22;
    wall.at(x, y, z, a); tile.at(x, y, z, a); that.at(x, y, z, a);
    if (ty === 2) { var h = 3.0, pm = { hl: hl, hw: hw, he: h, hr: h + W * .17 + .3, k: .06, fl: 0, lift: 0, sg: 0, hg: hl, nu: 6, ns: 2, rt: .2, rh: .1, rl: 0 }, Rm = tileRoof(tile, pm, [.74, .72, .68]); ridges(tile, Rm, pm, [.7, .68, .64], 0, 2); wallsOf(wall, hl - .5, hw - .5, -.8, h + .25, 0, r, .96); gable(wall, pm, Rm.pr, 1, .5, [.86, .82, .74], [.93, .74]); gable(wall, pm, Rm.pr, -1, .5, [.86, .82, .74], [.93, .74]); return; }
    wall.box(-hl + ov * .45, hl - ov * .45, -hw + ov * .45, hw - ov * .45, -.8, base, [.80, .74, .66], [.02, .27, .22, .33]);
    if (ty === 1) { var he = 2.15 + W * .02, hr = he + W * .27 + .25; wallsOf(wall, hl - ov, hw - ov, base, he + .25, 1, r, 1); t = mix(.86, 1.1, t); thatchRoof(that, { hl: hl, hw: hw, he: he, hr: hr, na: L > 6 ? 28 : 20, nr: 5, wob: i }, [t, t * mix(.96, 1, r()), t * mix(.88, .98, r())]); }
    else { var he2 = 2.35 + base + W * .035, hr2 = he2 + W * .33 + .15, gt = L < 6.4 || W < 3.6; wallsOf(wall, hl - ov, hw - ov, base, he2 + .3, 0, r, 1.02); t = mix(.72, 1.0, t); var tint = [t, t * mix(.96, 1, r()), t * mix(.90, .99, r())]; var hip = !gt && r() < .16;
      var p = { hl: hl, hw: hw, he: he2, hr: hr2, k: .52, fl: gt ? .5 : 1, lift: gt ? .16 : mix(.32, .5, r()), sg: gt ? 0 : hip ? 1 : .44, hg: gt ? hl : hip ? Math.max(.4, hl - hw * .96) : hl - hw * .46, nu: gt ? 4 : 8, ns: 4, rt: .32, rh: big ? .34 : .24, rl: .2 }; var R = tileRoof(tile, p, tint); ridges(tile, R, p, tint, gt ? 0 : 1, 4); if (!hip) { gable(wall, p, R.pr, 1, .3, [.95, .92, .86], [.93, .74]); gable(wall, p, R.pr, -1, .3, [.95, .92, .86], [.93, .74]); } }
  });
  /* 담장 */
  D.walls.forEach(function (w) { for (var i = 0; i + 3 < w.length; i += 2) clayWall(wall, tile, G, [w[i], w[i + 1]], [w[i + 2], w[i + 3]], 1.35, .42, .8); });
  return [tile, that, wall];
}
function clayWall(W, C, G, a, b, h, t, cw, hz) {
  var L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .4) return; var n = Math.max(1, Math.ceil(L / 7)), an = Math.atan2(b[1] - a[1], b[0] - a[0]); for (var k = 0; k < n; k++) { var x0 = mix(a[0], b[0], k / n), y0 = mix(a[1], b[1], k / n), x1 = mix(a[0], b[0], (k + 1) / n), y1 = mix(a[1], b[1], (k + 1) / n), l = L / n + .06, z0 = hz !== undefined ? hz : G.near(x0, y0), z1 = hz !== undefined ? hz : G.near(x1, y1), z = Math.min(z0, z1); W.at((x0 + x1) / 2, (y0 + y1) / 2, z, an); C.f = W.f; var o = (x0 * .37 + y0 * .21) % 1, U = [o, .256, o + l / 8, .494]; var c0 = [.86, .80, .74], c1 = [1, .97, .92]; W.face([[-l / 2, -t / 2, -.5], [l / 2, -t / 2, -.5], [l / 2, -t / 2, h], [-l / 2, -t / 2, h]], U, c0, c1); W.face([[l / 2, t / 2, -.5], [-l / 2, t / 2, -.5], [-l / 2, t / 2, h], [l / 2, t / 2, h]], U, c0, c1);
    if (k === 0) W.face([[-l / 2, t / 2, -.5], [-l / 2, -t / 2, -.5], [-l / 2, -t / 2, h], [-l / 2, t / 2, h]], [o, .256, o + .05, .494], c0, c1); if (k === n - 1) W.face([[l / 2, -t / 2, -.5], [l / 2, t / 2, -.5], [l / 2, t / 2, h], [l / 2, -t / 2, h]], [o, .256, o + .05, .494], c0, c1);
    var g = [.80, .77, .72], d = [.52, .50, .47]; C.face([[-l / 2, -cw / 2, h - .04], [l / 2, -cw / 2, h - .04], [l / 2, 0, h + .24], [-l / 2, 0, h + .24]], [o, 0, o + l / 2.72, .2], d, g); C.face([[l / 2, cw / 2, h - .04], [-l / 2, cw / 2, h - .04], [-l / 2, 0, h + .24], [l / 2, 0, h + .24]], [o, 0, o + l / 2.72, .2], d, g); C.bar([-l / 2, 0, h + .2], [l / 2, 0, h + .2], .16, .1, [.55, .53, .50]); }
}

/* ---------------------------------------------------------------- 나무 */
function texLeaf() {
  var S = 256, c = canvas(S, S), g = c.getContext('2d'), r = Rand(17), i; g.clearRect(0, 0, S, S); var y0 = 0, H = 224; for (i = 0; i < 620; i++) { var a = r() * 6.283, d = Math.pow(r(), .62) * 104, x = S / 2 + Math.cos(a) * d * 1.12, y = H / 2 + Math.sin(a) * d * .98, l = r(), s = 6 + r() * 9; g.save(); g.translate(x, y); g.rotate(r() * 6.28); var v = 140 + l * 110 - d * .22; g.fillStyle = 'rgb(' + (v | 0) + ',' + (v | 0) + ',' + ((v * .92) | 0) + ')'; g.beginPath(); g.ellipse(0, 0, s, s * .46, 0, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = '#d8d8d8'; g.fillRect(0, 232, S / 2, 24); g.fillStyle = '#b8b8b8'; g.fillRect(S / 2, 232, S / 2, 24); return texOf(c, false, 2);
}
function lumpy(det, seed, amp, low) { var g = new T.IcosahedronGeometry(1, det), p = g.attributes.position, n = p.count, i, C = new Float32Array(n * 3), N = new Float32Array(n * 3), v = new T.Vector3(); function f(x, y, z) { return Math.sin(x * 2.7 + seed) * Math.sin(y * 3.1 + seed * 1.7) * Math.sin(z * 2.9 + seed * .6) + .5 * Math.sin(x * 5.3 + seed * 2.1) * Math.sin(z * 5.9 + seed) ; } for (i = 0; i < n; i++) { v.fromBufferAttribute(p, i); var k = 1 + amp * f(v.x, v.y, v.z); N[i * 3] = v.x; N[i * 3 + 1] = v.y * 1.15 + .25; N[i * 3 + 2] = v.z; var e = .02, dx = f(v.x + e, v.y, v.z) - f(v.x - e, v.y, v.z), dy = f(v.x, v.y + e, v.z) - f(v.x, v.y - e, v.z), dz = f(v.x, v.y, v.z + e) - f(v.x, v.y, v.z - e); N[i * 3] -= dx / (2 * e) * amp * .8; N[i * 3 + 1] -= dy / (2 * e) * amp * .8; N[i * 3 + 2] -= dz / (2 * e) * amp * .8; var y = v.y < low ? low + (v.y - low) * .25 : v.y; p.setXYZ(i, v.x * k, y * k, v.z * k); var s = mix(.60, 1.03, ss(-.75, .8, v.y)) * (1 + .28 * f(v.x * 1.3, v.y * 1.3, v.z * 1.3)); C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = s; } g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); return g; }
/* 잎 다발 카드로 만든 나무. 높이 1, 밑동 원점 */
function cardTree(o) {
  var P = [], N = [], U = [], C = [], I = [], r = Rand(o.seed), i, j, k; function V(p, n, u, v, c) { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); U.push(u, v); C.push(c[0], c[1], c[2]); return P.length / 3 - 1; }
  var bark = o.bark || [.36, .29, .23]; function limb(a, b, r0, r1) { var d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), x = new T.Vector3(1, 0, 0).cross(d); if (x.length() < .1) x.set(0, 0, 1).cross(d); x.normalize(); var y = d.clone().cross(x), k0 = P.length / 3, n = 5; for (var q = 0; q <= n; q++) { var t = q / n * 6.283, c = Math.cos(t), s = Math.sin(t), nn = [x.x * c + y.x * s, x.y * c + y.y * s, x.z * c + y.z * s]; V([a[0] + nn[0] * r0, a[1] + nn[1] * r0, a[2] + nn[2] * r0], nn, .2, .045, bark); V([b[0] + nn[0] * r1, b[1] + nn[1] * r1, b[2] + nn[2] * r1], nn, .2, .045, bark); } for (q = 0; q < n; q++) { var z = k0 + q * 2; I.push(z, z + 1, z + 3, z, z + 3, z + 2); } }
  limb([0, -.04, 0], [o.lean || 0, o.trunk, 0], o.tr, o.tr * .62); o.lobes.forEach(function (l) { limb([o.lean || 0, o.trunk * .92, 0], [l[0] * .7, l[1], l[2] * .7], o.tr * .5, o.tr * .2); });
  o.lobes.forEach(function (l, li) { /* 속을 채우는 어두운 덩어리 */
    var g = lumpy(o.cards > 40 ? 1 : 0, li + o.seed, .16, -2), p = g.attributes.position, k0 = P.length / 3; for (i = 0; i < p.count; i++) { var q = [l[0] + p.getX(i) * l[3] * .80, l[1] + p.getY(i) * l[4] * .80, l[2] + p.getZ(i) * l[3] * .80], h = ss(o.y0, o.y1, q[1]); V(q, [p.getX(i), p.getY(i) * 1.1 + .2, p.getZ(i)], .8, .045, [mix(.30, .74, h), mix(.30, .74, h), mix(.30, .70, h)]); } for (i = 0; i < p.count; i += 3) I.push(k0 + i, k0 + i + 1, k0 + i + 2);
    var n = Math.round(o.cards * l[5]); for (k = 0; k < n; k++) { var a = k * 2.39996 + li, y = 1 - 2 * (k + .5) / n, rr = Math.sqrt(1 - y * y), d = [Math.cos(a) * rr, y, Math.sin(a) * rr]; var R = mix(.80, 1.04, r()), c = [l[0] + d[0] * l[3] * R, l[1] + d[1] * l[4] * R, l[2] + d[2] * l[3] * R]; var s = o.cs * mix(.75, 1.25, r()); var fz = new T.Vector3(d[0] + (r() - .5) * 1.1, d[1] + (r() - .5) * 1.1, d[2] + (r() - .5) * 1.1).normalize(), up = new T.Vector3(r() - .5, r() - .5, r() - .5), ax = up.cross(fz).normalize(), ay = fz.clone().cross(ax); var nn = [d[0] * .9 + c[0] * .5, d[1] * .9 + .30, d[2] * .9 + c[2] * .5], h2 = ss(o.y0, o.y1, c[1]), sh = mix(.46, 1.10, h2) * mix(.80, 1.18, r()) * mix(.78, 1, ss(-.6, .5, d[1])), cc = [sh * mix(.94, 1.10, r()), sh, sh * mix(.82, 1, r())]; k0 = P.length / 3; for (j = 0; j < 4; j++) { var sx = (j === 0 || j === 3 ? -1 : 1) * s, sy = (j < 2 ? -1 : 1) * s; V([c[0] + ax.x * sx + ay.x * sy, c[1] + ax.y * sx + ay.y * sy, c[2] + ax.z * sx + ay.z * sy], nn, sx < 0 ? .02 : .98, sy < 0 ? .13 : .99, cc); } I.push(k0, k0 + 1, k0 + 2, k0, k0 + 2, k0 + 3); }
  });
  var G2 = new T.BufferGeometry(); G2.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G2.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G2.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); G2.setAttribute('color', new T.Float32BufferAttribute(C, 3)); G2.setIndex(I); return G2;
}
/* ---------------------------------------------------------------- 하회교회 (드론 영상으로 잰 치수) */
var hx = function (s, k) { k = k || 1; return [1, 3, 5].map(function (i) { return Math.pow(parseInt(s.substr(i, 2), 16) / 255, 2.2) * k; }); };
var CH = { x: .14, y: -.63, z: -.28, a: -12.1 * DEG };
function texChurch() {
  var S = 1024, c = canvas(S, S), g = c.getContext('2d'), r = Rand(77), i, j;
  function blot(x, y, w, h, n, cols, al, sz) { for (var q = 0; q < n; q++) { g.globalAlpha = r() * al; g.fillStyle = cols[(r() * cols.length) | 0]; g.beginPath(); g.ellipse(x + r() * w, y + r() * h, sz * (.4 + r()), sz * (.2 + r() * .5), r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; }
  function lat(x, y, w, h, nx, wood, paper, dark) { g.fillStyle = wood; g.fillRect(x, y, w, h); var b = 7; g.fillStyle = paper; g.fillRect(x + b, y + b, w - 2 * b, h - 2 * b); var a = g.createLinearGradient(0, y, 0, y + h); a.addColorStop(0, 'rgba(30,18,10,.55)'); a.addColorStop(.5, 'rgba(30,18,10,.12)'); g.fillStyle = a; g.fillRect(x + b, y + b, w - 2 * b, h - 2 * b); g.fillStyle = wood; for (var k = 1; k < nx; k++) g.fillRect(x + b + (w - 2 * b) * k / nx - 1.4, y + b, 2.8, h - 2 * b); var ny = Math.round((h - 2 * b) / 10); for (k = 1; k < ny; k++) { var t = k / ny; if ((t > .2 && t < .42) || (t > .58 && t < .8)) continue; g.fillRect(x + b, y + b + (h - 2 * b) * t - 1.2, w - 2 * b, 2.4); } if (dark) { g.fillStyle = 'rgba(16,10,8,' + dark + ')'; g.fillRect(x + b, y + b, w - 2 * b, h - 2 * b); } }
  var WH = '#e9e2d4', CR = '#e2bf86', MA = '#4c2521', PA = '#cdbc86';
  /* 정면 7.0 x 3.3m */
  g.fillStyle = WH; g.fillRect(0, 0, 1024, 480); blot(0, 0, 1024, 480, 260, ['#d9d2c2', '#fffaf0', '#cfc6b4'], .16, 26); g.fillStyle = 'rgba(120,96,70,.16)'; g.fillRect(0, 452, 1024, 28);
  g.fillStyle = CR; g.fillRect(0, 300, 1024, 18); g.fillStyle = 'rgba(90,60,30,.35)'; g.fillRect(0, 317, 1024, 3); g.fillStyle = CR; [[0, 62], [320, 54], [650, 54], [962, 62]].forEach(function (q) { g.fillRect(q[0], 0, q[1], 480); });
  lat(120, 112, 78, 186, 5, MA, PA); lat(194, 112, 78, 186, 5, MA, PA); lat(752, 112, 78, 186, 5, MA, PA); lat(826, 112, 78, 186, 5, MA, PA);
  g.fillStyle = MA; g.fillRect(384, 100, 256, 380); lat(394, 108, 236, 76, 12, MA, PA); lat(394, 196, 112, 180, 6, MA, PA); g.fillStyle = '#4a2320'; g.fillRect(400, 386, 100, 86); g.fillStyle = '#1c1210'; g.fillRect(512, 196, 118, 278); g.fillStyle = 'rgba(190,120,60,.25)'; g.fillRect(530, 250, 60, 150); g.fillStyle = 'rgba(230,200,150,.16)'; g.fillRect(512, 430, 118, 44);
  /* 옆면 한 칸 2.2 x 3.3m */
  g.save(); g.translate(0, 480); g.fillStyle = WH; g.fillRect(0, 0, 320, 480); blot(0, 0, 320, 480, 90, ['#d9d2c2', '#fffaf0'], .16, 24); g.fillStyle = CR; g.fillRect(0, 300, 320, 18); g.fillStyle = 'rgba(90,60,30,.35)'; g.fillRect(0, 317, 320, 3); g.fillStyle = CR; g.fillRect(0, 0, 26, 480); g.fillRect(294, 0, 26, 480); lat(52, 96, 72, 200, 5, MA, '#a8a05c'); lat(124, 96, 72, 200, 5, MA, PA, .55); lat(196, 96, 72, 200, 5, MA, '#a8a05c'); g.fillStyle = 'rgba(120,96,70,.16)'; g.fillRect(0, 452, 320, 28); g.restore();
  /* 흙벽 한 칸 (사택) */
  g.save(); g.translate(320, 480); g.fillStyle = '#a8623d'; g.fillRect(0, 0, 320, 256); blot(0, 0, 320, 256, 200, ['#8f4b2a', '#d08a5c', '#c27a4c'], .26, 24); g.fillStyle = '#e9e4d6'; g.fillRect(40, 56, 66, 178); g.strokeStyle = '#4a3a2c'; g.lineWidth = 2; for (i = 1; i < 5; i++) { g.beginPath(); g.moveTo(40 + 66 * i / 5, 56); g.lineTo(40 + 66 * i / 5, 234); g.stroke(); } for (i = 1; i < 14; i++) { if (i > 4 && i < 8) continue; g.beginPath(); g.moveTo(40, 56 + 178 * i / 14); g.lineTo(106, 56 + 178 * i / 14); g.stroke(); } g.strokeRect(40, 56, 66, 178); g.fillStyle = '#efebe0'; g.fillRect(190, 80, 84, 74); g.fillStyle = '#5c6a70'; g.fillRect(198, 88, 32, 58); g.fillRect(234, 88, 32, 58); g.restore();
  /* 표지석 */
  g.save(); g.translate(640, 480); g.fillStyle = '#9b958c'; g.fillRect(0, 0, 384, 256); blot(0, 0, 384, 256, 900, ['#c3bdb2', '#77726a', '#b0a79a', '#8d867b'], .5, 7); g.fillStyle = '#25282a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 84px "Gowun Batang","Nanum Myeongjo","AppleMyungjo",Batang,serif'; g.fillText('하회교회', 192, 124); g.font = '600 24px "Nanum Myeongjo","AppleMyungjo",Batang,serif'; g.fillText('대한예수교장로회', 192, 60); g.restore();
  /* 현판 */
  g.save(); g.translate(320, 736); g.fillStyle = '#2a1712'; g.fillRect(0, 0, 320, 80); g.strokeStyle = '#6b3b2c'; g.lineWidth = 6; g.strokeRect(4, 4, 312, 72); g.fillStyle = '#f1ead8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 46px "Gowun Batang","Nanum Myeongjo","AppleMyungjo",Batang,serif'; g.fillText('하회예배당', 160, 43); g.restore();
  /* 걸개 */
  g.save(); g.translate(320, 820); g.fillStyle = '#f5f1ea'; g.fillRect(0, 0, 384, 96); blot(20, 14, 90, 70, 26, ['#d9849a', '#7fa06a', '#c96a86'], .7, 9); blot(130, 24, 230, 50, 60, ['#8f5f7c', '#c88aa0', '#6e6a72'], .35, 6); g.restore();
  /* 회벽 민무늬, 돌쌓기 */
  g.save(); g.translate(720, 740); g.fillStyle = WH; g.fillRect(0, 0, 304, 130); blot(0, 0, 304, 130, 120, ['#d6cdbb', '#fffaf0', '#c9bea9'], .22, 16); g.restore();
  g.save(); g.translate(320, 924); g.fillStyle = '#5f5447'; g.fillRect(0, 0, 704, 100); for (i = 0; i < 26; i++) for (j = 0; j < 3; j++) { g.fillStyle = ['#9d8f7c', '#867a6a', '#b1a28d', '#77705f', '#a08a70'][(r() * 5) | 0]; g.beginPath(); g.ellipse(i * 27.5 + (j % 2) * 13 + r() * 5, 17 + j * 33, 13 + r() * 3, 14 + r() * 3, r() * .5, 0, 7); g.fill(); } g.restore();
  return texOf(c, false, 8);
}
function UVR(x, y, w, h) { var e = 1.5; return [(x + e) / 1024, 1 - (y + h - e) / 1024, (x + w - e) / 1024, 1 - (y + e) / 1024]; }
var A_FRONT = UVR(0, 0, 1024, 480), A_SIDE = UVR(0, 480, 320, 480), A_MUD = UVR(320, 480, 320, 256), A_STONE = UVR(640, 480, 384, 256), A_SIGN = UVR(320, 736, 320, 80), A_BAN = UVR(320, 820, 384, 96), A_PLAS = UVR(720, 740, 304, 130), A_ROCK = UVR(320, 924, 704, 100);
function texBrick() {
  var S = 512, c = canvas(S, S), g = c.getContext('2d'), r = Rand(3), n = 20, m = 8, h = S / n, w = S / m; g.fillStyle = '#aaa596'; g.fillRect(0, 0, S, S); for (var j = 0; j < n; j++) for (var i = -1; i <= m; i++) { var v = r(), x = i * w + (j % 2) * w / 2, t = 92 + v * 44; if (i === m) continue; g.fillStyle = 'rgb(' + (t | 0) + ',' + ((t * 1.0) | 0) + ',' + ((t * .97) | 0) + ')'; g.fillRect(x + 2.5, j * h + 3, w - 5, h - 6.5); g.fillStyle = 'rgba(255,255,250,' + (r() * .14) + ')'; g.fillRect(x + 2.5, j * h + 3, w - 5, 4); if (i === -1) { g.fillStyle = 'rgb(' + (t | 0) + ',' + (t | 0) + ',' + ((t * .97) | 0) + ')'; g.fillRect(x + m * w + 2.5, j * h + 3, w - 5, h - 6.5); } } return texOf(c, true, 8);
}
/* 둥근 기왓골을 실제 모양으로 */
function tileRows(G, R, p, tint) {
  var S = 2.72, d = .34, r0 = .088; for (var side = 0; side < 4; side++) { var half = side < 2 ? p.hl : p.hw, n = Math.floor((half - .06) / d); for (var i = -n - 1; i <= n; i++) { var q = (i + .26) * d; if (Math.abs(q) > half - .1) continue; var aq = Math.abs(q), se = side < 2 ? (aq < p.hg ? .992 : (p.hl - aq) / (p.hl - p.hg) * p.sg) : Math.min(p.sg, 1 - aq / p.hw); if (se < .04) continue; var m = Math.max(2, Math.round(se * 9)), k0 = G.P.length / 3, arc = 0, last = null; for (var j = 0; j <= m; j++) { var s = se * j / m, hu = side < 2 ? R.hU(s) : p.hw * (1 - s), t = clamp(q / hu, -1, 1), a = R.P(side, t, s), b = R.P(side, t, Math.min(1, s + .02)), e = R.P(side, t, Math.max(0, s - .02)); var T0 = [b[0] - e[0], b[1] - e[1], b[2] - e[2]], ax = side < 2 ? [1, 0, 0] : [0, 1, 0], N0 = [T0[1] * ax[2] - T0[2] * ax[1], T0[2] * ax[0] - T0[0] * ax[2], T0[0] * ax[1] - T0[1] * ax[0]], l = Math.hypot(N0[0], N0[1], N0[2]) || 1; if (N0[2] < 0) l = -l; N0 = N0.map(function (v) { return v / l; }); if (last) arc += Math.hypot(a[0] - last[0], a[1] - last[1], a[2] - last[2]); last = a; for (var u = 0; u <= 4; u++) { var w = (u / 4 - .5) * Math.PI, cs = Math.cos(w), sn = Math.sin(w), sh = mix(.8, 1.08, cs) * mix(.93, 1.03, s); G.v(a[0] + ax[0] * sn * r0 + N0[0] * cs * r0, a[1] + ax[1] * sn * r0 + N0[1] * cs * r0, a[2] + ax[2] * sn * r0 + N0[2] * cs * r0, [ax[0] * sn + N0[0] * cs, ax[1] * sn + N0[1] * cs, ax[2] * sn + N0[2] * cs], (i + .06 + u * .1) * d / S, arc / S, [tint[0] * sh, tint[1] * sh, tint[2] * sh]); } }
    for (j = 0; j < m; j++) for (u = 0; u < 4; u++) { var z = k0 + j * 5 + u; G.quad(z, z + 1, z + 6, z + 5); } } }
}
function eaves(Pl, R, p, wl, ww, zt, o) { /* 서까래, 흰 처마, 와구토 */
  var OC = hx('#d8973f'), OD = hx('#b97a30'), WT = hx('#cfc7b6'), side, i, t; for (side = 0; side < 4; side++) {
    var half = side < 2 ? p.hl : p.hw, inn = side < 2 ? wl : ww, sg = side % 2 ? -1 : 1; var I = function (t) { return side < 2 ? [t * inn, sg * ww, zt] : [sg * wl, t * inn, zt]; };
    var N = side < 2 ? 14 : 10, k0 = Pl.P.length / 3; for (i = 0; i <= N; i++) { t = i / N * 2 - 1; var a = R.P(side, t, 0), b = I(t); Pl.v(a[0] * .985, a[1] * .985, a[2] - .07, [0, 0, -1], 0, 0, hx('#e8dcc2', .9)); Pl.v(b[0], b[1], b[2], [0, 0, -1], 0, 0, hx('#e2d3b2', .6)); } for (i = 0; i < N; i++) Pl.quad(k0 + i * 2, k0 + i * 2 + 2, k0 + i * 2 + 3, k0 + i * 2 + 1);
    for (i = 0; i < N; i++) { var a0 = R.P(side, i / N * 2 - 1, 0), a1 = R.P(side, (i + 1) / N * 2 - 1, 0); a0[2] -= .13; a1[2] -= .13; Pl.bar([a0[0] * .99, a0[1] * .99, a0[2]], [a1[0] * .99, a1[1] * .99, a1[2]], .06, .1, WT); }
    var n = Math.round(half * 2 / (o.raf || .46)); for (i = 0; i <= n; i++) { t = i / n * 2 - 1; t *= .985; a = R.P(side, t, 0); b = I(t); var e = [mix(b[0], a[0], .93), mix(b[1], a[1], .93), a[2] - .26]; Pl.bar([b[0], b[1], b[2] - .14], e, .085, .11, i % 2 ? OC : OD); }
    if (o.dots) { var m = Math.floor((half - .06) / .34); for (i = -m - 1; i <= m; i++) { var q = (i + .26) * .34; if (Math.abs(q) > half - .1) continue; a = R.P(side, clamp(q / half, -1, 1), 0); var nn = side < 2 ? [0, sg, -.1] : [sg, 0, -.1], f = Pl.P.length / 3, ct = [a[0] + (side < 2 ? 0 : sg * .03), a[1] + (side < 2 ? sg * .03 : 0), a[2] + .015]; Pl.v(ct[0], ct[1], ct[2], nn, 0, 0, WT); for (var k = 0; k <= 7; k++) { var w = k / 7 * 6.283, x = Math.cos(w) * .088, z = Math.sin(w) * .088; Pl.v(ct[0] + (side < 2 ? x : 0), ct[1] + (side < 2 ? 0 : x), ct[2] + z, nn, 0, 0, WT); } for (k = 0; k < 7; k++) Pl.tri(f, f + 1 + k, f + 2 + k); } }
  }
}
function church(D, G, lite) {
  var tile = new GB(), that = new GB(), at = new GB(), pl = new GB(), br = new GB(), wl = new GB(), r = Rand(1921), Z = CH.z, i, j, k; function all(x, y, z, a) { [tile, that, at, pl, br, wl].forEach(function (q) { q.at(x, y, z, a); }); }
  /* 예배당 */
  all(CH.x, CH.y, Z, CH.a); var P = { hl: 7.86, hw: 5.72, he: 3.60, hr: 6.52, k: .50, fl: .5, lift: .62, sg: .455, hg: 5.42, nu: 18, ns: 8, rt: .32, rh: .34, rl: .30 }, tint = [.84, .84, .84], R = tileRoof(tile, P, tint); if (!lite) tileRows(tile, R, P, tint); ridges(tile, R, P, [1.36, 1.32, 1.25], 2, 10); eaves(pl, R, P, 5.5, 3.5, 3.86, { dots: true });
  var z0 = .36, z1 = 3.66, W2 = [.92, .92, .92], W1 = [.62, .60, .58], WHT = [1, 1, 1];
  at.face([[-5.5, 3.5, z0], [-5.5, -3.5, z0], [-5.5, -3.5, z1], [-5.5, 3.5, z1]], A_FRONT, WHT, W2); for (i = 0; i < 5; i++) { var u0 = -5.5 + i * 2.2; at.face([[u0, -3.5, z0], [u0 + 2.2, -3.5, z0], [u0 + 2.2, -3.5, z1], [u0, -3.5, z1]], A_SIDE, WHT, W2); at.face([[u0 + 2.2, 3.5, z0], [u0, 3.5, z0], [u0, 3.5, z1], [u0 + 2.2, 3.5, z1]], A_SIDE, WHT, W2); } for (i = 0; i < 3; i++) { var v0 = -3.5 + i * 7 / 3; at.face([[5.5, v0, z0], [5.5, v0 + 7 / 3, z0], [5.5, v0 + 7 / 3, z1], [5.5, v0, z1]], A_PLAS, WHT, W2); }
  at.face([[-5.5, -3.5, z1], [5.5, -3.5, z1], [5.5, -3.5, z1 + .5], [-5.5, -3.5, z1 + .5]], A_PLAS, W2, W1); at.face([[5.5, 3.5, z1], [-5.5, 3.5, z1], [-5.5, 3.5, z1 + .5], [5.5, 3.5, z1 + .5]], A_PLAS, W2, W1); at.face([[-5.5, 3.5, z1], [-5.5, -3.5, z1], [-5.5, -3.5, z1 + .5], [-5.5, 3.5, z1 + .5]], A_PLAS, W2, W1);
  var CRM = hx('#e2bf86'), CR2 = hx('#dcbd85'); function post(u, v, w) { pl.box(u - w / 2, u + w / 2, v - w / 2, v + w / 2, z0, z1 + .16, CRM); pl.box(u - w * .8, u + w * .8, v - w * .8, v + w * .8, z1 - .02, z1 + .2, hx('#e4dccb')); } [3.42, 1.27, -1.2, -3.42].forEach(function (v) { post(-5.52, v, .32); }); for (i = 1; i <= 5; i++) { post(-5.5 + i * 2.2, 3.5, .26); post(-5.5 + i * 2.2, -3.5, .26); }
  pl.box(-5.6, -5.46, -3.4, 3.4, z0 + 1.10, z0 + 1.22, CRM);
  /* 현판, 열린 문, 창틀 */
  at.face([[-5.74, .86, 3.02], [-5.74, -.84, 3.02], [-5.66, -.84, 3.40], [-5.66, .86, 3.40]], A_SIGN, WHT); pl.box(-5.72, -5.5, -.85, .87, 3.0, 3.42, hx('#2a1712')); var MR = hx('#472420'); pl.box(-6.36, -5.56, -.98, -.93, .42, 2.44, MR); pl.box(-6.29, -5.63, -.985, -.925, 1.0, 2.36, hx('#cfc08a')); [[1.5, 3.02], [-1.52, -3.04]].forEach(function (q) { pl.box(-5.58, -5.5, Math.min(q[0], q[1]) + .05, Math.max(q[0], q[1]) - .05, 2.86, 2.93, MR); pl.box(-5.58, -5.5, Math.min(q[0], q[1]) + .05, Math.max(q[0], q[1]) - .05, 1.56, 1.62, MR); });
  /* 기단 */
  var PK = hx('#c5a388'); pl.box(-7.0, 6.3, -4.35, 4.35, .06, .36, PK); [[-7.02, 6.32, -4.38, 0], [-7.02, 6.32, 4.38, 1]].forEach(function (q) { var L = q[1] - q[0]; at.face(q[3] ? [[q[1], q[2], -.5], [q[0], q[2], -.5], [q[0], q[2], .3], [q[1], q[2], .3]] : [[q[0], q[2], -.5], [q[1], q[2], -.5], [q[1], q[2], .3], [q[0], q[2], .3]], A_ROCK, W2, WHT); }); at.face([[-7.04, 4.38, -.5], [-7.04, -4.38, -.5], [-7.04, -4.38, .3], [-7.04, 4.38, .3]], A_ROCK, W2, WHT); for (i = 0; i < 26; i++) { var vv = mix(-4.4, 4.4, i / 25); if (vv > -.8 && vv < 1) continue; pl.at(CH.x + (-7.08) * Math.cos(CH.a) - vv * Math.sin(CH.a), CH.y + (-7.08) * Math.sin(CH.a) + vv * Math.cos(CH.a), Z, CH.a + r()); var q0 = .15 + r() * .05; pl.cyl(0, 0, -.2, .20 + r() * .1, q0 * 1.1, q0 * .72, 6, hx(['#8d8375', '#a29682', '#7c7466', '#978a78'][i & 3]), null, true); } all(CH.x, CH.y, Z, CH.a); pl.box(-7.5, -7.0, -.9, 1.0, -.3, .2, hx('#b9a48c'));
  /* 합각과 나무 십자가 */
  for (k = -1; k <= 1; k += 2) { var ug = k * (P.hg - .42), base = R.pr(P.sg), pk = P.hr, o = at.v(ug, 0, base - .1, [k, 0, 0], A_PLAS[0] + .13, A_PLAS[1] + .02, WHT), prev = null; for (i = -7; i <= 7; i++) { var s = P.sg + (1 - P.sg) * (1 - Math.abs(i) / 7), v = Math.sign(i) * P.hw * (1 - s), z = R.pr(s) - .06, w = at.v(ug, v, z, [k, 0, 0], mix(A_PLAS[0], A_PLAS[2], (v + 3.2) / 6.4), mix(A_PLAS[1], A_PLAS[3], clamp((z - base) / 2, 0, 1)), [.98, .97, .94]); if (prev !== null) at.tri(o, prev, w); prev = w; }
    for (var sv = -1; sv <= 1; sv += 2) for (i = 0; i < 7; i++) { s = P.sg + (1 - P.sg) * (i + .45) / 7.4; v = sv * P.hw * (1 - s); z = R.pr(s) - .24; pl.bar([ug, v, z], [k * (P.hg - .04), v, z], .1, .12, hx(i & 1 ? '#d8973f' : '#c98a36')); } pl.bar([ug + k * .02, -P.hw * (1 - P.sg) + .2, base + .02], [ug + k * .02, P.hw * (1 - P.sg) - .2, base + .02], .1, .09, hx('#d8973f'));
    if (k < 0) { var ux = ug - .06, OK = hx('#dd9d45'); pl.box(ux - .04, ux + .04, -.075, .075, base + .22, base + 1.38, OK); pl.box(ux - .042, ux + .042, -.36, .36, base + .90, base + 1.05, OK); } }
  for (k = -1; k <= 1; k += 2) { tile.cyl(k * (P.hg + .02), 0, P.hr + .44, P.hr + .74, .15, .06, 8, [.42, .42, .42], [.02, .02, .05, .05], true); }
  /* 사택: 검은 기와 긴 집 */
  all(-.33, -8.86, Z, -9.5 * DEG); var P2 = { hl: 9.1, hw: 3.0, he: 2.55, hr: 3.98, k: .32, fl: .3, lift: .14, sg: 0, hg: 9.1, nu: 8, ns: 5, rt: .3, rh: .26, rl: .12 }, R2 = tileRoof(tile, P2, [.50, .50, .52]); ridges(tile, R2, P2, [.80, .80, .82], 1, 4); eaves(pl, R2, P2, 8.55, 2.45, 2.72, { raf: 1.1 }); for (i = 0; i < 8; i++) { u0 = -8.55 + i * 2.1375; at.face([[u0, -2.45, -.4], [u0 + 2.1375, -2.45, -.4], [u0 + 2.1375, -2.45, 2.75], [u0, -2.45, 2.75]], A_MUD, WHT, W1); at.face([[u0 + 2.1375, 2.45, -.4], [u0, 2.45, -.4], [u0, 2.45, 2.75], [u0 + 2.1375, 2.45, 2.75]], A_MUD, WHT, W1); } var MU = UVR(560, 486, 30, 60); [[-8.55, 1], [8.55, -1]].forEach(function (q) { at.face([[q[0], 2.45 * q[1], -.4], [q[0], -2.45 * q[1], -.4], [q[0], -2.45 * q[1], 2.7], [q[0], 2.45 * q[1], 2.7]], MU, WHT, WHT); var o = at.v(q[0], 0, 2.6, [-q[1], 0, 0], MU[0], MU[1], WHT), a = at.v(q[0], 2.6, 2.6, [-q[1], 0, 0], MU[2], MU[1], WHT), b = at.v(q[0], -2.6, 2.6, [-q[1], 0, 0], MU[0], MU[1], WHT), t = at.v(q[0], 0, 3.85, [-q[1], 0, 0], MU[0], MU[3], WHT); at.tri(o, a, t); at.tri(o, b, t); });
  /* 비닐 덮은 큰 초가 */
  function hut(x, y, a, hl, hw, he, hr, row, tn, o) { all(x, y, Z, a); thatchRoof(that, { hl: hl, hw: hw, he: he, hr: hr, na: 40, nr: 8, wob: x, edge: .3 }, tn); if (!(o && o.open)) { wallsOf(wl, hl - 1, hw - .8, -.4, he + .3, row, r, 1.05); } }
  hut(-7.2, -19.9, -8 * DEG, 7.8, 4.8, 2.45, 4.75, 1, [.84, .90, 1.10]); (function () { var hl = 7.8, hw = 4.8, lr = (hl - hw) * .92; for (var q = 0; q < 8; q++) { var u = mix(-5.9, 5.9, q / 7), last = null; for (var s = -8; s <= 8; s++) { var v = s / 8, inner = Math.min(1, Math.max(0, (Math.abs(u) - lr) / (hl - lr))), rr = Math.pow(Math.pow(inner, 3) + Math.pow(Math.abs(v) * .86, 3), 1 / 3), h = 2.45 + 2.3 * (1 - .82 * Math.pow(rr, 1.75) - .18 * Math.pow(rr, 7)) + .05, p = [u + v * .5 * (q % 2 ? 1 : .4), v * .86 * hw, h]; if (rr > 1) { last = null; continue; } if (last) pl.bar(last, p, .12, .03, hx('#2f6aa8')); last = p; } } })(); pl.bar([-7.4, -4.86, 2.2], [7.5, -4.86, 2.2], .14, .12, hx('#e8e8e4')); pl.cyl(-1.2, 2.6, 3.4, 5.2, .07, .07, 6, hx('#d8d8d4')); wl.box(-7.2, 7.2, -4.5, 4.3, -.4, .18, [.8, .74, .66], [.02, .27, .22, .33]);
  hut(-18.2, -27, -94 * DEG, 5.6, 3.3, 2.1, 3.75, 1, [.98, .94, .90]); hut(5.4, 9.0, CH.a, 4.7, 3.5, 2.1, 3.85, 1, [1.0, .95, .88]); hut(-10.6, -8.7, 0, 2.0, 1.9, 1.85, 3.0, 1, [.94, .91, .88], { open: 1 }); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { pl.cyl(q[0] * 1.1, q[1] * 1.1, -.3, 2.1, .07, .07, 6, hx('#6b4a32')); });
  all(4.9, -19.3, Z, -8 * DEG); pl.face([[-2.4, -3.1, 2.5], [2.4, -3.1, 2.5], [2.4, 3.1, 2.95], [-2.4, 3.1, 2.95]], null, hx('#4d5f72'), hx('#66798c')); wl.at(4.9, -19.3, Z, -8 * DEG); wallsOf(wl, 2.1, 2.8, -.4, 2.55, 1, r, .8);
  /* 종각: 초가 지붕, 기둥 넷, 종 */
  hut(-9.4, 6.55, 24 * DEG, 1.95, 1.9, 2.28, 3.55, 1, [1.02, .97, .88], { open: 1 }); that.cyl(0, 0, 3.42, 3.86, .28, .05, 8, [.8, .74, .66], [.1, .1, .3, .2], true); var DW = hx('#3b2d25'); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { pl.cyl(q[0] * .98, q[1] * .98, -.4, 2.45, .095, .085, 8, DW); }); [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(function (q) { pl.bar([q[0] * 1.05, q[1] * 1.05, 2.22], [q[2] * 1.05, q[3] * 1.05, 2.22], .11, .14, DW); }); pl.box(-.75, .75, -.55, .55, -.2, .62, hx('#33261f')); pl.bar([-.62, 0, 1.62], [.62, 0, 1.62], .1, .1, DW); pl.bar([-.62, 0, .6], [-.62, 0, 1.7], .1, .02, DW); pl.box(-.68, -.56, -.06, .06, .6, 1.7, DW); pl.box(.56, .68, -.06, .06, .6, 1.7, DW); var BL = hx('#3d4643'); pl.cyl(0, 0, .86, 1.0, .36, .29, 14, BL); pl.cyl(0, 0, 1.0, 1.36, .29, .19, 14, BL); pl.cyl(0, 0, 1.36, 1.52, .19, .06, 14, BL, null, true); for (i = 0; i < 14; i++) { var a0 = i / 14 * 6.283, a1 = (i + 1) / 14 * 6.283; pl.bar([.78, Math.cos(a0) * .42, 1.45 + Math.sin(a0) * .42], [.78, Math.cos(a1) * .42, 1.45 + Math.sin(a1) * .42], .04, .04, BL); }
  /* 돌탑과 종탑 */
  all(-14.62, -8.8, Z, .2); var prof = [[0, 1.17], [2.2, 1.06], [4.4, .95], [6.5, .845], [8.5, .745]]; for (i = 0; i < 4; i++) br.cyl(0, 0, prof[i][0] - (i ? 0 : .5), prof[i + 1][0], prof[i][1], prof[i + 1][1], 36, [1, 1, 1], [0, prof[i][0] / 2, 3, prof[i + 1][0] / 2]); br.cyl(0, 0, 8.5, 8.505, .745, .1, 24, [.8, .8, .8], [0, 0, 1, .2]); for (i = 0; i < 26; i++) { a0 = i / 26 * 6.283; pl.at(-14.62 + Math.cos(a0) * 1.5, -8.8 + Math.sin(a0) * 1.5, Z, a0); pl.cyl(0, 0, -.2, .1 + r() * .1, .16, .1, 6, hx(['#cfcabd', '#b8b1a2', '#ded9cc'][i % 3]), null, true); } all(-14.62, -8.8, Z, .35);
  var ST = hx('#4b524e'), ST2 = hx('#6a706a'), c0 = .47, c1 = .37, zb = 8.5, zt = 10.2, C4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (i = 0; i < 4; i++) { var a = C4[i], b = C4[(i + 1) % 4], lv = function (q, t) { var c = mix(c0, c1, t); return [q[0] * c, q[1] * c, mix(zb, zt, t)]; }; for (j = 0; j < 6; j++) { var h0 = lv(a, j / 6), h1 = lv(a, (j + 1) / 6); pl.box(h0[0] - .035, h0[0] + .035, h0[1] - .035, h0[1] + .035, h0[2], h1[2], ST); } [0, .3, .66, .98].forEach(function (t) { pl.bar(lv(a, t), lv(b, t), .045, .05, ST); }); pl.bar(lv(a, 0), lv(b, .3), .03, .035, ST2); pl.bar(lv(b, 0), lv(a, .3), .03, .035, ST2); }
  pl.cyl(0, 0, 9.12, 9.24, .27, .2, 12, BL); pl.cyl(0, 0, 9.24, 9.5, .2, .12, 12, BL, null, true); [[.9, 0], [-.9, .4], [0, 2.2]].forEach(function (q) { var an = q[0] * 1.6 + q[1]; for (var w = 0; w < 1; w++) { pl.at(-14.62 + Math.cos(an) * .52, -8.8 + Math.sin(an) * .52, Z, an); var kk = pl.P.length / 3, nn = 10; pl.v(-.18, 0, 9.98, [1, 0, 0], 0, 0, hx('#8e8a80')); for (var y = 0; y <= nn; y++) { var th = y / nn * 6.283; pl.v(.1, Math.cos(th) * .19, 9.98 + Math.sin(th) * .19, [1, Math.cos(th) * .4, Math.sin(th) * .4], 0, 0, hx('#c9c4b6')); } for (y = 0; y < nn; y++) pl.tri(kk, kk + 1 + y, kk + 2 + y); } }); all(-14.62, -8.8, Z, .35);
  var HAT = [[10.02, .80], [10.16, .60], [10.42, .42], [10.9, .285], [11.5, .175], [12.1, .10], [12.36, .075]]; for (i = 0; i < HAT.length - 1; i++) pl.cyl(0, 0, HAT[i][0], HAT[i + 1][0], HAT[i][1], HAT[i + 1][1], 8, hx(i ? '#4f5350' : '#5d615d')); pl.cyl(0, 0, 10.0, 10.02, .1, .80, 8, hx('#2a2d2c')); pl.cyl(0, 0, 12.34, 12.52, .11, .05, 10, hx('#8d887a'), null, true); pl.at(-14.62, -8.8, Z, 53 * DEG); var XC = hx('#d6cfbd'), XD = hx('#8f8a7d'); pl.box(-.05, .05, -.09, .09, 12.46, 14.5, XC); pl.box(-.05, .05, -.52, .52, 13.72, 13.91, XC); pl.box(-.056, .056, -.045, .045, 12.52, 14.44, XD); pl.box(-.056, .056, -.47, .47, 13.77, 13.86, XD);
  /* 표지석, 나무 문, 울타리, 걸개 */
  all(-13.35, 1.82, Z, 46 * DEG); (function () { var n = 30, f = [], B = []; for (var q = 0; q < n; q++) { var t = q / n * 6.283, x = Math.cos(t), y = Math.sin(t), ra = 1 + .035 * Math.sin(t * 3 + 1) + .025 * Math.sin(t * 5); x = Math.sign(x) * Math.pow(Math.abs(x), .8); f.push([x * .82 * ra, Math.max(-.12, .47 + y * .60 * ra)]); } var c = at.v(0, .2, .5, [0, 1, .1], .5, .5, WHT), first = null, prev = null; for (q = 0; q <= n; q++) { var p = f[q % n], u = mix(A_STONE[2], A_STONE[0], (p[0] + .85) / 1.7), w = mix(A_STONE[1], A_STONE[3], clamp((p[1] + .1) / 1.2, 0, 1)); if (q === 0) { at.U[c * 2] = mix(A_STONE[0], A_STONE[2], .5); at.U[c * 2 + 1] = mix(A_STONE[1], A_STONE[3], .5); } var e = at.v(p[0], .16, p[1], [p[0] * .4, 1, (p[1] - .4) * .5], u, w, WHT); if (prev !== null) at.tri(c, prev, e); prev = e; } prev = null; for (q = 0; q <= n; q++) { p = f[q % n]; var nn = [p[0], 0, (p[1] - .4) * 1.4], a = at.v(p[0], .16, p[1], nn, A_STONE[0] + .01 + (q % 2) * .02, A_STONE[1] + .01, [.9, .9, .9]), b = at.v(p[0] * .9, -.24, p[1] * .94, nn, A_STONE[0] + .01 + (q % 2) * .02, A_STONE[1] + .03, [.8, .8, .8]); if (prev) at.quad(prev[0], a, b, prev[1]); prev = [a, b]; } })();
  function pickets(a, b, n, h, c, tip) { var L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); pl.at(a[0], a[1], Z, an); pl.box(0, L, -.03, .03, h * .24, h * .32, c.map(function (x) { return x * .8; })); pl.box(0, L, -.03, .03, h * .70, h * .78, c.map(function (x) { return x * .8; })); for (var q = 0; q < n; q++) { var u = (q + .5) * L / n, w = L / n * .36, hh = h * (1 + .06 * Math.sin(q * 2.1)); pl.box(u - w, u + w, -.05, -.02, -.1, hh, c); if (tip) pl.face([[u - w, -.05, hh], [u + w, -.05, hh], [u, -.05, hh + .13], [u, -.05, hh + .13]], null, c); } }
  pickets([-8.55, 7.45], [-10.05, 5.95], 11, .92, hx('#b9ae6c'), true); pickets([-10.12, 5.85], [-11.15, 5.2], 8, .98, hx('#4c2722')); pickets([-12.52, 3.2], [-12.5, 2.0], 9, .98, hx('#4c2722')); [[-10.08, 5.88], [-11.2, 5.18], [-12.52, 3.26]].forEach(function (q) { pl.at(q[0], q[1], Z, .6); pl.box(-.08, .08, -.08, .08, -.3, 1.42, hx('#472420')); pl.cyl(0, 0, 1.42, 1.54, .12, .02, 4, hx('#472420'), null, true); }); (function () { var a = [-15.75, -1.35], b = [-17.2, -4.85], an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); at.at((a[0] + b[0]) / 2 - .22, (a[1] + b[1]) / 2 + .09, Z, an); at.face([[L / 2, 0, .28], [-L / 2, 0, .28], [-L / 2, 0, 1.2], [L / 2, 0, 1.2]], [A_BAN[2], A_BAN[1], A_BAN[0], A_BAN[3]], WHT); })();
  /* 둘레 담 */
  var COMP = [[[-8.5, 7.55], [-3.7, 9.45], [4.5, 11.0], [7.6, 12.5], [10.2, 13.9]], [[10.2, 13.9], [9.4, 0], [8.8, -10], [8, -21], [5.2, -38], [4.2, -42.2]], [[4.2, -42.2], [-20.6, -40.4]], [[-21, -22.6], [-18.5, -9.7], [-17.3, -5.2], [-14.45, -.3]], [[-17.6, -9], [-13.4, -9.95], [2.6, -12.8], [8.6, -13.7]]]; COMP.forEach(function (w, q) { for (var e = 0; e < w.length - 1; e++) clayWall(wl, tile, G, w[e], w[e + 1], q === 4 ? .95 : 1.15, .38, .74, Z - .05); });
  /* 들판의 비닐하우스와 창고 */
  function arch(x, y, a, L, W, H, c, ribs) { var z = Math.min(G.near(x, y), 0) - .1; pl.at(x, y, z, a); var n = 12, q, k0 = pl.P.length / 3; for (q = 0; q <= n; q++) { var t = q / n * Math.PI, v = -Math.cos(t) * W / 2, h = Math.pow(Math.sin(t), .75) * H, nn = [0, -Math.cos(t), Math.sin(t) * .9 + .1], cc = c.map(function (m) { return m * mix(.8, 1.05, Math.sin(t)); }); pl.v(-L / 2, v, h, nn, 0, 0, cc); pl.v(L / 2, v, h, nn, 0, 0, cc); } for (q = 0; q < n; q++) pl.quad(k0 + q * 2, k0 + q * 2 + 1, k0 + q * 2 + 3, k0 + q * 2 + 2); for (var e = -1; e <= 1; e += 2) { var o = pl.v(e * L / 2, 0, 0, [e, 0, 0], 0, 0, c.map(function (m) { return m * .42; })), pv = null; for (q = 0; q <= n; q++) { t = q / n * Math.PI; var w = pl.v(e * L / 2, -Math.cos(t) * W / 2, Math.pow(Math.sin(t), .75) * H, [e, 0, 0], 0, 0, c.map(function (m) { return m * .55; })); if (pv !== null) pl.tri(o, pv, w); pv = w; } } if (ribs) for (var x2 = -L / 2; x2 <= L / 2 + .01; x2 += L / Math.round(L / 3.2)) for (q = 0; q < n; q++) { var t0 = q / n * Math.PI, t1 = (q + 1) / n * Math.PI; pl.bar([x2, -Math.cos(t0) * W / 2 * 1.005, Math.pow(Math.sin(t0), .75) * H + .01], [x2, -Math.cos(t1) * W / 2 * 1.005, Math.pow(Math.sin(t1), .75) * H + .01], .09, .03, hx('#d5dade')); } }
  arch(41, -67.6, -.4 * DEG, 53, 6.2, 2.7, hx('#8f98a0'), !lite); arch(58, -75.6, -.4 * DEG, 53, 6.2, 2.7, hx('#89929a'), false); arch(86.5, -84, 90 * DEG, 18.5, 8.4, 4.4, hx('#2b6d52'), false);
  [[93.2, -83.6, 8.2], [78, -111, 8.2], [77.2, -158, 8.2], [42.8, -157.7, 8.2], [82.6, -26.7, 8.2], [113, -29.2, 8.2], [11.8, -163, 8.2], [-24.2, -4.5, 5.6]].forEach(function (q) { pl.at(q[0], q[1], G.near(q[0], q[1]), 0); pl.cyl(0, 0, -.3, q[2], q[2] > 6 ? .15 : .06, q[2] > 6 ? .10 : .05, 7, hx('#aaa598')); if (q[2] < 6) pl.box(-.5, .06, -.05, .05, q[2] - .12, q[2], hx('#8f8a80')); });
  return { tile: tile, that: that, at: at, pl: pl, br: br, wl: wl };
}
/* ---------------------------------------------------------------- 나무 심기 */
function forest(D, G, mats, lite) {
  var b = b64(D.trees), dv = new DataView(b.buffer), n = b.length / 6, out = [], i, r = Rand(8), B = {};
  var hiN = lite ? 46 : 92, loN = lite ? 14 : 24;
  function broad(s, c) { return cardTree({ seed: s, trunk: .36, tr: .026, lean: .02, cs: c > 40 ? .105 : .155, cards: c, y0: .22, y1: .95, lobes: [[0, .64, 0, .27, .25, .8], [.17, .52, .10, .19, .17, .45], [-.18, .55, -.05, .19, .17, .45], [.03, .50, -.19, .18, .16, .4], [-.05, .80, .06, .17, .15, .4]] }); }
  function pine(s, c) { return cardTree({ seed: s, trunk: .60, tr: .020, lean: .07, cs: c > 40 ? .09 : .13, cards: c, y0: .5, y1: 1, bark: [.50, .33, .24], lobes: [[.07, .88, 0, .22, .10, .8], [.24, .74, .07, .17, .07, .5], [-.12, .78, -.06, .18, .07, .5], [.08, .69, .19, .15, .06, .4], [.02, .72, -.18, .15, .06, .4]] }); }
  function shrub(s, c) { return cardTree({ seed: s, trunk: .1, tr: .03, cs: c > 40 ? .20 : .28, cards: c, y0: .05, y1: .9, lobes: [[.05, .58, 0, .30, .34, .5], [.32, .34, .12, .27, .28, .35], [-.30, .38, -.12, .28, .30, .35], [.02, .32, .33, .25, .26, .3], [-.04, .36, -.32, .26, .28, .3]] }); }
  function lump(s, pin, lo) { var a = lumpy(lo ? 0 : 1, s, .17, -.55), p = a.attributes.position; if (lo) a.scale(1.12, 1.1, 1.12); for (var k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k) * (pin ? .30 : .40), .56 + p.getY(k) * (pin ? .50 : .46), p.getZ(k) * (pin ? .30 : .40)); return a; }
  var kinds = { bh: [broad(3, hiN), mats.leaf], bh2: [broad(41, hiN), mats.leaf], ph: [pine(7, hiN), mats.leaf], sh: [shrub(5, hiN * .6 | 0), mats.leaf], bl: [broad(11, loN), mats.leaf], bl2: [broad(29, loN), mats.leaf], pl: [pine(13, loN), mats.leaf], sl: [shrub(19, loN * .7 | 0), mats.leaf], f0: [lump(2, 0), mats.lump], f1: [lump(9, 0), mats.lump], f2: [lump(23, 1), mats.lump] }, LO = { f0: lump(2, 0, 1), f1: lump(9, 0, 1), f2: lump(23, 1, 1), bl: kinds.f0[0], bl2: kinds.f1[0], sl: kinds.f0[0], pl: kinds.f2[0] };
  /* 0 넓은잎 1 소나무 2 떨기 4 밝은 어린나무 5 마당 큰 나무 6 탑 앞 둥근 나무 7 어린 소나무 8 붉은 나무 */
  var COL = { 0: ['#4a5c30', '#566636', '#616b38', '#43562e', '#4e6133'], 1: ['#33492d', '#3a5132', '#405634'], 2: ['#56632f', '#676c37', '#726f3c'], 4: ['#6f8a3a', '#7a9440'], 5: ['#46592f', '#4d6033'], 6: ['#4f5f2f', '#556633'], 7: ['#43593a', '#4a603c'], 8: ['#7a4a32', '#6b4a32'] };
  var RG = {}, RP = D.route.p; for (i = 0; i < RP.length; i += 6) { var gk = Math.floor(RP[i] / 100) + ',' + Math.floor(RP[i + 1] / 100); (RG[gk] = RG[gk] || []).push(i); } function nearRoute(x, y, d) { var a = Math.floor(x / 100), b = Math.floor(y / 100); for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) { var q = RG[(a + i) + ',' + (b + j)]; if (q) for (var k = 0; k < q.length; k++) if (Math.hypot(RP[q[k]] - x, RP[q[k] + 1] - y) < d) return true; } return false; }
  var DK = [[-505, 215], [-487, 132], [-428, 43], [-330, -12], [-204, -82], [-62, -155], [135, -241], [330, -322], [520, -330]]; function nearDyke(x, y) { for (var i = 0; i < DK.length - 1; i++) { var a = DK[i], b = DK[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); if (Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) < 26) return true; } return false; }
  for (i = 0; i < n; i++) {
    var x = dv.getInt16(i * 6, true) / 10, y = dv.getInt16(i * 6 + 2, true) / 10, h = dv.getUint8(i * 6 + 4) / 12, t = dv.getUint8(i * 6 + 5), dc = Math.hypot(x + 6, y), inV = x > -540 && x < 420 && y > -345 && y < 480, k;
    var hi = dc < (lite ? 60 : 105), nr = !inV && nearRoute(x, y, lite ? 45 : 95); if (nr) inV = true; if (t === 5 || t === 6 || t === 4) k = i & 1 ? 'bh' : 'bh2'; else if (t === 7) k = 'sh'; else if (t === 8) k = 'bh'; else if (t === 1) k = hi ? 'ph' : inV ? 'pl' : 'f2'; else if (t === 2) k = hi ? 'sh' : inV ? 'sl' : 'f0'; else k = hi ? (i & 1 ? 'bh' : 'bh2') : inV ? (i & 1 ? 'bl' : 'bl2') : (i & 1 ? 'f0' : 'f1');
    var far = k[0] === 'f'; if (lite && far && i % 2) continue; var mid = !far && !!LO[k], cell = far ? 700 : 420, key = k + (far || mid ? '_' + Math.floor(x / cell) + '_' + Math.floor(y / cell) : ''); var c = COL[t] || COL[0], col = hx(far ? (t === 1 ? '#34422a' : ['#46502e', '#404b2b', '#4d5631', '#434f2e'][(r() * 4) | 0]) : c[(r() * c.length) | 0], mix(.86, 1.14, r())), wd = far ? (lite ? 2.05 : 1.72) : t === 5 ? 1.25 : t === 6 ? 1.12 : t === 2 ? 1.25 : 1; (B[key] = B[key] || { k: k, a: [] }).a.push([x, y, G.at(x, y) - (far ? h * .40 : 0) + (t === 5 || t === 6 || t === 7 || t === 8 ? .05 : -.05), h * (far ? 1.06 : t === 0 && Math.abs(y) > 60 && nearDyke(x, y) ? 1.3 : 1), wd * mix(.9, 1.15, r()), r() * 6.28, col]);
  }
  [[-14.5, 1.0, .62], [-14.0, .35, .5], [-14.95, .35, .45], [-12.9, 2.75, .42], [-15.0, -.6, .5], [-13.5, .75, .36], [-8.1, 8.2, .8], [-9.4, 8.0, .6]].forEach(function (q) { (B.sh = B.sh || { k: 'sh', a: [] }).a.push([q[0], q[1], G.at(q[0], q[1]) - .04, q[2], 1.5, q[0] * 7, hx('#5f7034', .9 + (q[2] * 3 % 1) * .3)]); });
  var M = new T.Matrix4(), Q = new T.Quaternion(), U = new T.Vector3(0, 1, 0), p = new T.Vector3(), s = new T.Vector3(), cc = new T.Color();
  Object.keys(B).forEach(function (key) {
    var q = B[key], src = kinds[q.k][0], g = new T.BufferGeometry(); for (var a in src.attributes) g.setAttribute(a, src.attributes[a]); if (src.index) g.setIndex(src.index); var m = new T.InstancedMesh(g, kinds[q.k][1], q.a.length), bx = new T.Box3();
    q.a.forEach(function (t, j) { p.set(t[0], t[2], -t[1]); Q.setFromAxisAngle(U, t[5]); s.set(t[3] * t[4], t[3], t[3] * t[4]); M.compose(p, Q, s); m.setMatrixAt(j, M); m.setColorAt(j, cc.setRGB(t[6][0], t[6][1], t[6][2])); bx.expandByPoint(p); p.y += t[3]; bx.expandByPoint(p); }); g.boundingSphere = bx.getBoundingSphere(new T.Sphere()); g.boundingSphere.radius += 12; m.castShadow = true; m.receiveShadow = q.k[0] !== 'f'; m.matrixAutoUpdate = false; out.push(m);
    if (LO[q.k]) { /* 멀리서는 가벼운 모양으로 */ var gl = new T.BufferGeometry(), sl = LO[q.k], isF = q.k[0] === 'f', l = new T.InstancedMesh(gl, mats.lump, q.a.length); for (a in sl.attributes) gl.setAttribute(a, sl.attributes[a]); if (sl.index) gl.setIndex(sl.index); gl.boundingSphere = g.boundingSphere.clone(); if (isF) { l.instanceMatrix = m.instanceMatrix; l.instanceColor = m.instanceColor; } else q.a.forEach(function (t, j) { p.set(t[0], t[2] - t[3] * .30, -t[1]); Q.setFromAxisAngle(U, t[5]); var w = t[3] * t[4] * (lite ? 1.35 : 1.2); s.set(w, t[3] * 1.04, w); M.compose(p, Q, s); l.setMatrixAt(j, M); l.setColorAt(j, cc.setRGB(t[6][0] * .82, t[6][1] * .82, t[6][2] * .82)); }); l.castShadow = l.receiveShadow = false; l.matrixAutoUpdate = false; l.visible = false; l.userData.lod = { hi: m, c: g.boundingSphere.center, r: g.boundingSphere.radius, d: isF ? (lite ? 260 : 420) : (lite ? 330 : 560) }; out.push(l); }
  }); return out;
}
/* ---------------------------------------------------------------- 자동차와 셔틀버스 */
function cars(D, G, mats) {
  var g = new GB(), W = [1, 1, 1], K = [.05, .06, .07]; g.at(0, 0, 0, 0); g.box(-2.15, 2.15, -.88, .88, .28, .82, W); g.face([[-1.45, -.80, .82], [1.25, -.80, .82], [.85, -.68, 1.42], [-1.15, -.68, 1.42]], null, K); g.face([[1.25, .80, .82], [-1.45, .80, .82], [-1.15, .68, 1.42], [.85, .68, 1.42]], null, K); g.face([[1.25, -.80, .82], [1.25, .80, .82], [.85, .68, 1.42], [.85, -.68, 1.42]], null, K); g.face([[-1.45, .80, .82], [-1.45, -.80, .82], [-1.15, -.68, 1.42], [-1.15, .68, 1.42]], null, K); g.face([[-1.15, -.68, 1.42], [.85, -.68, 1.42], [.85, .68, 1.42], [-1.15, .68, 1.42]], null, W); g.box(-2.0, 2.0, -.80, .80, .05, .3, [.03, .03, .03]);
  var geo = g.mesh(mats.plain).geometry, r = Rand(63), L = []; function inP(p, x, y) { var c = false; for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; }
  D.park.forEach(function (p, pi) { var i, cx = 0, cy = 0, best = 0, an = 0, R = 0; for (i = 0; i < p.length; i += 2) { cx += p[i]; cy += p[i + 1]; } cx /= p.length / 2; cy /= p.length / 2; if (Math.abs(cx) > 1300 || cy > 2800) return; for (i = 0; i < p.length - 2; i += 2) { var dx = p[i + 2] - p[i], dy = p[i + 3] - p[i + 1], l = Math.hypot(dx, dy); if (l > best) { best = l; an = Math.atan2(dy, dx); } R = Math.max(R, Math.hypot(p[i] - cx, p[i + 1] - cy)); } var c = Math.cos(an), s = Math.sin(an), occ = pi === 0 ? .62 : .40; for (var v = -R; v < R; v += 16.5) for (var side = 0; side < 2; side++) for (var u = -R; u < R; u += 2.72) { var vv = v + side * 5.3, x = cx + u * c - vv * s, y = cy + u * s + vv * c; if (r() > occ || !inP(p, x, y) || !inP(p, x + 3 * c, y + 3 * s) || !inP(p, x - 3 * c, y - 3 * s) || !inP(p, x - 3.2 * s, y + 3.2 * c) || !inP(p, x + 3.2 * s, y - 3.2 * c)) continue; L.push([x, y, an + Math.PI / 2 + (r() < .5 ? Math.PI : 0) + (r() - .5) * .05]); } });
  var m = new T.InstancedMesh(geo, mats.car, L.length), M = new T.Matrix4(), Q = new T.Quaternion(), U = new T.Vector3(0, 1, 0), S1 = new T.Vector3(1, 1, 1), P = new T.Vector3(), c = new T.Color(), PAL = ['#e9e9e6', '#e9e9e6', '#d3d5d6', '#8d9296', '#2a2d31', '#1d2023', '#43484e', '#5e6b7a', '#7a2f2b', '#30455f']; L.forEach(function (q, i) { Q.setFromAxisAngle(U, q[2]); M.compose(P.set(q[0], G.at(q[0], q[1]) + .04, -q[1]), Q, S1); m.setMatrixAt(i, M); var h = hx(PAL[(r() * PAL.length) | 0]); m.setColorAt(i, c.setRGB(h[0], h[1], h[2])); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; return m;
}
function buses(D, G, pl) { var R = D.route.p, W = hx('#f2f1ec'), S = hx('#2f7d6d'), K = hx('#1d2529'); function bus(x, y, a, st) { pl.at(x, y, G.at(x, y) + .05, a); pl.box(-4.6, 4.6, -1.2, 1.2, .45, 1.35, W); pl.box(-4.62, 4.62, -1.22, 1.22, .85, 1.12, st); pl.box(-4.55, 4.55, -1.17, 1.17, 1.35, 2.35, K); pl.box(-4.6, 4.6, -1.2, 1.2, 2.35, 2.95, W); pl.box(-4.4, 4.4, -1.1, 1.1, .05, .5, [.02, .02, .02]); } function on(i, off, st) { var a = R.slice(i * 3, i * 3 + 3), b = R.slice(i * 3 + 9, i * 3 + 12), an = Math.atan2(b[1] - a[1], b[0] - a[0]); bus(a[0] - Math.sin(an) * off, a[1] + Math.cos(an) * off, an, st); } on(534, 3.4, S); on(537, 3.4, hx('#c9962f')); on(662, -1.6, S); on(752, 3.6, S); }

/* ---------------------------------------------------------------- 길 안내선 */
function routeLine(D, G, noise) {
  var R = D.route.p, n = R.length / 3, P = [], S = [], A = [], W = [], I = [], i, L = 0, len = []; for (i = 0; i < n; i++) { if (i) L += Math.hypot(R[i * 3] - R[i * 3 - 3], R[i * 3 + 1] - R[i * 3 - 2]); len.push(L); var a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = R[b * 3] - R[a * 3], dy = R[b * 3 + 1] - R[a * 3 + 1], l = Math.hypot(dx, dy) || 1, x = R[i * 3], y = R[i * 3 + 1], z = Math.max(G.at(x, y), G.at(x - dy / l * 1.2, y + dx / l * 1.2), G.at(x + dy / l * 1.2, y - dx / l * 1.2), R[i * 3 + 2] - .1) + .16, w = i > D.route.marks[2] - 4 ? .62 : 1.15; for (var s = -1; s <= 1; s += 2) { P.push(x, z, -y); S.push(-dy / l * s, -dx / l * s); A.push(L); W.push(s, w); } if (i) { var k = i * 2; I.push(k - 2, k - 1, k + 1, k - 2, k + 1, k); } }
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('nr', new T.Float32BufferAttribute(S, 2)); g.setAttribute('al', new T.Float32BufferAttribute(A, 1)); g.setAttribute('sw', new T.Float32BufferAttribute(W, 2)); g.setIndex(I);
  function mk(glow) { return new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: glow ? T.AdditiveBlending : T.NormalBlending, uniforms: { hd: { value: 0 }, tm: { value: 0 }, op: { value: 1 }, px: { value: .001 } },
    vertexShader: 'attribute vec2 nr, sw; attribute float al; uniform float px; varying float vA, vS, vD; void main(){ vA = al; vS = sw.x; vec3 p = position; float d = length( cameraPosition - p ); vD = d; float w = max( sw.y, d * px * 1.75 ) * ' + (glow ? '4.2' : '1.') + '; p.xz += nr * w; vec3 v = cameraPosition - p; p += normalize( v ) * min( d * .018 + .10, d * .3 ); gl_Position = projectionMatrix * viewMatrix * vec4( p, 1. ); }',
    fragmentShader: 'uniform float hd, tm, op; varying float vA, vS, vD; void main(){ float e = abs( vS ); float a = 1. - smoothstep( hd - 5., hd, vA ); if ( a <= .001 ) discard; float hot = exp( -max( hd - vA, 0. ) * .018 ); float pul = pow( .5 + .5 * cos( ( vA - tm * 26. ) * .0698 ), 10. );' + (glow ? ' float g = pow( 1. - e, 2.2 ); gl_FragColor = vec4( vec3( .95, .66, .16 ), g * a * op * ( .20 + hot * .42 + pul * .14 ) );' : ' float s = 1. - smoothstep( .72, 1., e ); vec3 c = mix( vec3( .875, .682, .180 ), vec3( 1., .93, .70 ), clamp( hot * .75 + pul * .5, 0., 1. ) * ( 1. - e * .6 ) ); gl_FragColor = vec4( c, s * a * op );') + ' }' }); }
  var a1 = new T.Mesh(g, mk(true)), b1 = new T.Mesh(g, mk(false)); a1.frustumCulled = b1.frustumCulled = false; a1.renderOrder = 5; b1.renderOrder = 6; return { glow: a1, line: b1, len: len, total: L };
}
function beacon() { var g = new T.PlaneGeometry(1, 1, 1, 1); g.translate(0, .5, 0); var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { op: { value: 1 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'uniform float op; varying vec2 vU; void main(){ float x = abs( vU.x - .5 ) * 2.; float core = 1. - smoothstep( .10, .30, x ), hal = pow( 1. - x, 2.6 ) * .38; float a = max( core, hal ) * smoothstep( 0., .04, vU.y ) * ( 1. - smoothstep( .55, 1., vU.y ) ); gl_FragColor = vec4( mix( vec3( .93, .72, .22 ), vec3( 1., .97, .84 ), core ), a * op ); }' }); var me = new T.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 7; return me; }

/* ---------------------------------------------------------------- 걸음(단계)과 카메라 길 */
var END = { x: -33.3625, y: 32.1259, z: 11.2812 + CH.z, yaw: 2.499184, pit: -.0190858, rol: .0110194, f: 1456.05, cx: 935 };
var STEPS = TX.steps.map(function (s) { return { id: s.id, title: s.title, lines: s.lines, dist: s.dist }; });
var STEP_P = [.03, .21, .345, .52, .685, .85, 1], P_END = .945;
/* 이름표: 자리(동, 북, 높이), 보이는 구간 */
var LABELS = [
  { id: 'church', k: 'church', at: [CH.x, CH.y, 8.1], p: [[0, .925]], pr: 0, fly: [52, 16, -128] },
  { id: 'village', k: 'place', at: [-250, 235, 13], p: [[0, .125], [.42, .60]], pr: 2, fly: [560, 32, 170] },
  { id: 'buyong', k: 'place', at: [-375, 650, 57], p: [[0, .125], [.47, .60]], pr: 3, fly: [420, 22, 160] },
  { id: 'river', k: 'place', at: [-520, -260, -6], p: [[0, .11]], pr: 5, fly: [900, 34, 60] },
  { id: 'hwasan', k: 'place', at: [1546, 1077, 250], p: [[0, .10]], pr: 6 },
  { id: 'pine', k: 'place', at: [-392, 380, 17], p: [[.50, .60]], pr: 7, fly: [260, 20, 150] },
  { id: 'fork', k: 'place', at: [134, 2685, 14], p: [[.14, .285]], pr: 3, fly: [420, 30, 160] },
  { id: 'park', k: 'place', at: [784, 1530, 9], p: [[0, .11], [.16, .42]], pr: 1, fly: [330, 34, 170] },
  { id: 'ticket', k: 'place', at: [563, 1264, 7], p: [[.20, .47]], pr: 2, fly: [170, 26, 170] },
  { id: 'stop', k: 'place', at: [234, 452, 5], p: [[.46, .66]], pr: 2, fly: [190, 26, 200] },
  { id: 'd1', k: 'dist', ri: 232, p: [[.155, .275]], pr: 4 },
  { id: 'd2', k: 'dist', ri: 640, p: [[.40, .56]], pr: 4 },
  { id: 'd3', k: 'dist', ri: 872, p: [[.60, .775]], pr: 4 }
];
function cameraKeys(D, G) {
  var R = D.route.p, n = R.length / 3; function rp(i) { i = clamp(i, 0, n - 1); var a = Math.floor(i), b = Math.min(n - 1, a + 1), t = i - a; return [mix(R[a * 3], R[b * 3], t), mix(R[a * 3 + 1], R[b * 3 + 1], t), mix(R[a * 3 + 2], R[b * 3 + 2], t)]; }
  function K(p, i, up, ah, side, ty) { var a = rp(i), b = rp(i + ah), c = rp(i + 14), dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1; return [p, a[0] - dy / l * (side || 0), a[1] + dx / l * (side || 0), a[2] + up, b[0], b[1], b[2] + (ty || 2), 38]; }
  var k = [
    [0, 830, -1600, 800, -130, 240, 0, 38], [.075, 990, -1440, 745, -110, 255, 0, 38],
    [.140, 1740, 180, 680, 180, 1180, 0, 40], [.190, 1600, 1720, 430, 540, 2230, 0, 40], [.235, 1500, 2060, 370, 620, 2180, 0, 40],
    [.295, 1160, 2010, 225, 770, 1590, 6, 40], [.340, 1000, 1810, 140, 715, 1400, 6, 40], [.395, 810, 1545, 72, 560, 1200, 4, 40],
    [.445, 640, 1400, 46, 566, 1080, 2, 40], [.500, 705, 1120, 84, 440, 640, 0, 40], [.560, 575, 735, 72, 235, 410, 0, 40],
    [.615, 330, 520, 46, 60, 300, 2, 40], [.665, 75, 395, 34, -45, 235, 2, 40], [.715, -30, 285, 25, -52, 105, 2, 42], [.760, -50, 110, 20, -26, 40, 3, 42],
    [.800, -22.5, 37, 10.5, -9, 1, 3.4, 42], [.850, -29.0, 13.2, 4.3, -9.0, -3.0, 5.0, 46], [.898, -31, 21, 6.2, -9, -3.4, 4.8, 42],
    [P_END, END.x, END.y, END.z, END.x + Math.sin(END.yaw) * 44, END.y + Math.cos(END.yaw) * 44, END.z + Math.tan(END.pit) * 44, 40.7]
  ]; return { k: k, rp: rp };
}
function spline(K, m) { /* 부드러운 이음(비균등 에르미트) */
  var n = K.length, t = K.map(function (q) { return q[0]; }), M = []; for (var i = 0; i < n; i++) { var r = []; for (var c = 1; c <= m; c++) { if (i === 0 || i === n - 1) { r.push(0); continue; } var h0 = t[i] - t[i - 1], h1 = t[i + 1] - t[i], d0 = (K[i][c] - K[i - 1][c]) / h0, d1 = (K[i + 1][c] - K[i][c]) / h1; r.push(d0 * d1 <= 0 ? (d0 * h1 + d1 * h0) / (h0 + h1) * .35 : (h0 + h1) * 3 / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1)); } M.push(r); }
  return function (p, o) { p = clamp(p, t[0], t[n - 1]); var i = 0; while (i < n - 2 && p > t[i + 1]) i++; var h = t[i + 1] - t[i], u = (p - t[i]) / h, u2 = u * u, u3 = u2 * u; for (var c = 0; c < m; c++) o[c] = (2 * u3 - 3 * u2 + 1) * K[i][c + 1] + (u3 - 2 * u2 + u) * h * M[i][c] + (3 * u2 - 2 * u3) * K[i + 1][c + 1] + (u3 - u2) * h * M[i + 1][c]; return o; };
}
var CSS = '.w3-root{position:absolute;inset:0;overflow:hidden;background:#c3d3dc}.w3-root canvas,.w3-poster,.w3-end,.w3-labels{position:absolute;inset:0;width:100%;height:100%}.w3-poster{display:block}.w3-poster>img{display:block;width:100%;height:100%;object-fit:cover}.w3-poster{object-fit:cover;transition:opacity .9s ease}.w3-ready .w3-poster{opacity:0;pointer-events:none}.w3-nogl .w3-poster{opacity:1}.w3-root canvas{opacity:0;transition:opacity .9s ease;display:block}.w3-ready .w3-root canvas{opacity:1}.w3-nogl .w3-root canvas,.w3-nogl .w3-labels{display:none}.w3-end{opacity:0;pointer-events:none;overflow:hidden}.w3-end>*{position:absolute;max-width:none;display:block}.w3-labels{pointer-events:none;overflow:hidden}'
  + '.w3-label{position:absolute;left:0;top:0;opacity:0;visibility:hidden;transition:opacity .28s ease,visibility 0s .28s;white-space:nowrap;font:inherit;font-size:15px;line-height:1;letter-spacing:-.01em;color:#14242c;will-change:transform;border:0;background:none;padding:0;margin:0}.w3-label.is-on{opacity:1;visibility:visible;transition:opacity .28s ease}.w3-label b{display:block;font-weight:600;padding:.5em .72em;border-radius:3px;background:#f4f5f2;box-shadow:0 1px 0 rgba(20,36,44,.14),0 6px 18px rgba(20,36,44,.18)}.w3-label i{position:absolute;left:50%;top:100%;width:1px;height:var(--w3-stem,18px);background:linear-gradient(#f4f5f2,rgba(244,245,242,.35))}'
  + '.w3-label--church{font-size:17px}.w3-label--church b{background:#14242c;color:#f4f5f2;padding-left:1.75em}.w3-label--church b:before{content:"";position:absolute;left:.78em;top:50%;width:.46em;height:.46em;margin-top:-.23em;border-radius:50%;background:#dfae2e}.w3-label--church i{background:linear-gradient(#dfae2e,rgba(223,174,46,.35))}.w3-label--dist{font-size:15px}.w3-label--dist b{background:#dfae2e;color:#14242c;border-radius:99px;font-variant-numeric:tabular-nums}.w3-label--dist i{display:none}.w3-explore .w3-root canvas{cursor:grab;touch-action:none}.w3-explore.is-drag .w3-root canvas{cursor:grabbing}.w3-explore .w3-label.is-fly{pointer-events:auto;cursor:pointer}@media(max-width:640px){.w3-label{font-size:14px}.w3-label--church{font-size:15.5px}.w3-label--dist{font-size:14px}}@media(prefers-reduced-motion:reduce){.w3-root canvas,.w3-poster,.w3-label{transition-duration:.01s}}';
/* ---------------------------------------------------------------- 구동부 */
var STEP_FROM = [0, .115, .285, .435, .60, .79, .938], TL = [[0, 0], [4.6, .085], [10.6, .21], [16.4, .335], [19.2, .395], [26.4, .56], [31.4, .685], [35, .76], [38, .82], [41.6, .895], [43.6, .945], [45.4, 1]];
STEPS.forEach(function (s, i) { s.p = STEP_P[i]; s.from = STEP_FROM[i]; s.to = STEP_FROM[i + 1] || 1; });
var styled = false;
function mount(el, opts) {
  opts = opts || {}; if (typeof el === 'string') el = document.querySelector(el);
  if (!styled) { styled = true; var st = document.createElement('style'); st.setAttribute('data-w3', ''); st.textContent = CSS; document.head.insertBefore(st, document.head.firstChild); }
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  var root = document.createElement('div'); root.className = 'w3-root'; el.appendChild(root); el.classList.remove('w3-nogl', 'w3-ready');
  var mm = function (q) { return window.matchMedia ? matchMedia(q) : { matches: false }; }, RM = mm('(prefers-reduced-motion: reduce)'), lite = opts.lite !== undefined ? opts.lite : (mm('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700 || (navigator.deviceMemory || 8) <= 4);
  var W = 1, H = 1, poster = null, disposed = false, readyOK = false, res, ready = new Promise(function (r) { res = r; });
  var held = el.querySelector('.w3-poster'); if (held) root.appendChild(held); else if (opts.poster || opts.posterM) { poster = document.createElement('img'); poster.className = 'w3-poster'; poster.alt = ''; poster.decoding = 'async'; root.appendChild(poster); }
  function size() { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); if (poster) { var s = W / H < .8 ? (opts.posterM || opts.poster) : (opts.poster || opts.posterM); if (poster.getAttribute('src') !== s) poster.src = s; } } size();
  /* 상태 */
  var cur = 0, tgt = 0, tween = null, playing = false, tPlay = 0, step = -1, ended = false, ex = null, back = null, R = null, vis = true, raf = 0, idle = 0, last = 0, tm = 0, dirty = 3, ctl, tw = spline(TL, 1), tmp1 = [0], insT = (opts.inset || [0, 0, 0, 0]).slice(), insC = insT.slice(), lastAct = 0;
  function emitStep(p) { var i = 0; while (i < STEPS.length - 1 && p >= STEP_FROM[i + 1]) i++; if (i !== step) { step = i; if (opts.onStep) opts.onStep(i, STEPS[i]); } if (opts.onProgress) opts.onProgress(p); if (p > .997 && !ended) { ended = true; if (opts.onEnd) opts.onEnd(); } if (p < .97) ended = false; }
  function quant(p) { var b = 0, d = 9; STEPS.forEach(function (s, i) { var q = p >= s.from ? 0 : 9; if (q === 0) { b = i; d = 0; } }); return STEP_P[b]; }
  function fadeTo(p) { if (!R) { cur = tgt = p; emitStep(p); return; } var c = R.canvas; c.style.transition = 'opacity .22s ease'; c.style.opacity = 0; clearTimeout(R.ft); R.ft = setTimeout(function () { cur = tgt = p; dirty = 3; emitStep(p); wake(); c.style.opacity = ''; }, 230); }
  ctl = {
    el: el, steps: STEPS, ready: ready, get playing() { return playing; }, get p() { return cur; }, get exploring() { return !!ex; }, get moving() { return playing || !!tween; },
    inset: function (a, now) { insT = a.slice(); if (now || !R) insC = insT.slice(); dirty = 3; wake(); return ctl; },
    progress: function (p) { p = clamp(+p || 0, 0, 1); if (ex) return ctl; playing = false; tween = null; if (RM.matches) { p = quant(p); if (p !== tgt) { tgt = p; fadeTo(p); } return ctl; } tgt = p; wake(); return ctl; },
    goTo: function (i, o) { if (typeof i === 'string') i = STEPS.map(function (s) { return s.id; }).indexOf(i); i = clamp(i | 0, 0, STEPS.length - 1); if (ex) ctl.explore(false); playing = false; var p = STEP_P[i]; if (RM.matches || !R) { tgt = p; fadeTo(p); return ctl; } var d = Math.abs(p - cur); tween = { a: cur, b: p, t: 0, d: (o && o.dur !== undefined ? (o.dur > 60 ? o.dur / 1000 : o.dur) : clamp(1.6 + d * 14, 1.6, 6.5)) || .01 }; wake(); return ctl; },
    play: function () { if (ex) ctl.explore(false); if (RM.matches) { var i = Math.min(step + 1, STEPS.length - 1); return ctl.goTo(i); } tween = null; if (cur > .985) { cur = tgt = 0; dirty = 3; } var a = 0, b = TL[TL.length - 1][0]; for (var k = 0; k < 30; k++) { var m = (a + b) / 2; if (tw(m, tmp1)[0] < cur) a = m; else b = m; } tPlay = a; playing = true; wake(); return ctl; },
    pause: function () { if (playing) { playing = false; tgt = cur; } if (tween) { tween = null; tgt = cur; } return ctl; },
    explore: function (on) { if (on === undefined) on = !ex; if (!R) { ready.then(function () { if (on) ctl.explore(true); }); return ctl; } if (on && !ex) startExplore(); else if (!on && ex) stopExplore(); return ctl; },
    resize: function () { size(); if (R) R.resize(); dirty = 3; wake(); return ctl; },
    _jump: function (p) { tween = null; playing = false; back = null; cur = tgt = clamp(p, 0, 1); emitStep(cur); dirty = 3; wake(); },
    dispose: function () { disposed = true; cancelAnimationFrame(raf); clearTimeout(idle); if (io) io.disconnect(); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', onVis); if (R) R.free(); if (root.parentNode) root.parentNode.removeChild(root); el.classList.remove('w3-ready', 'w3-nogl', 'w3-explore', 'is-drag'); }
  };
  var io = null, ro = null; if (window.IntersectionObserver) { io = new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis) { last = 0; dirty = 2; wake(); } else if (R) R.endPause(); }, { rootMargin: '60px' }); io.observe(el); } if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (Math.abs(el.clientWidth - W) > 0 || Math.abs(el.clientHeight - H) > 0) ctl.resize(); }); ro.observe(el); }
  function onVis() { if (!document.hidden) { last = 0; dirty = 2; wake(); } } document.addEventListener('visibilitychange', onVis);
  function wake() { if (disposed || raf || !R) return; clearTimeout(idle); idle = 0; raf = requestAnimationFrame(loop); }
  function noGL(e) { if (e && window.console) console.warn('[Way3D]', e && e.message || e); el.classList.remove('w3-ready'); el.classList.add('w3-nogl'); R = null; res(ctl); emitStep(cur); if (opts.onReady) opts.onReady(ctl); }

  /* 둘러보기 */
  function startExplore() {
    ctl.pause(); var c = R.camState(), d = c.dir, hit = null, i, x = c.x, y = c.y, z = c.z; for (i = 1; i < 500 && !hit; i++) { var s = i * (i < 60 ? 2 : 6); if (z + d[2] * s <= Math.max(R.G.at(x + d[0] * s, y + d[1] * s), -8.5) + 2) hit = s; } hit = clamp(hit || 260, 24, 2400); if (cur > .78) { var q = Math.hypot(x + 4, y + 2, z - 3); hit = clamp(q, 24, 90); }
    var h = Math.hypot(d[0], d[1]); ex = { x: x + d[0] * hit, y: y + d[1] * hit, z: 0, d: hit, az: Math.atan2(-d[0], -d[1]), el: clamp(Math.asin(clamp(-d[2], -.99, .99)), 5 * DEG, 85 * DEG), va: 0, ve: 0, vd: 0, fly: null, from: c, mix: 0, fov: c.fov }; if (cur > .78) { ex.x = -4; ex.y = -2; ex.az = Math.atan2(x + 4, y + 2); ex.el = clamp(Math.asin(clamp((z - 3) / hit, -1, 1)), 5 * DEG, 85 * DEG); } ex.z = R.G.at(ex.x, ex.y) + 2.5; el.classList.add('w3-explore'); dirty = 3; wake();
  }
  function stopExplore() { back = { from: R.camState(), t: 0, d: RM.matches ? .01 : 1.5 }; ex = null; el.classList.remove('w3-explore', 'is-drag'); dirty = 3; wake(); }
  function bindExplore(cv) {
    var P = {}, n = 0, lx = 0, ly = 0, ld = 0, lt = 0; function list() { return Object.keys(P).map(function (k) { return P[k]; }); }
    function mid() { var a = list(); if (a.length < 2) return [a[0].x, a[0].y, 0]; return [(a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2, Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y)]; }
    cv.addEventListener('pointerdown', function (e) { if (!ex) return; P[e.pointerId] = { x: e.clientX, y: e.clientY }; n = list().length; var m = mid(); lx = m[0]; ly = m[1]; ld = m[2]; ex.va = ex.ve = 0; ex.fly = null; try { cv.setPointerCapture(e.pointerId); } catch (x) { } el.classList.add('is-drag'); });
    cv.addEventListener('pointermove', function (e) { if (!ex || !P[e.pointerId]) return; P[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mid(), dx = m[0] - lx, dy = m[1] - ly, now = performance.now(), dt = Math.max(8, now - lt); lt = now; lx = m[0]; ly = m[1]; var pan = n > 1 || e.shiftKey || (e.buttons & 2); if (n > 1 && ld > 0 && m[2] > 0) { ex.d = clamp(ex.d * ld / m[2], 18, 2600); ld = m[2]; } if (pan) { var k = ex.d * .0016, c = Math.cos(ex.az), s = Math.sin(ex.az); ex.x += (dx * c - dy * s) * k; ex.y += (-dx * s - dy * c) * k; ex.x = clamp(ex.x, -900, 1300); ex.y = clamp(ex.y, -700, 2700); } else { var a = dx * .0052, b = dy * .0042; ex.az += a; ex.el = clamp(ex.el + b, 4 * DEG, 86 * DEG); ex.va = a / dt * 1000; ex.ve = b / dt * 1000; } dirty = 3; wake(); });
    function up(e) { if (!P[e.pointerId]) return; delete P[e.pointerId]; n = list().length; if (n) { var m = mid(); lx = m[0]; ly = m[1]; ld = m[2]; } else { el.classList.remove('is-drag'); if (ex && performance.now() - lt > 90) ex.va = ex.ve = 0; } wake(); } cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', function (e) { if (ex) e.preventDefault(); });
    cv.addEventListener('wheel', function (e) { if (!ex || !(e.ctrlKey || e.metaKey)) return; e.preventDefault(); ex.vd += clamp(e.deltaY, -60, 60) * .010; ex.fly = null; wake(); }, { passive: false });
  }
  function flyLabel(l) { if (!ex || !l.fly) return; ex.fly = { t: 0, d: RM.matches ? .01 : 1.9, a: [ex.x, ex.y, ex.z, ex.d, ex.el, ex.az], b: [l.at[0], l.at[1], (l.id === 'church' ? 3.2 : R.G.at(l.at[0], l.at[1]) + 2), l.fly[0], l.fly[1] * DEG, l.fly[2] * DEG] }; var da = ex.fly.b[5] - ex.fly.a[5]; ex.fly.b[5] = ex.fly.a[5] + Math.atan2(Math.sin(da), Math.cos(da)); ex.va = ex.ve = 0; wake(); }

  /* 매 화면 */
  function loop(now) {
    raf = 0; if (disposed || !R || !vis || document.hidden) return; var dt = last ? Math.min(.1, (now - last) / 1000) : .016; last = now; tm += dt; var act = false, i;
    if (playing) { tPlay += dt; var tl = TL[TL.length - 1][0]; cur = tgt = tw(Math.min(tPlay, tl), tmp1)[0]; if (tPlay >= tl) playing = false; act = true; emitStep(cur); }
    else if (tween) { tween.t += dt; var u = clamp(tween.t / tween.d, 0, 1); u = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; cur = tgt = mix(tween.a, tween.b, u); if (tween.t >= tween.d) tween = null; act = true; emitStep(cur); }
    else if (Math.abs(tgt - cur) > 2e-5) { cur += (tgt - cur) * (1 - Math.exp(-dt * 5.2)); if (Math.abs(tgt - cur) < 4e-5) cur = tgt; act = true; emitStep(cur); }
    if (ex) { if (ex.mix < 1) { ex.mix = Math.min(1, ex.mix + dt / .7); act = true; } if (ex.fly) { var f = ex.fly; f.t += dt; u = clamp(f.t / f.d, 0, 1); u = u * u * u * (u * (u * 6 - 15) + 10); var hop = Math.sin(u * Math.PI) * Math.min(320, Math.hypot(f.a[0] - f.b[0], f.a[1] - f.b[1]) * .32); ex.x = mix(f.a[0], f.b[0], u); ex.y = mix(f.a[1], f.b[1], u); ex.z = mix(f.a[2], f.b[2], u); ex.d = Math.exp(mix(Math.log(f.a[3]), Math.log(f.b[3]), u)) + hop; ex.el = mix(f.a[4], f.b[4], u); ex.az = mix(f.a[5], f.b[5], u); if (f.t >= f.d) ex.fly = null; act = true; } else { if (!el.classList.contains('is-drag') && (Math.abs(ex.va) > .003 || Math.abs(ex.ve) > .003)) { ex.az += ex.va * dt; ex.el = clamp(ex.el + ex.ve * dt, 4 * DEG, 86 * DEG); var dm = Math.exp(-dt * 3.4); ex.va *= dm; ex.ve *= dm; act = true; } if (Math.abs(ex.vd) > .002) { ex.d = clamp(ex.d * Math.exp(ex.vd * dt * 4), 18, 2600); ex.vd *= Math.exp(-dt * 7); act = true; } var gz = R.G.at(ex.x, ex.y) + 2.5; if (Math.abs(gz - ex.z) > .02) { ex.z += (gz - ex.z) * (1 - Math.exp(-dt * 6)); act = true; } } }
    if (back) { back.t += dt; act = true; }
    for (i = 0; i < 4; i++) { var di = insT[i] - insC[i]; if (Math.abs(di) > .25) { insC[i] += di * (1 - Math.exp(-dt * 5)); act = true; } else insC[i] = insT[i]; }
    if (act) { dirty = Math.max(dirty, 2); lastAct = now; } var amb = !lite && !RM.matches && !R.endFull && now - lastAct < 12000; if (dirty > 0 || amb) R.frame(dt, tm, act); if (dirty > 0) dirty--;
    if (back && back.t >= back.d) back = null;
    if (act || dirty > 0 || el.classList.contains('is-drag')) raf = requestAnimationFrame(loop); else if (amb) idle = setTimeout(function () { idle = 0; if (!raf) raf = requestAnimationFrame(loop); }, 34); else last = 0;
  }

  /* 장면 만들기 */
  async function build() {
    await load(); if (disposed) return; T = window.THREE; var D = window.W3D, cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); root.insertBefore(cv, root.firstChild);
    var dprMax = lite ? 1.6 : 2, qk = 1, rd, LOD = []; function ratio() { return Math.max(.7, Math.min(window.devicePixelRatio || 1, dprMax, Math.sqrt((lite ? 2.4e6 : 3.7e6) / (W * H))) * qk); } patchChunks();
    rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: opts.allowSlow ? false : true }); rd.outputEncoding = T.sRGBEncoding; rd.toneMapping = T.CustomToneMapping; rd.toneMappingExposure = .60; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.shadowMap.autoUpdate = false; rd.info.autoReset = true;
    var maxA = Math.min(lite ? 4 : 8, rd.capabilities.getMaxAnisotropy()), maxT = rd.capabilities.maxTextureSize, names = ['t0', 't1', 't2', 'tm', 'tmid', 'tfar'], got = await Promise.all(names.map(function (n) { return loadTex(D.tex[n], { aniso: maxA }); })), tex = {}; names.forEach(function (n, i) { tex[n] = got[i]; }); if (disposed) return;
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, 1, 26000), G = Ground(D), noise = noiseTex(); sc.fog = new T.FogExp2(0xffffff, .0001); await tick();
    var LM = function (o) { o.dithering = true; return new T.MeshLambertMaterial(o); }, mats = { tile: LM({ map: texTile(), vertexColors: true, side: T.DoubleSide }), that: LM({ map: texThatch(), vertexColors: true }), wall: LM({ map: texWalls(), vertexColors: true }), at: LM({ map: texChurch(), vertexColors: true }), brick: LM({ map: texBrick(), vertexColors: true }), plain: LM({ vertexColors: true }), car: LM({ vertexColors: true }), leaf: LM({ color: new T.Color(1.62, 1.55, 1.40), map: texLeaf(), vertexColors: true, alphaTest: .42, side: T.DoubleSide }), lump: LM({ vertexColors: true }) };
    mats.leaf.onBeforeCompile = mats.lump.onBeforeCompile = function (s) { if (this === mats.lump) { s.uniforms.tn = { value: noise }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n uniform sampler2D tn;').replace('#include <color_fragment>', '#include <color_fragment>\n { vec3 nw = normalize( vNormal ); vec2 a1 = vFogW.xz * .115 + vFogW.y * vec2( .083, -.061 ), a2 = vec2( vFogW.x + vFogW.z * .6, vFogW.y * 1.3 ) * .17; float l1 = texture2D( tn, a1 ).r, l2 = texture2D( tn, a2 ).g, lv = l1 * .5 + l2 * .5; float dl = length( vFogW - w3Cam() ), k = 1. - smoothstep( 260., 1500., dl ); float cn = texture2D( tn, vFogW.xz * .021 + vFogW.y * .017 ).g; diffuseColor.rgb *= .62 + cn * .72; float nv = abs( dot( nw, normalize( vViewPosition ) ) ); if ( k > .02 && nv < .52 * k && texture2D( tn, a1 * 2.3 ).r > nv * 1.75 + .12 ) discard; diffuseColor.rgb *= mix( 1., .42 + lv * 1.2, .35 + .65 * k ); }'); } s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal' + (this === mats.lump ? ' + ( viewMatrix * vec4( 0., .75, 0., 0. ) ).xyz' : '') + ' ); vec3 geometryNormal = normal; float faceDirection = 1.;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n { vec3 vS = normalize( ( viewMatrix * vec4( ' + f3(SUN) + ', 0. ) ).xyz ); float bk = pow( max( dot( -normalize( vViewPosition ), vS ), 0. ), 2.5 ); reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.25, 1.05, .45 ) * bk * .55; }'); }; mats.leaf.customProgramCacheKey = function () { return 'w3leaf'; }; mats.lump.customProgramCacheKey = function () { return 'w3lump'; };
    /* 빛 */
    var hemi = new T.HemisphereLight(0xffffff, 0xffffff, .78); hemi.color.setRGB(.70, .79, .95); hemi.groundColor.setRGB(.46, .39, .28); sc.add(hemi); var amb = new T.AmbientLight(0xffffff, .16); amb.color.setRGB(.95, .92, 1); sc.add(amb);
    function sun(cx, cy, hN, hE, sz, rad, bias, nb) { var L = new T.DirectionalLight(0xffffff, 2.55); L.color.setRGB(1, .82, .56); L.target.position.set(cx, 0, -cy); L.position.set(cx + SUN[0] * 900, SUN[1] * 900, -cy + SUN[2] * 900); L.castShadow = true; var c = L.shadow.camera, v = hE * Math.sin(SUN_EL) + 34; c.left = -hN; c.right = hN; c.top = v; c.bottom = -v; c.near = 100; c.far = 2200; sz = Math.min(sz, maxT); L.shadow.mapSize.set(sz, sz); L.shadow.radius = rad; L.shadow.bias = bias; L.shadow.normalBias = nb; sc.add(L); sc.add(L.target); return L; }
    sun(-40, 80, 470, 560, lite ? 2048 : 4096, 1.4, -.00012, .22); sun(-6, 0, 62, 70, 2048, lite ? 1.3 : 2.0, -.00006, .035); sun(690, 1330, 870, 420, lite ? 1536 : 4096, 1.3, -.00016, .3);
    /* 땅과 물 */
    sc.add(skyDome(noise)); var far = terrainFar(D, G, tex, noise); sc.add(far); await tick(); var ter = terrainNear(D, G, tex, noise, false); sc.add(ter); await tick(); sc.add(ricePads(D, G, tex, noise)); var wat = water(D, noise); sc.add(wat); await tick();
    village(D, G, mats).forEach(function (g, i) { sc.add(g.mesh([mats.tile, mats.that, mats.wall][i])); }); await tick(); var ch = church(D, G, lite); buses(D, G, ch.pl); sc.add(ch.tile.mesh(mats.tile), ch.that.mesh(mats.that), ch.at.mesh(mats.at), ch.pl.mesh(mats.plain), ch.br.mesh(mats.brick), ch.wl.mesh(mats.wall)); await tick(); forest(D, G, mats, lite).forEach(function (m) { sc.add(m); if (m.userData.lod) LOD.push(m); }); await tick(); sc.add(cars(D, G, mats));
    var rt = routeLine(D, G, noise), bea = beacon(); sc.add(rt.glow, rt.line, bea); if (disposed) return;
    /* 이름표 */
    var lay = document.createElement('div'); lay.className = 'w3-labels'; var LB = opts.labels === false ? [] : LABELS.map(function (l) { var o = {}; for (var k in l) o[k] = l[k]; if (o.ri !== undefined) { var i = o.ri * 3, q = D.route.p; o.at = [q[i], q[i + 1], G.at(q[i], q[i + 1]) + 3]; } o.t = TX.labels[o.id] || o.id; o.at = [o.at[0], o.at[1], o.k === 'place' ? Math.max(o.at[2], G.at(o.at[0], o.at[1]) + 3) : o.at[2]]; var e = document.createElement('div'); e.className = 'w3-label w3-label--' + o.k + (o.fly ? ' is-fly' : ''); e.setAttribute('data-id', o.id); e.innerHTML = '<b></b><i></i>'; e.firstChild.textContent = o.t; lay.appendChild(e); o.e = e; o.on = false; if (o.fly) e.addEventListener('click', function () { flyLabel(o); }); return o; }); root.appendChild(lay);
    /* 끝 장면 */
    var endL = document.createElement('div'); endL.className = 'w3-end'; root.insertBefore(endL, lay); var still = null, vid = null, vsrc = ''; if (opts.endStill) { still = document.createElement('img'); still.alt = ''; still.decoding = 'async'; still.src = opts.endStill; endL.appendChild(still); }
    function endLayout() { var part = W / 780 * 1080 < H, s = part ? W / 780 : Math.max(W / 1920, H / 1080), vw = W / s, cx = vw >= 1919 ? 960 : clamp(END.cx, vw / 2, 1920 - vw / 2), yc = part ? Math.min(H * .33, 540 * s + 40) : H / 2, tp = yc - 540 * s, bt = yc + 540 * s, mk = part ? 'linear-gradient(to bottom,transparent ' + tp.toFixed(1) + 'px,#000 ' + (tp + 64).toFixed(1) + 'px,#000 ' + (bt - 130 * s * 2).toFixed(1) + 'px,transparent ' + bt.toFixed(1) + 'px)' : 'none', m = opts.endVideoM && W / H < 1.05, src = m ? opts.endVideoM : opts.endVideo; if (still) still.style.cssText = 'width:' + 1920 * s + 'px;height:' + 1080 * s + 'px;left:' + (W / 2 - cx * s) + 'px;top:' + tp + 'px'; endL.style.webkitMaskImage = endL.style.maskImage = mk; if (src && src !== vsrc) { vsrc = src; if (vid) endL.removeChild(vid); vid = document.createElement('video'); vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.preload = 'metadata'; vid.style.opacity = 0; vid.addEventListener('loadeddata', function () { vid.ok = true; endLayout(); }); vid.addEventListener('error', function () { vid.ok = false; vid.style.opacity = 0; }); vid.src = src; endL.appendChild(vid); } if (vid) { var asp = vid.videoWidth ? vid.videoWidth / vid.videoHeight : 16 / 9, w = 1080 * asp, x0 = asp < 1.5 ? END.cx - w / 2 : 0; if (asp >= 1.5) w = 1920; vid.style.width = w * s + 'px'; vid.style.height = 1080 * s + 'px'; vid.style.left = (W / 2 - (cx - x0) * s) + 'px'; vid.style.top = tp + 'px'; vid.style.objectFit = 'cover'; } return { s: s, cx: cx, yc: yc, part: part }; }
    var EL = null, endOp = -1; function endSet(o) { if (Math.abs(o - endOp) < .002 && !(o === 0 && endOp !== 0) && !(o === 1 && endOp !== 1)) return; endOp = o; endL.style.opacity = still || (vid && vid.ok) ? o.toFixed(3) : 0; if (vid) { if (o > .02) { vid.preload = 'auto'; if (vid.paused && !vid.ended) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { }); } if (vid.ok) vid.style.opacity = 1; } else if (o === 0) { vid.pause(); if (vid.ok && vid.currentTime > .05) { try { vid.currentTime = 0; } catch (e) { } } vid.style.opacity = 0; } } }
    /* 카메라 */
    var CK = cameraKeys(D, G), sp = spline(CK.k, 7), o7 = new Float64Array(7), qA = new T.Quaternion(), qB = new T.Quaternion(), qE = new T.Quaternion(), m4 = new T.Matrix4(), vP = new T.Vector3(), vT = new T.Vector3(), UP = new T.Vector3(0, 1, 0), vF = new T.Vector3(); (function () { var a = END.yaw, b = END.pit, c = END.rol, f = new T.Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), -Math.cos(a) * Math.cos(b)), r = new T.Vector3(Math.cos(a), 0, Math.sin(a)), u = new T.Vector3().crossVectors(r, f); var r2 = r.clone().multiplyScalar(Math.cos(c)).addScaledVector(u, Math.sin(c)), u2 = u.clone().multiplyScalar(Math.cos(c)).addScaledVector(r, -Math.sin(c)); m4.makeBasis(r2, u2, f.clone().negate()); qE.setFromRotationMatrix(m4); })();
    var headKeys = spline([[0, 0], [.13, 0], [.285, rt.len[442]], [.35, rt.len[505]], [.56, rt.len[760]], [.685, rt.len[838]], [.79, rt.total + 6], [1, rt.total + 6]], 1), cs = { p: new T.Vector3(), q: new T.Quaternion(), fov: 40, w: 0 };
    function poseAt(p, out) { sp(p, o7); var nb = clamp((1 - W / H) / .5, 0, 1) * ss(.775, .835, p) * (1 - ss(.885, .94, p)); if (nb > 0) { nb = 1 + .55 * nb; o7[0] = o7[3] + (o7[0] - o7[3]) * nb; o7[1] = o7[4] + (o7[1] - o7[4]) * nb; o7[2] = o7[5] + (o7[2] - o7[5]) * nb + (nb - 1) * 6.4; } out.p.set(o7[0], Math.max(o7[2], G.at(o7[0], o7[1]) + 2.2), -o7[1]); vT.set(o7[3], o7[5], -o7[4]); m4.lookAt(out.p, vT, UP); out.q.setFromRotationMatrix(m4); var w = ss(P_END - .045, P_END, p); if (w > 0) out.q.slerp(qE, w); out.fov = o7[6]; out.w = w; return out; }
    function apply(c) { cam.position.copy(c.p); cam.quaternion.copy(c.q); var asp = W / H, k = asp < 1.45 ? clamp(Math.pow(1.45 / asp, .62), 1, 1.95) : 1, f1 = 2 * Math.atan(Math.tan(c.fov * DEG / 2) * k), f2 = 2 * Math.atan(H / 2 / (END.f * EL.s)); cam.fov = 2 * Math.atan(mix(Math.tan(f1 / 2), Math.tan(f2 / 2), c.w)) / DEG; cam.aspect = asp; var gh = Math.max(1, c.p.y - G.at(c.p.x, -c.p.z)); cam.near = clamp(gh * .16, .4, 24); cam.updateProjectionMatrix(); var ins = insC, sx = (ins[0] - ins[2]) / W * (1 - c.w) + c.w * 2 * (960 - EL.cx) * EL.s / W, sy = (ins[3] - ins[1]) / H * (1 - c.w) + c.w * (H - 2 * EL.yc) / H; cam.projectionMatrix.elements[8] = -sx; cam.projectionMatrix.elements[9] = -sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true); }
    var csB = { p: new T.Vector3(), q: new T.Quaternion(), fov: 40, w: 0 }, csX = { p: new T.Vector3(), q: new T.Quaternion(), fov: 40, w: 0 };
    function exPose(out) { var ce = Math.cos(ex.el), x = ex.x + Math.sin(ex.az) * ce * ex.d, y = ex.y + Math.cos(ex.az) * ce * ex.d, z = ex.z + Math.sin(ex.el) * ex.d; z = Math.max(z, G.at(x, y) + 2.4); out.p.set(x, z, -y); vT.set(ex.x, ex.z, -ex.y); m4.lookAt(out.p, vT, UP); out.q.setFromRotationMatrix(m4); out.fov = 40; out.w = 0; return out; }
    function blend(a, b, t, out) { out.p.lerpVectors(a.p, b.p, t); out.q.slerpQuaternions(a.q, b.q, t); out.fov = mix(a.fov, b.fov, t); out.w = mix(a.w, b.w, t); return out; }
    var v3 = new T.Vector3(), boxes = [];
    function labels(p, force) {
      var n = LB.length, i, l, av = opts.avoid || [], topY = opts.labelTop || 4; boxes.length = 0; for (i = 0; i < av.length; i++) boxes.push(av[i]); for (i = 0; i < n; i++) { l = LB[i]; var s = !!ex; if (ex) s = l.k !== 'dist'; else for (var k = 0; k < l.p.length; k++) if (p >= l.p[k][0] && p <= l.p[k][1]) s = true; if (s) { v3.set(l.at[0], l.at[2] + (l.k === 'dist' ? 0 : 0), -l.at[1]); var d = v3.distanceTo(cam.position), dx = v3.x - cam.position.x, dy = v3.y - cam.position.y, dz = v3.z - cam.position.z; v3.project(cam); if (v3.z > 1 || v3.z < -1) s = false; else { l.x = (v3.x * .5 + .5) * W; l.y = (-v3.y * .5 + .5) * H; if (l.x < 8 || l.x > W - 8 || l.y < 30 || l.y > H - 4) s = false; else if (d > 60) for (var q = 1; q < 26 && s; q++) { var t = q / 27, gx = cam.position.x + dx * t, gz = cam.position.z + dz * t; if (G.at(gx, -gz) > cam.position.y + dy * t + 1.5) s = false; } if (ex && d > 4200) s = false; } l.d = d; } l.want = s; }
      LB.slice().sort(function (a, b) { return a.pr - b.pr; }).forEach(function (l) { if (!l.want) return show(l, false); if (!l.w) { l.w = l.e.offsetWidth; l.h = l.e.offsetHeight; } var me = l.k === 'church', w = l.w, h = l.h, x = clamp(l.x, w / 2 + 6, W - w / 2 - 6), pad = l.on ? 2 : 8, S = l.k === 'dist' ? [0] : me ? [30, 52, 78, 108, 142] : [18], st = 0, y = 0, bx = null, hit = true; if (Math.abs(x - l.x) > w / 2 - 6) return show(l, false); if (me && l.st) S.unshift(l.st); for (var c = 0; c < S.length && hit; c++) { st = S[c]; y = l.y - st - h; if (y < topY) continue; bx = [x - w / 2 - pad, y - pad, x + w / 2 + pad, (me ? y + h : l.y) + pad]; hit = false; for (var i = 0; i < boxes.length; i++) { var b = boxes[i]; if (bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1]) { hit = true; break; } } } if (hit) { l.st = 0; return show(l, false); } l.st = st; boxes.push(bx); l.e.style.setProperty('--w3-stem', st + 'px'); l.e.firstChild.nextSibling.style.left = (l.x - x + w / 2) + 'px'; l.e.style.transform = 'translate3d(' + (Math.round((x - w / 2) * 10) / 10) + 'px,' + (Math.round(y * 10) / 10) + 'px,0)'; show(l, true); });
    } function show(l, v) { if (l.on === v) return; l.on = v; l.e.classList.toggle('is-on', v); }
    var ftN = 0, ftS = 0, slow = 0, shadeOK = false;
    function frame(dt, tm, act) {
      var p = cur, c; if (ex) { exPose(csX); if (ex.mix < 1) { var a = ex.from, t = ss(0, 1, ex.mix); csB.p.set(a.x, a.z, -a.y); csB.q.copy(a.q); csB.fov = a.fov; csB.w = a.w; c = blend(csB, csX, t, cs); } else c = csX; } else { poseAt(p, cs); c = cs; if (back) { var u = ss(0, 1, back.t / back.d), f = back.from; csB.p.set(f.x, f.z, -f.y); csB.q.copy(f.q); csB.fov = f.fov; csB.w = f.w; c = blend(csB, { p: cs.p.clone(), q: cs.q.clone(), fov: cs.fov, w: cs.w }, u, cs); } }
      apply(c); cs.last = c; var op = ex || back ? 0 : ss(P_END + .006, P_END + .042, p); R.endFull = op >= .999 && !EL.part && !!(still || (vid && vid.ok)); endSet(op); wat.material.uniforms.tm.value = tm;
      var hd = ex ? rt.total + 6 : headKeys(p, tmp1)[0], px = 2 * Math.tan(cam.fov * DEG / 2) / H, ro = ex ? .85 : (1 - ss(.80, .845, p)); [rt.glow, rt.line].forEach(function (m) { m.visible = hd > 1 && ro > .01; var U = m.material.uniforms; U.hd.value = hd; U.tm.value = tm; U.op.value = ro; U.px.value = px; });
      var bx = CH.x - cam.position.x, bz = -CH.y - cam.position.z, bd = Math.hypot(bx, bz); bea.position.set(CH.x, 8, -CH.y); bea.rotation.y = Math.atan2(-bx, -bz); bea.scale.set(Math.max(.5, bd * px * 13), clamp(bd * .11, 14, 210), 1); bea.material.uniforms.op.value = ss(70, 190, bd) * .95; bea.visible = bd > 70; bea.updateMatrix();
      if (!R.endFull) { if (shadeOK) for (var li = 0; li < LOD.length; li++) { var lm = LOD[li], ld = lm.userData.lod, lo = Math.max(0, cam.position.distanceTo(ld.c) - ld.r) > ld.d * (lm.visible ? .94 : 1.06); if (lo !== lm.visible) { lm.visible = lo; ld.hi.visible = !lo; } } rd.render(sc, cam); shadeOK = true; if (act && dt > 0 && dt < .09) { ftN++; ftS += dt; if (ftN >= 45) { var av = ftS / ftN; R.avg = av; ftN = ftS = 0; if (av > .041 && qk > .6 && !opts.fixed) { slow++; if (slow > 1) { slow = 0; qk *= .84; rd.setPixelRatio(ratio()); rd.setSize(W, H, false); } } else slow = 0; } } }
      labels(p); lay.style.opacity = op > .3 ? 0 : 1;
    }
    R = { canvas: cv, G: G, frame: frame, endFull: false, avg: 0, endPause: function () { if (vid) vid.pause(); }, resize: function () { EL = endLayout(); rd.setPixelRatio(ratio()); rd.setSize(W, H, false); LB.forEach(function (l) { l.w = 0; }); }, camState: function () { var c = cs.last || cs; vF.set(0, 0, -1).applyQuaternion(c.q); return { x: c.p.x, y: -c.p.z, z: c.p.y, q: c.q.clone(), dir: [vF.x, -vF.z, vF.y], fov: c.fov, w: c.w }; }, free: function () { sc.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); names.forEach(function (n) { tex[n].dispose(); }); noise.dispose(); rd.dispose(); if (rd.forceContextLoss) rd.forceContextLoss(); }, rd: rd, sc: sc, cam: cam, CK: CK, setKeys: function (k) { sp = spline(k, 7); dirty = 3; wake(); }, mats: mats, hemi: hemi, amb: amb, cs: cs, apply: apply, poseAt: poseAt, dirty: function () { dirty = 3; wake(); }, LB: LB, rt: rt }; ctl._r = R;
    bindExplore(cv); cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (!disposed) noGL(new Error('context lost')); }); R.resize(); poseAt(cur, cs); apply(cs); rd.compile(sc, cam); await tick(); if (disposed) return; rd.shadowMap.needsUpdate = true; frame(0, 0, false);
    readyOK = true; el.classList.add('w3-ready'); res(ctl); emitStep(cur); if (opts.onReady) opts.onReady(ctl); dirty = 3; wake();
  }
  (async function () { try { var t = document.createElement('canvas'), ok = window.WebGLRenderingContext && (t.getContext('webgl2') || t.getContext('webgl')); if (!ok) throw new Error('WebGL'); var lc = ok.getExtension('WEBGL_lose_context'); if (lc) lc.loseContext(); await tick(); await build(); } catch (e) { if (!disposed) noGL(e); } })();
  return ctl;
}
/* ================================================================ 오시는 길 페이지: <section data-way3d> 를 찾아 붙인다 */
function page(sec) {
  if (sec._way) return sec._way;
  var U = TX.ui, html = document.documentElement, q = function (s) { return sec.querySelector(s); }, qa = function (s) { return [].slice.call(sec.querySelectorAll(s)); };
  var stage = q('[data-stage]'), el = q('[data-w3]'), caps = qa('[data-cap]'), navs = qa('[data-go]'), bP = q('[data-play]'), bE = q('[data-explore]'), hint = q('[data-hint]'), stat = q('[data-status]'), bar = q('[data-bar]'), row = q('[data-ctl]'), nav = q('nav'), atN = q('[data-now]');
  var mq = function (s) { return window.matchMedia ? matchMedia(s) : { matches: false }; }, rm = mq('(prefers-reduced-motion: reduce)'), touch = mq('(pointer: coarse)').matches, ctl = null, lastY = -9, exY = 0, said = '', stepI = 0;
  var opts = { endVideo: BASE + 'video/way-end.mp4', endVideoM: BASE + 'video/way-end-m.mp4', endStill: BASE + 'img/way-end.webp', inset: [0, 0, 0, 0], avoid: [], labelTop: 8, onStep: onStep, onProgress: onProg, onReady: onReady }, ov = sec.getAttribute('data-way3d'); if (ov && ov.charAt(0) === '{') { ov = JSON.parse(ov); for (var k in ov) opts[k] = ov[k]; }
  html.style.scrollBehavior = 'auto';
  function y0() { return sec.getBoundingClientRect().top + window.pageYOffset; } function range() { return Math.max(1, sec.offsetHeight - stage.offsetHeight); }
  function toP(p) { var y = Math.round(y0() + p * range()); if (y === lastY) return; lastY = y; window.scrollTo(0, y); }
  function onScroll() { if (!ctl || ctl.moving) return; var y = window.pageYOffset; if (Math.abs(y - lastY) < 2) return; if (ctl.exploring) { if (Math.abs(y - exY) < window.innerHeight * .4) return; explore(false); } lastY = -9; ctl.progress(clamp((y - y0()) / range(), 0, 1)); }
  function stop(e) { if (!ctl || !ctl.moving) return; if (e.type === 'keydown' && !/^(Arrow|Page|Home|End| )/.test(e.key)) return; if (e.type === 'keydown' && e.key === ' ' && /^(BUTTON|A)$/.test(e.target.tagName)) return; ctl.pause(); lastY = -9; say(); }
  function onStep(i) { stepI = i; if (atN) atN.textContent = (i + 1) + '/' + STEPS.length + ' ' + TX.nav[i]; sec.setAttribute('data-at', STEPS[i].id); caps.forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-cap') === STEPS[i].id); }); navs.forEach(function (b, j) { if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.classList.toggle('is-past', j < i); }); layout(); }
  function onProg(p) { if (ctl && ctl.moving) toP(p); if (bar) { var i = 0; while (i < STEP_P.length - 2 && p >= STEP_P[i + 1]) i++; bar.style.transform = 'scaleX(' + clamp((i + clamp((p - STEP_P[i]) / (STEP_P[i + 1] - STEP_P[i]), 0, 1)) / (STEP_P.length - 1), 0, 1).toFixed(4) + ')'; } say(); }
  function onReady() { stat.textContent = ''; stat.hidden = true; sec.classList.add('is-ready'); if (el.classList.contains('w3-nogl')) { sec.classList.add('is-still'); stat.hidden = false; stat.textContent = U.nogl; onStep(0); } }
  function say() { if (!ctl) return; var end = ctl.p > .985, t = ctl.playing ? U.pause : end ? U.replay : rm.matches ? U.next : U.play; if (t === said) return; said = t; bP.lastElementChild.textContent = t; bP.classList.toggle('is-on', ctl.playing); }
  function rect(e) { var a = e.getBoundingClientRect(), b = stage.getBoundingClientRect(); return [a.left - b.left - 6, a.top - b.top - 6, a.right - b.left + 6, a.bottom - b.top + 6]; }
  /* 상자가 아니라 글자가 실제로 놓인 자리 */
  function ink(e) { var b = stage.getBoundingClientRect(), out = []; [].forEach.call(e.children, function (c) { var g = document.createRange(), l = 1e9, t = 1e9, R = -1e9, B = -1e9; g.selectNodeContents(c); [].forEach.call(g.getClientRects(), function (q) { if (q.width < 2) return; l = Math.min(l, q.left); t = Math.min(t, q.top); R = Math.max(R, q.right); B = Math.max(B, q.bottom); }); if (R > l) out.push([l - b.left - 8, t - b.top - 2, R - b.left + 8, B - b.top + 4]); }); return out; }
  function layout(now) {
    if (!ctl) return; var W = stage.clientWidth, H = stage.clientHeight, top = document.querySelector('.top'), hd = top ? top.offsetHeight : 0, wide = W / H > 1.15 && W > 880, on = !ctl.exploring; opts.labelTop = hd + 8;
    var txt = []; if (on) caps.forEach(function (c) { if (c.classList.contains('is-on')) txt = ink(c); }); var low = H - Math.min.apply(null, txt.map(function (q) { return q[1]; }).concat(H * .62));
    opts.avoid = (on ? txt : [rect(hint)]).concat([rect(row)], on && nav ? [rect(nav)] : []);
    ctl.inset(!on ? [0, hd, 0, 0] : wide ? [STEPS[stepI].id === 'church' ? Math.min(W * .43, 760) : Math.min(W * .24, 420), hd, 0, 0] : [0, hd, 0, W < 620 ? Math.min(low, H * .66) : H * .38], now === true);   /* 휴대전화에서는 글 위에 남은 자리 한가운데에 마을이 오게 한다 */
  }
  function explore(on) { ctl.explore(on); exY = window.pageYOffset; sec.classList.toggle('is-explore', on); bE.textContent = on ? U.exploreEnd : U.explore; hint.hidden = !on; hint.textContent = touch ? U.hintTouch : U.hintMouse; layout(); say(); }
  bP.addEventListener('click', function () { if (ctl.playing) { ctl.pause(); say(); return; } if (rm.matches) { var n = ctl.p > .985 ? 0 : Math.min(stepI + 1, STEPS.length - 1); toP(STEP_P[n]); ctl.goTo(n); return; } ctl.play(); say(); });
  bE.addEventListener('click', function () { explore(!ctl.exploring); });
  navs.forEach(function (b, i) { b.addEventListener('click', function () { if (ctl.exploring) explore(false); if (rm.matches) toP(STEP_P[i]); ctl.goTo(i); say(); }); });
  window.addEventListener('scroll', onScroll, { passive: true }); ['wheel', 'touchmove', 'keydown'].forEach(function (t) { window.addEventListener(t, stop, { passive: true }); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ctl && ctl.exploring) explore(false); }); window.addEventListener('resize', function () { layout(true); });
  stat.hidden = false; stat.textContent = U.loading; bE.textContent = U.explore; ctl = mount(el, opts); layout(true); onScroll(); say(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); });
  sec._way = ctl; return ctl;
}
window.Way3D = { STEPS: STEPS, TEXT: TEXT, lang: LANG, base: BASE, mount: mount, page: page, load: load, credits: TX.credits };
(function () { function auto() { [].forEach.call(document.querySelectorAll('[data-way3d]'), page); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto(); })();
})();
