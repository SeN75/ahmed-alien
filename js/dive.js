/* المشوار: السكرول يغوص في عين كل رسمة، وداخل البؤبؤ رسمة السنة اللي بعدها */
(function () {
  var $ = function (s) { return document.querySelector(s); }, sc = $('#years'), cv = $('#dive'), x = cv.getContext('2d'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, C = window.CAST;
  var css = getComputedStyle(document.documentElement), VOID = css.getPropertyValue('--void').trim(), GLOW = css.getPropertyValue('--lilac').trim(), PAPER = css.getPropertyValue('--paper').trim();
  var S = [['y2022', 0], ['girl-2023', 1], ['villain-2', 0], ['look-2025', 0], ['y2026', 0]].map(function (a) { var i = C.findIndex(function (c) { return c.id === a[0]; }), c = C[i], e = c.eyes[a[1]] || c.eyes[0]; return { i: i, c: c, e: [e[6], e[7], e[8] * .62], im: null, mip: [] }; }), N = S.length;
  var chrome = $('.view').style, on = false, p = 0, shown = -1, last = -1, w, h, d, stars = [];
  for (var i = 0; i < 170; i++) stars.push([Math.random(), Math.random(), Math.random()]);
  function size() { d = Math.min(devicePixelRatio || 1, 1.5); w = cv.width = Math.round(innerWidth * d); h = cv.height = Math.round(innerHeight * d); last = -1; railH = $('.rail div').offsetHeight; }
  function load(n) { S.slice(0, n + 2).forEach(function (s) { if (s.im) return; var m = s.im = new Image(); m.onload = function () { [14, 28, 56, 112, 224].forEach(function (q) { var c = document.createElement('canvas'); c.width = q; c.height = Math.round(q * m.naturalHeight / m.naturalWidth); c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); s.mip.push(c); }); var c = document.createElement('canvas'); c.width = m.naturalWidth; c.height = m.naturalHeight; c.getContext('2d').drawImage(m, 0, 0); s.full = c; s.ok = true; last = -1; }; m.src = 'art/' + s.c.id + '.webp'; }); }
  /* وضع البداية: الرسمة تملأ الشاشة والعيون قرب المنتصف */
  function base(s) { var r = s.c.h / s.c.w, W = Math.max(w, h / r), H = W * r, port = h > w; if (!port && W > h * 1.25) { } return { W: W, X: Math.min(0, Math.max(w - W, w * .5 - s.e[0] * W)), Y: Math.min(0, Math.max(h - H, h * .44 - s.e[1] * H)), r: r }; }
  function put(s, X, Y, W, r) { if (!s.ok) return; var src = s.full, m = W / d; if (m < 700) for (var k = 0; k < s.mip.length; k++) if (m < s.mip[k].width * 3.2) { src = s.mip[k]; break; } x.imageSmoothingEnabled = src === s.full && W < s.c.w * 2.6; x.drawImage(src, X, Y, W, W * r); }
  function space(cx, cy, k) { x.fillStyle = VOID; x.fillRect(cx - w * k, cy - h * k, w * 2 * k, h * 2 * k); stars.forEach(function (s) { var q = Math.max(1, Math.round((s[2] > .8 ? 5 : 3) * d * k)); x.fillStyle = s[2] > .6 ? PAPER : GLOW; x.fillRect(cx + (s[0] - .5) * w * k, cy + (s[1] - .5) * h * k, q, q); }); }
  /* الرسمة كاملة بدون قص */
  function whole(s) { var r = s.c.h / s.c.w, port = h > w, W = port ? Math.min(w, h * .72 / r) : (h - 74 * d) / r, H = W * r; return { W: W, X: (w - W) / 2, Y: port ? h * .47 - H / 2 : 60 * d, r: r }; }
  var ease = function (v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  /* كل مرحلة: نوصل والرسمة مالية الشاشة، تبعد لين تبان كاملة، توقف، ثم نغوص في العين */
  function draw(P) {
    var n = Math.min(N, Math.floor(P)), t0 = P - n, t = Math.max(0, (t0 - .36) / .64), cx = w / 2, cy = h / 2, R = Math.hypot(w, h) / 2; x.fillStyle = VOID; x.fillRect(0, 0, w, h); if (n >= N) return space(cx, cy, 1);
    var s = S[n], b = whole(s), f = n ? ease(t0 / .16) : 1; if (f < 1) { var o0 = base(s); b = { W: o0.W + (b.W - o0.W) * f, X: o0.X + (b.X - o0.X) * f, Y: o0.Y + (b.Y - o0.Y) * f, r: b.r }; }
    var z1 = R * 1.02 / (s.e[2] * b.W), u = Math.pow(t, 1.35), z = Math.pow(z1, u), g = (1 - 1 / z) / (1 - 1 / z1), ex = b.X + s.e[0] * b.W, ey = b.Y + s.e[1] * b.W * b.r, X = ex + (cx - ex) * g, Y = ey + (cy - ey) * g, W = b.W * z, q = s.e[2] * W;
    put(s, X - s.e[0] * W, Y - s.e[1] * W * b.r, W, b.r); var m = n ? ease((t0 - .08) / .1) : 1; chrome.setProperty('--show', (m * (1 - ease((t0 - .36) / .1))).toFixed(3));
    var a = Math.min(1, Math.max(0, (t - .12) / .25)); if (!a) return; var k = q / (R * 1.02); x.save(); x.globalAlpha = a; x.beginPath(); /* حافة بكسل للبؤبؤ */
    var st = q / 14; for (var j = -14; j < 14; j++) { var hw = Math.sqrt(Math.max(0, 196 - (j + .5) * (j + .5))); hw = Math.round(hw) * st; x.rect(X - hw, Y + j * st - .5, hw * 2, st + 1); } x.clip();
    if (n + 1 < N) { var o = S[n + 1], B = base(o); x.fillStyle = VOID; x.fillRect(X - q, Y - q, q * 2, q * 2); put(o, X + (B.X - cx) * k, Y + (B.Y - cy) * k, B.W * k, B.r); } else space(X, Y, k); x.restore();
  }
  var yr = $('.dyear'), rail = Array.from(document.querySelectorAll('.rail button')), ship = $('.rail img'), railH = 0, step = function () { return (sc.offsetHeight - innerHeight) / N; };
  function stage(P) { var n = P > N - .3 ? N : Math.min(N - 1, Math.floor(P + .04)); if (n === shown) return; shown = n; var f = n >= N; $('.dinfo').hidden = f; $('.rail').hidden = f; if (!f) { yr.textContent = S[n].c.date.match(/\d{4}/)[0]; $('.dopen').dataset.i = S[n].i; $('.dalt').textContent = TA(S[n].c); } rail.forEach(function (b, i) { b.setAttribute('aria-current', i === n); }); if (!reduce) { if (!f) gsap.fromTo(yr, { xPercent: 60 }, { xPercent: 0, duration: .4, ease: 'back.out(1.7)' }); } }
  rail.forEach(function (b, i) { b.onclick = function () { scrollTo({ top: sc.offsetTop + (i + (i ? .2 : 0)) * step(), behavior: reduce ? 'auto' : 'smooth' }); }; });
  $('.dopen').onclick = function () { GAME.select(+this.dataset.i); document.querySelector('#gallery').scrollIntoView(); };
  addEventListener('vis', function (e) { if (e.detail.id !== 'years') return; on = e.detail.on; if (on) { size(); load(0); } }); var rw = innerWidth; addEventListener('resize', function () { if (on && (innerWidth !== rw || !matchMedia('(pointer: coarse)').matches)) size(); rw = innerWidth; });
  gsap.ticker.add(function () { if (!on) return; var T = Math.min(N, Math.max(0, -sc.getBoundingClientRect().top) / step()); p = reduce ? Math.round(T) : Math.abs(T - p) < .0004 ? T : p + (T - p) * .13; if (p === last) return; last = p; load(Math.floor(p)); draw(p); stage(p); ship.style.transform = 'translateY(' + Math.min(1, p / (N - 1)) * railH + 'px)'; $('.dhint').classList.toggle('off', p > .12); });
  window.DIVE = { go: function (v) { scrollTo({ top: sc.offsetTop + v * step(), behavior: 'instant' }); } };
})();
