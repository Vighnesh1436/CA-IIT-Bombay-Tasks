(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU = Math.PI * 2;

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pt(a, r) { return (r * Math.cos(a)).toFixed(2) + ',' + (r * Math.sin(a)).toFixed(2); }

  /* =====================================================
     CYBORG EYE
     ===================================================== */
  function buildCyberEye(svg, u) {
    svg.innerHTML = '';
    var defs = el('defs', {}, svg);
    defs.innerHTML =
      '<radialGradient id="iris' + u + '" cx="0" cy="0" r="172" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#1a0c00"/><stop offset=".38" stop-color="#7a3a00"/>' +
        '<stop offset=".62" stop-color="#e88a00"/><stop offset=".84" stop-color="#ffc247"/>' +
        '<stop offset=".95" stop-color="#9a5400"/><stop offset="1" stop-color="#2a1400"/></radialGradient>' +
      '<radialGradient id="glass' + u + '" cx=".36" cy=".3" r=".8">' +
        '<stop offset="0" stop-color="#9cc8ff" stop-opacity=".6"/><stop offset=".45" stop-color="#2a4c80" stop-opacity=".22"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="dome' + u + '" cx="0" cy="0" r="300" gradientUnits="userSpaceOnUse">' +
        '<stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".92" stop-color="#000" stop-opacity=".4"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>' +
      '<linearGradient id="metal' + u + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#f1f6f8"/><stop offset=".3" stop-color="#7b868f"/>' +
        '<stop offset=".6" stop-color="#2a3239"/><stop offset="1" stop-color="#b4bec5"/></linearGradient>' +
      '<linearGradient id="bA' + u + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#59636b"/><stop offset=".5" stop-color="#252c32"/><stop offset="1" stop-color="#0d1115"/></linearGradient>' +
      '<linearGradient id="bB' + u + '" x1="1" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#7b868f"/><stop offset=".5" stop-color="#323a41"/><stop offset="1" stop-color="#12171b"/></linearGradient>' +
      '<linearGradient id="scan' + u + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffb224" stop-opacity="0"/><stop offset=".5" stop-color="#ffb224" stop-opacity=".75"/>' +
        '<stop offset="1" stop-color="#ffb224" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="recess' + u + '" cx="0" cy="0" r="200" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#10161b"/><stop offset="1" stop-color="#000"/></radialGradient>' +
      '<clipPath id="well' + u + '"><circle r="292"/></clipPath>' +
      '<clipPath id="recessClip' + u + '"><circle r="192"/></clipPath>' +
      '<filter id="soft' + u + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>' +
      '<filter id="soft2' + u + '"><feGaussianBlur stdDeviation="2"/></filter>';

    var root = el('g', { 'clip-path': 'url(#well' + u + ')' }, svg);
    el('circle', { r: 300, fill: '#04060a' }, root);

    // outer tick ring
    var ticks = el('g', { 'class': 'spin-slow' }, root);
    for (var i = 0; i < 90; i++) {
      var a = i / 90 * TAU, long = i % 5 === 0;
      var r1 = long ? 255 : 266, r2 = 284;
      el('line', {
        x1: (r1 * Math.cos(a)).toFixed(1), y1: (r1 * Math.sin(a)).toFixed(1),
        x2: (r2 * Math.cos(a)).toFixed(1), y2: (r2 * Math.sin(a)).toFixed(1),
        stroke: long ? '#ffb224' : '#46515b', 'stroke-width': long ? 3 : 2, 'stroke-opacity': long ? .85 : .9
      }, ticks);
    }
    // reticle
    var ret = el('g', { 'class': 'spin-rev' }, root);
    el('circle', { r: 240, fill: 'none', stroke: '#ffb224', 'stroke-opacity': .45, 'stroke-width': 1.5, 'stroke-dasharray': '3 9' }, ret);
    [45, 135, 225, 315].forEach(function (d) {
      el('path', { d: 'M232 -14 L246 0 L232 14', fill: 'none', stroke: '#ffb224', 'stroke-width': 2.5, transform: 'rotate(' + d + ')' }, ret);
    });

    // mount ring + recess
    el('circle', { r: 207, fill: 'none', stroke: 'url(#metal' + u + ')', 'stroke-width': 18 }, root);
    el('circle', { r: 197, fill: 'none', stroke: '#000', 'stroke-opacity': .7, 'stroke-width': 5 }, root);
    el('circle', { r: 196, fill: 'url(#recess' + u + ')' }, root);

    // HUD text
    var hud = el('g', { fill: '#ffb224', 'fill-opacity': .85, style: 'font:600 13px var(--body),sans-serif;letter-spacing:.12em', 'text-anchor': 'middle' }, root);
    var t1 = el('text', { x: 0, y: -224 }, hud); t1.textContent = 'LUX 0.01';
    var t2 = el('text', { x: 0, y: 232 }, hud); t2.textContent = 'FOCUS LOCK';
    var t3 = el('text', { x: -228, y: 4 }, hud); t3.textContent = 'S4';
    var t4 = el('text', { x: 228, y: 4 }, hud); t4.textContent = '12×';

    // moving iris assembly
    var clipG = el('g', { 'clip-path': 'url(#recessClip' + u + ')' }, root);
    var gMove = el('g', {}, clipG);
    el('circle', { r: 176, fill: 'url(#iris' + u + ')' }, gMove);

    var rand = rng(7 + u.length * 13);
    var str = el('g', { 'stroke-linecap': 'round' }, gMove);
    for (var s = 0; s < 190; s++) {
      var ang = rand() * TAU, ra = 112 + rand() * 12, rb = 130 + rand() * 46;
      var dark = rand() > .45;
      el('line', {
        x1: (ra * Math.cos(ang)).toFixed(1), y1: (ra * Math.sin(ang)).toFixed(1),
        x2: (rb * Math.cos(ang + (rand() - .5) * .06)).toFixed(1), y2: (rb * Math.sin(ang + (rand() - .5) * .06)).toFixed(1),
        stroke: dark ? '#3b1b00' : '#fff1b8', 'stroke-opacity': dark ? .35 + rand() * .3 : .12 + rand() * .25,
        'stroke-width': (.7 + rand() * 1.6).toFixed(1)
      }, str);
    }
    el('circle', { r: 150, fill: 'none', stroke: '#2a1200', 'stroke-opacity': .35, 'stroke-width': 2 }, gMove);
    el('circle', { r: 172, fill: 'none', stroke: '#1b0b00', 'stroke-opacity': .9, 'stroke-width': 10 }, gMove);

    // aperture blades
    var N = 8, ROUT = 122, blades = [];
    el('circle', { r: ROUT + 2, fill: '#0b0f12' }, gMove);
    for (var b = 0; b < N; b++) {
      blades.push(el('polygon', {
        fill: 'url(#' + (b % 2 ? 'bA' : 'bB') + u + ')', stroke: '#000', 'stroke-opacity': .8, 'stroke-width': 1.2
      }, gMove));
    }
    el('circle', { r: ROUT + 2, fill: 'none', stroke: 'url(#metal' + u + ')', 'stroke-width': 5 }, gMove);
    var pupil = el('polygon', { fill: '#000', stroke: '#000', 'stroke-width': 2 }, gMove);
    var lens = el('circle', { r: 40, fill: 'url(#glass' + u + ')' }, gMove);
    var core = el('circle', { r: 5, fill: '#ffb224', 'fill-opacity': .9, filter: 'url(#soft2' + u + ')' }, gMove);

    function setPupil(p) {
      var twist = p * 0.01, pts = [];
      for (var i = 0; i < N; i++) {
        var a0 = i / N * TAU + twist, a1 = (i + 1) / N * TAU + twist;
        var q = [pt(a0, p), pt(a1, p), pt(a1 + .62, ROUT), pt(a0 + .62, ROUT)];
        blades[i].setAttribute('points', q.join(' '));
        pts.push(pt(a0, p));
      }
      pupil.setAttribute('points', pts.join(' '));
      lens.setAttribute('r', (p * .92).toFixed(1));
    }

    // reflections (stay near the glass, shift a little against gaze)
    var gHi = el('g', {}, root);
    el('ellipse', { cx: -62, cy: -78, rx: 62, ry: 30, transform: 'rotate(-34 -62 -78)', fill: '#fff', 'fill-opacity': .34, filter: 'url(#soft' + u + ')' }, gHi);
    el('ellipse', { cx: -46, cy: -52, rx: 11, ry: 6, transform: 'rotate(-34 -46 -52)', fill: '#fff', 'fill-opacity': .9 }, gHi);
    el('circle', { cx: 52, cy: 62, r: 4, fill: '#bfe0ff', 'fill-opacity': .55 }, gHi);

    // dome shading and glass arc
    el('circle', { r: 292, fill: 'url(#dome' + u + ')' }, root);
    el('path', { d: 'M-170 -205 A262 262 0 0 1 80 -250', fill: 'none', stroke: '#fff', 'stroke-opacity': .22, 'stroke-width': 10, 'stroke-linecap': 'round', filter: 'url(#soft2' + u + ')' }, root);
    el('path', { d: 'M150 215 A262 262 0 0 1 -10 262', fill: 'none', stroke: '#9fd0ff', 'stroke-opacity': .16, 'stroke-width': 6, 'stroke-linecap': 'round', filter: 'url(#soft2' + u + ')' }, root);

    // scan line
    var scanClip = el('clipPath', { id: 'scanClip' + u }, defs); el('circle', { r: 196 }, scanClip);
    var sg = el('g', { 'clip-path': 'url(#scanClip' + u + ')' }, root);
    el('rect', { x: -200, y: -3, width: 400, height: 6, fill: 'url(#scan' + u + ')', 'class': 'scanline' }, sg);

    setPupil(46);
    return {
      look: function (x, y) {
        gMove.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')');
        gHi.setAttribute('transform', 'translate(' + (-x * .12).toFixed(1) + ',' + (-y * .12).toFixed(1) + ')');
      },
      pupil: setPupil,
      core: core
    };
  }

  /* =====================================================
     HUMAN EYE (for comparison)
     ===================================================== */
  function buildHumanEye(svg, u) {
    svg.innerHTML = '';
    var defs = el('defs', {}, svg);
    var almond = 'M-285 8 C-190 -150 -80 -190 0 -190 C 90 -190 190 -140 285 8 C 190 150 90 175 0 175 C -90 175 -190 150 -285 8 Z';
    defs.innerHTML =
      '<radialGradient id="skin' + u + '" cx="0" cy="0" r="700" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#c8957a"/><stop offset=".6" stop-color="#a87258"/><stop offset="1" stop-color="#6b4331"/></radialGradient>' +
      '<radialGradient id="scl' + u + '" cx="0" cy="0" r="290" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#f6f2ec"/><stop offset=".7" stop-color="#e9dfd3"/><stop offset="1" stop-color="#b08c7c"/></radialGradient>' +
      '<radialGradient id="hz' + u + '" cx="0" cy="0" r="114" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#2a1a0b"/><stop offset=".35" stop-color="#6d5020"/>' +
        '<stop offset=".7" stop-color="#8d7a3a"/><stop offset=".92" stop-color="#4a3a1a"/><stop offset="1" stop-color="#1a1209"/></radialGradient>' +
      '<linearGradient id="lid' + u + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#2a0f08" stop-opacity=".75"/><stop offset=".55" stop-color="#2a0f08" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="alm' + u + '"><path d="' + almond + '"/></clipPath>' +
      '<filter id="bl' + u + '"><feGaussianBlur stdDeviation="9"/></filter>' +
      '<filter id="bl2' + u + '"><feGaussianBlur stdDeviation="2.4"/></filter>';

    el('rect', { x: -2000, y: -2000, width: 4000, height: 4000, fill: 'url(#skin' + u + ')' }, svg);
    el('path', { d: 'M-290 -30 C-170 -230 100 -260 292 -20', fill: 'none', stroke: '#4a2418', 'stroke-opacity': .55, 'stroke-width': 16, filter: 'url(#bl' + u + ')' }, svg);
    el('path', { d: almond, fill: 'url(#scl' + u + ')' }, svg);

    var inner = el('g', { 'clip-path': 'url(#alm' + u + ')' }, svg);
    var rand = rng(31 + u.length);
    for (var v = 0; v < 14; v++) {
      var side = rand() > .5 ? 1 : -1, y0 = -40 + rand() * 90;
      var x0 = side * 280, x1 = side * (150 + rand() * 60), y1 = y0 + (rand() - .5) * 60;
      el('path', { d: 'M' + x0 + ' ' + y0 + ' Q ' + ((x0 + x1) / 2) + ' ' + (y0 + (rand() - .5) * 30) + ' ' + x1 + ' ' + y1, fill: 'none', stroke: '#c0423a', 'stroke-opacity': .22 + rand() * .2, 'stroke-width': (.8 + rand() * 1.2).toFixed(1) }, inner);
    }
    var gMove = el('g', {}, inner);
    el('circle', { r: 114, fill: 'url(#hz' + u + ')' }, gMove);
    for (var s = 0; s < 150; s++) {
      var a = rand() * TAU, ra = 44 + rand() * 8, rb = 70 + rand() * 42, dk = rand() > .5;
      el('line', {
        x1: (ra * Math.cos(a)).toFixed(1), y1: (ra * Math.sin(a)).toFixed(1),
        x2: (rb * Math.cos(a)).toFixed(1), y2: (rb * Math.sin(a)).toFixed(1),
        stroke: dk ? '#1d1206' : '#d9c37a', 'stroke-opacity': dk ? .4 : .25, 'stroke-width': (.6 + rand() * 1.3).toFixed(1)
      }, gMove);
    }
    el('circle', { r: 112, fill: 'none', stroke: '#150d05', 'stroke-opacity': .85, 'stroke-width': 9, filter: 'url(#bl2' + u + ')' }, gMove);
    var pupil = el('circle', { r: 48, fill: '#020202' }, gMove);
    var gHi = el('g', {}, inner);
    el('ellipse', { cx: -36, cy: -42, rx: 18, ry: 10, fill: '#fff', 'fill-opacity': .85, transform: 'rotate(-30 -36 -42)' }, gHi);
    el('circle', { cx: 34, cy: 38, r: 5, fill: '#fff', 'fill-opacity': .35 }, gHi);

    el('rect', { x: -300, y: -200, width: 600, height: 230, fill: 'url(#lid' + u + ')', 'clip-path': 'url(#alm' + u + ')' }, svg);
    el('path', { d: almond, fill: 'none', stroke: '#2a120b', 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg);

    // lashes along the upper lid
    var lash = el('g', { stroke: '#1a0b06', 'stroke-linecap': 'round', fill: 'none' }, svg);
    for (var l = 0; l < 38; l++) {
      var t = (l + .5) / 38, x, y, tx, ty;
      var P0 = [-285, 8], P1 = [-190, -150], P2 = [-80, -190], P3 = [0, -190];
      var Q0 = [0, -190], Q1 = [90, -190], Q2 = [190, -140], Q3 = [285, 8];
      var half = t < .5, tt = half ? t * 2 : (t - .5) * 2;
      var A = half ? [P0, P1, P2, P3] : [Q0, Q1, Q2, Q3];
      var m = 1 - tt;
      x = m * m * m * A[0][0] + 3 * m * m * tt * A[1][0] + 3 * m * tt * tt * A[2][0] + tt * tt * tt * A[3][0];
      y = m * m * m * A[0][1] + 3 * m * m * tt * A[1][1] + 3 * m * tt * tt * A[2][1] + tt * tt * tt * A[3][1];
      var dx = (t - .5) * 2, len = 22 + rand() * 18;
      tx = x + dx * len * 1.2; ty = y - len * (1 - Math.abs(dx) * .5);
      el('path', { d: 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Q ' + (x + dx * len * .3).toFixed(1) + ' ' + (y - len * .8).toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1), 'stroke-width': (2 + rand() * 1.5).toFixed(1) }, lash);
    }

    return {
      look: function (x, y) {
        var k = .78;
        gMove.setAttribute('transform', 'translate(' + (x * k).toFixed(1) + ',' + (y * k * .6).toFixed(1) + ')');
        gHi.setAttribute('transform', 'translate(' + (x * k * .85).toFixed(1) + ',' + (y * k * .5).toFixed(1) + ')');
      },
      pupil: function (p) { pupil.setAttribute('r', (p * 1.1).toFixed(1)); }
    };
  }

  /* =====================================================
     EYES + SHARED ANIMATION LOOP
     ===================================================== */
  var heroSvg = $('#eyeSvg');
  var hero = buildCyberEye(heroSvg, 'h');
  var cmpCyber = buildCyberEye($('#eyeCyber'), 'c');
  var cmpHuman = buildHumanEye($('#eyeHuman'), 'm');

  var pointer = { x: 0, y: 0, active: false, last: -1e9 };
  window.addEventListener('pointermove', function (e) {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; pointer.last = performance.now();
  }, { passive: true });
  var squeeze = 0;
  $('#heroEye').addEventListener('pointerdown', function () { squeeze = 1; });

  var look = { x: 0, y: 0 };
  var heroVisible = true, compareVisible = false, modulesVisible = false;
  function observe(sel, cb) {
    var n = $(sel); if (!n || !('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (en) { cb(en[0].isIntersecting); }, { threshold: .05 }).observe(n);
  }
  observe('#top', function (v) { heroVisible = v; });
  observe('#modules', function (v) { modulesVisible = v; });

  var tLat = $('#t-lat'), tBat = $('#t-bat'), tAp = $('#t-ap');
  var lastTick = 0;

  function frame(now) {
    var t = now / 1000;

    // hero eye gaze
    if (heroVisible) {
      var tx, ty;
      var idle = !pointer.active || now - pointer.last > 2600;
      if (idle) {
        tx = Math.sin(t * .55) * 24 + Math.sin(t * 1.7) * 6;
        ty = Math.cos(t * .43) * 14;
      } else {
        var r = heroSvg.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = (pointer.x - cx) / (innerWidth * .5), dy = (pointer.y - cy) / (innerHeight * .5);
        var m = Math.hypot(dx, dy) || 1, k = Math.min(1, m);
        tx = dx / m * k * 40; ty = dy / m * k * 40;
      }
      if (reduce) { tx = 0; ty = 0; }
      look.x += (tx - look.x) * .09; look.y += (ty - look.y) * .09;
      hero.look(look.x, look.y);
      squeeze *= .94;
      var p = 46 + Math.sin(t * .8) * 12 - squeeze * 22;
      if (reduce) p = 46;
      hero.pupil(p);
      if (tAp) tAp.textContent = 'f/' + (1.4 * 62 / p).toFixed(1);
    }

    // comparison eyes (shared gaze)
    if (compareVisible) {
      var gx = Math.sin(t * .6) * 22 + Math.sin(t * 1.9) * 5, gy = Math.cos(t * .5) * 12;
      if (reduce) { gx = 0; gy = 0; }
      cmpCyber.look(gx, gy); cmpHuman.look(gx, gy);
      cmpCyber.pupil(30 + Math.sin(t * 1.1) * 4);
      cmpHuman.pupil(58 + Math.sin(t * .9) * 4);
    }

    if (modulesVisible) artTick(t);

    // telemetry numbers (slow)
    if (now - lastTick > 900) {
      lastTick = now;
      if (tLat) tLat.textContent = (3 + Math.random() * .5).toFixed(1);
      if (tBat) tBat.textContent = (93.8 + Math.random() * .4).toFixed(1);
    }
    requestAnimationFrame(frame);
  }

  /* =====================================================
     MODULE PANEL ARTWORK
     ===================================================== */

  // ----- Optics cross-section
  (function () {
    var svg = $('#art-optics');
    svg.innerHTML =
      '<defs><linearGradient id="lensG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".38"/><stop offset="1" stop-color="#6aa0e0" stop-opacity=".12"/></linearGradient></defs>' +
      '<line x1="10" y1="180" x2="510" y2="180" stroke="#fff" stroke-opacity=".18" stroke-dasharray="4 6"/>';
    var f = { 110: 1, 170: .84, 225: .68, 285: .42, 340: .2, 450: 0 };
    var xs = [20, 110, 170, 225, 285, 340, 450];
    var rays = [-52, -34, -17, 0, 17, 34, 52];
    var g = el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    rays.forEach(function (y0, i) {
      var pts = xs.map(function (x) { var k = x <= 110 ? 1 : f[x]; return x + ',' + (180 + y0 * k).toFixed(1); }).join(' ');
      el('polyline', { points: pts, stroke: '#ffb224', 'stroke-opacity': .22, 'stroke-width': 1.5 }, g);
      el('polyline', { points: pts, stroke: '#ffb224', 'stroke-width': 2, 'stroke-dasharray': '10 140', 'class': 'ray', 'data-i': i }, g);
    });
    function lensPath(x, h, c1, c2) {
      var y0 = 180 - h / 2, y1 = 180 + h / 2;
      return 'M' + x + ' ' + y0 + ' Q ' + (x + c1) + ' 180 ' + x + ' ' + y1 + ' Q ' + (x + c2) + ' 180 ' + x + ' ' + y0 + ' Z';
    }
    [[110, 160, 34, -34], [170, 140, 22, -10], [225, 112, -14, -26], [285, 104, 26, -26]].forEach(function (L) {
      el('path', { d: lensPath(L[0], L[1], L[2], L[3]), fill: 'url(#lensG)', stroke: '#d6e8ff', 'stroke-opacity': .8, 'stroke-width': 1.6 }, svg);
    });
    // iris leaves
    el('path', { d: 'M340 86 L350 86 L346 158 L340 158 Z', fill: '#59636b', stroke: '#000' }, svg);
    el('path', { d: 'M340 274 L350 274 L346 202 L340 202 Z', fill: '#59636b', stroke: '#000' }, svg);
    // sensor
    el('rect', { x: 450, y: 110, width: 26, height: 140, fill: '#1b2128', stroke: '#8b959e' }, svg);
    for (var r = 0; r < 14; r++) el('rect', { x: 454, y: 114 + r * 9.8, width: 18, height: 6, fill: '#ffb224', 'fill-opacity': .2 + (r % 3) * .12 }, svg);
    // labels
    var lab = el('g', { fill: '#c4ccd2', style: 'font:500 13px var(--body),sans-serif', 'text-anchor': 'middle' }, svg);
    [[170, 306, 'Lens stack'], [345, 306, 'Mechanical iris'], [463, 280, 'Sensor']].forEach(function (L) {
      var t = el('text', { x: L[0], y: L[1] }, lab); t.textContent = L[2];
    });
    el('path', { d: 'M110 292 L285 292', stroke: '#8b959e', 'stroke-width': 1, fill: 'none' }, svg);
    el('path', { d: 'M110 288 V296 M285 288 V296', stroke: '#8b959e', fill: 'none' }, svg);
  })();

  // ----- Actuator
  var act = (function () {
    var svg = $('#art-actuator');
    svg.innerHTML =
      '<defs>' +
      '<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5ecef"/><stop offset=".35" stop-color="#8b959e"/><stop offset=".7" stop-color="#3a434b"/><stop offset="1" stop-color="#9aa5ad"/></linearGradient>' +
      '<linearGradient id="hous" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a444d"/><stop offset=".5" stop-color="#232a31"/><stop offset="1" stop-color="#14181c"/></linearGradient>' +
      '<clipPath id="screwClip"><rect x="78" y="166" width="224" height="28"/></clipPath></defs>';
    el('rect', { x: 18, y: 118, width: 46, height: 124, rx: 6, fill: 'url(#hous)', stroke: '#566069' }, svg);
    var led = el('circle', { cx: 41, cy: 134, r: 4.5, fill: '#ffb224' }, svg);
    el('rect', { x: 64, y: 138, width: 250, height: 84, rx: 4, fill: 'url(#hous)', stroke: '#566069' }, svg);
    el('rect', { x: 78, y: 166, width: 224, height: 28, fill: '#0b0e11' }, svg);
    var thr = el('g', { 'clip-path': 'url(#screwClip)' }, svg);
    var threads = [];
    for (var i = 0; i < 24; i++) threads.push(el('line', { x1: 0, y1: 166, x2: 8, y2: 194, stroke: '#aab4bb', 'stroke-width': 3, 'stroke-opacity': .85 }, thr));
    var carriage = el('rect', { x: 120, y: 156, width: 34, height: 48, rx: 3, fill: 'url(#steel)', stroke: '#000', 'stroke-opacity': .6 }, svg);
    var rod = el('rect', { x: 300, y: 168, width: 80, height: 24, fill: 'url(#steel)', stroke: '#000', 'stroke-opacity': .5 }, svg);
    var plate = el('rect', { x: 380, y: 130, width: 12, height: 100, rx: 2, fill: 'url(#steel)', stroke: '#000', 'stroke-opacity': .6 }, svg);
    var load = el('rect', { x: 392, y: 158, width: 60, height: 44, fill: '#1c2329', stroke: '#ffb224', 'stroke-opacity': .6, 'stroke-dasharray': '4 4' }, svg);
    var txt = el('g', { style: 'font:600 14px var(--body),sans-serif', fill: '#c4ccd2' }, svg);
    var tf = el('text', { x: 20, y: 290 }, txt); var ts = el('text', { x: 20, y: 314 }, txt);
    var bar = el('rect', { x: 200, y: 276, width: 0, height: 10, fill: '#ffb224' }, svg);
    el('rect', { x: 200, y: 276, width: 300, height: 10, fill: 'none', stroke: '#566069' }, svg);
    return function (t) {
      var ext = 40 + 58 * (.5 + .5 * Math.sin(t * 1.15));
      var off = (t * 40) % 12;
      threads.forEach(function (l, i) { var x = i * 12 + off; l.setAttribute('x1', x); l.setAttribute('x2', x + 8); });
      carriage.setAttribute('x', 90 + ext * 1.1);
      rod.setAttribute('width', 20 + ext + 60);
      plate.setAttribute('x', 300 + 20 + ext + 60);
      load.setAttribute('x', 300 + 32 + ext + 60);
      var force = Math.round(60 + 120 * (.5 + .5 * Math.sin(t * 1.15 + 1.2)));
      tf.textContent = 'Force ' + force + ' kg';
      ts.textContent = 'Stroke ' + Math.round(ext * .9 + 10) + ' mm';
      bar.setAttribute('width', (force / 180 * 300).toFixed(1));
      led.setAttribute('fill-opacity', .55 + .45 * Math.sin(t * 6));
    };
  })();

  // ----- Power core
  var core = (function () {
    var svg = $('#art-core');
    svg.innerHTML = '<defs><linearGradient id="cellG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36a"/><stop offset="1" stop-color="#e07c00"/></linearGradient></defs>';
    var cols = 6, rows = 3, cw = 62, ch = 62, gap = 10, x0 = (520 - (cols * cw + (cols - 1) * gap)) / 2, y0 = 112;
    var cells = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = x0 + c * (cw + gap), y = y0 + r * (ch + gap);
      el('rect', { x: x, y: y, width: cw, height: ch, rx: 5, fill: '#10151a', stroke: '#566069' }, svg);
      el('rect', { x: x + cw / 2 - 8, y: y - 4, width: 16, height: 4, fill: '#8b959e' }, svg);
      var fill = el('rect', { x: x + 4, y: y + ch - 4, width: cw - 8, height: 0, rx: 2, fill: 'url(#cellG)' }, svg);
      cells.push({ fill: fill, y: y });
    }
    var pct = el('text', { x: 260, y: 78, 'text-anchor': 'middle', fill: '#fff', style: 'font:800 54px var(--display),sans-serif;letter-spacing:.03em' }, svg);
    var lab = el('text', { x: 260, y: 336, 'text-anchor': 'middle', fill: '#c4ccd2', style: 'font:500 14px var(--body),sans-serif' }, svg);
    lab.textContent = 'Solid-state pack, 18 cells, wireless charging';
    return function (t) {
      var cyc = (t % 11) / 9; if (cyc > 1) cyc = 1;
      var total = cells.length, level = cyc * total;
      cells.forEach(function (cell, i) {
        var v = clamp(level - i, 0, 1), h = (ch - 8) * v;
        cell.fill.setAttribute('height', h.toFixed(1));
        cell.fill.setAttribute('y', (cell.y + ch - 4 - h).toFixed(1));
        cell.fill.setAttribute('fill-opacity', v > 0 && v < 1 ? .75 + .25 * Math.sin(t * 8) : 1);
      });
      pct.textContent = Math.round(8 + cyc * 92) + '%';
    };
  })();

  // ----- Neural canvas
  var neural = (function () {
    var cv = $('#art-neural'), ctx = cv.getContext('2d');
    var CH = 8, N = 260, bufs = [], i, j;
    for (i = 0; i < CH; i++) { bufs.push(new Array(N).fill(0)); }
    var phase = [], spike = [];
    for (i = 0; i < CH; i++) { phase.push(Math.random() * 10); spike.push(0); }
    var last = 0;
    return function (t) {
      if (t - last > .033) {
        last = t;
        for (i = 0; i < CH; i++) {
          var b = bufs[i]; b.shift();
          var v = Math.sin(t * (2 + i * .7) + phase[i]) * .22 + (Math.random() - .5) * .22;
          if (spike[i] > 0) { v += Math.sin(spike[i] * 1.4) * 1.1 * (spike[i] / 8); spike[i]--; }
          else if (Math.random() < .012 + (i === 2 || i === 5 ? .02 : 0)) spike[i] = 8;
          b.push(v);
        }
      }
      var W = cv.width, H = cv.height;
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
      for (j = 0; j < W; j += 65) { ctx.beginPath(); ctx.moveTo(j, 0); ctx.lineTo(j, H); ctx.stroke(); }
      var lane = H / CH;
      for (i = 0; i < CH; i++) {
        var y = lane * (i + .5), active = spike[i] > 0;
        ctx.strokeStyle = active ? '#ffb224' : 'rgba(170,200,225,.8)'; ctx.lineWidth = active ? 3 : 2;
        ctx.beginPath();
        for (j = 0; j < N; j++) {
          var x = j / (N - 1) * (W - 110) + 90;
          var yy = y - bufs[i][j] * lane * .42;
          if (j) ctx.lineTo(x, yy); else ctx.moveTo(x, yy);
        }
        ctx.stroke();
        ctx.fillStyle = active ? '#ffb224' : '#8b959e';
        ctx.font = '600 22px "Instrument Sans",sans-serif';
        ctx.fillText('CH ' + (i + 1), 12, y + 7);
      }
    };
  })();

  var activeTab = 'optics';
  function artTick(t) {
    if (activeTab === 'optics') {
      $$('#art-optics .ray').forEach(function (r) {
        var i = +r.getAttribute('data-i');
        r.setAttribute('stroke-dashoffset', (-(t * 160 + i * 18) % 150).toFixed(1));
      });
    } else if (activeTab === 'neural') neural(t);
    else if (activeTab === 'actuator') act(t);
    else if (activeTab === 'core') core(t);
  }

  /* =====================================================
     TABS
     ===================================================== */
  var tabs = $$('.tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    activeTab = tab.id.replace('t-', '');
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* =====================================================
     COMPARE SLIDER
     ===================================================== */
  var box = $('#compare-box'), range = $('#cmpRange');
  function setPos(v) { box.style.setProperty('--pos', v + '%'); range.value = v; }
  range.addEventListener('input', function () { userMoved = true; setPos(range.value); });
  var userMoved = false, swept = false;
  observe('#compare', function (v) {
    compareVisible = v;
    if (v && !swept && !reduce) {
      swept = true;
      var start = performance.now(), dur = 4200;
      (function step(n) {
        if (userMoved) return;
        var k = clamp((n - start) / dur, 0, 1);
        var e = 50 + Math.sin(k * TAU) * 34 * (1 - k * .15);
        setPos(e.toFixed(1));
        if (k < 1) requestAnimationFrame(step); else setPos(50);
      })(start);
    }
  });

  /* =====================================================
     NAV, MENU, FORM
     ===================================================== */
  var nav = $('#nav'), menu = $('#menu'), links = $('#links');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var form = $('#form'), msg = $('#formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, email = form.elements.email, ok = true;
    [name, email].forEach(function (f) { f.removeAttribute('aria-invalid'); });
    msg.className = 'form-msg';
    if (!name.value.trim()) { name.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!ok) {
      msg.textContent = 'Enter your full name and a valid email address, then try again.';
      msg.className = 'form-msg err';
      (name.getAttribute('aria-invalid') ? name : email).focus();
      return;
    }
    msg.textContent = 'Request received. A coordinator will email you within one working day.';
    msg.className = 'form-msg ok';
    form.reset();
  });

  requestAnimationFrame(frame);
})();
