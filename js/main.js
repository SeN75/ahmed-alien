(function () {
  var $ = function (s) { return document.querySelector(s); }, CAST = window.CAST, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, B = document.body;
  var btns = Array.from(document.querySelectorAll('.roster button')), stage = $('#stage'), ink = window.Ink(stage, reduce), G = window.gsap;
  var cur = -1, open = {}, busy = false, sketch = false, imgs = {}, tl = null, want = null, done = false, bad = false, D = reduce ? .01 : 1;
  /* بدون WebGL: معرض عادي بالرسمات كاملة */
  if (!ink) {
    B.classList.add('plain'); var flat = function (i) { cur = (i + CAST.length) % CAST.length; var c = CAST[cur], m = $('.plainimg'); m.src = 'art/' + c.id + '.webp'; m.alt = TA(c); text(cur); btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === cur); }); };
    btns.forEach(function (b, i) { b.onclick = function () { flat(i); }; }); $('.next').onclick = function () { flat(cur + 1); }; $('.prev').onclick = function () { flat(cur - 1); }; $('.trace').onclick = function () { DRAW.ref(cur); document.querySelector('#draw').scrollIntoView(); };
    addEventListener('lang', function () { flat(cur); }); flat(0); window.GAME = { select: flat, open: open }; return;
  }
  function load(id) { return imgs[id] || (imgs[id] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete imgs[id]; no(); }; i.src = window.PIXELS ? window.PIXELS[id] : 'art/' + id + '.webp'; })); }
  function count() { var n = Object.keys(open).length; $('.count b').textContent = n; $('.meter i').style.transform = 'scaleX(' + n / CAST.length + ')'; return n; }
  function text(i) { var c = CAST[i], no = String(i + 1).padStart(2, '0'); $('.no').textContent = no; $('.name').textContent = TD(c.name); $('.date').textContent = TD(c.date); $('.sr').textContent = TA(c); $('.sk').hidden = c.id !== 'draw-final'; act(); }
  function act() { var o = open[CAST[cur].id]; $('.act').textContent = o ? T('رجّع الحبر', 'Cover again') : T('اكشفها', 'Reveal'); $('.sk').textContent = sketch ? T('الرسمة', 'Drawing') : T('السكتش', 'Sketch'); $('.hint').classList.toggle('off', !!o); }
  function stop() { if (tl) tl.kill(); tl = null; }
  function select(i, force) {
    if (i === cur && !force && !bad) return; if (busy) { want = i; return; } busy = true; stop(); var first = cur < 0, c = CAST[i]; cur = i;
    btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); var b = btns[i], ros = $('.roster'); if (ros.scrollWidth > ros.clientWidth) { var br = b.getBoundingClientRect(), rr = ros.getBoundingClientRect(); ros.scrollBy({ left: br.left + br.width / 2 - rr.left - rr.width / 2, behavior: reduce ? 'auto' : 'smooth' }); }
    G.to('.id', { x: 60, autoAlpha: 0, duration: .18 * D });
    Promise.all([load(sketch ? 'sketch' : c.id), new Promise(function (r) { if (first) r(); else G.to(ink, { show: 0, life: 0, duration: .34 * D, ease: 'power2.in', onComplete: r }); })]).then(function (x) {
      ink.clear(); ink.wake = 0; ink.life = 0; ink.set(x[0], sketch ? { eyes: [], hair: [], tone: [.1, 1, 1] } : c);
      text(i); G.fromTo('.id', { x: -90, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .45 * D, ease: 'back.out(1.6)' });
      if (open[c.id] || sketch) { ink.px = innerWidth * .3; ink.py = innerHeight * .4; tl = G.timeline().to(ink, { show: 1, duration: .7 * D, ease: 'power2.out' }).to(ink, { wake: 1, duration: .8 * D, ease: 'power1.in' }, .3 * D).add(alive); }
      else tl = G.timeline().to(ink, { show: 1, duration: (first ? 1.5 : .8) * D, ease: 'power2.out' }).add(function () { peek(c); }, '-=.25');
      busy = false; bad = false; if (want !== null) { var w = want; want = null; select(w); }
      [i + 1, i + 2, i - 1].forEach(function (k) { var n = CAST[(k + CAST.length) % CAST.length]; load(n.id).catch(function () { }); });
    }).catch(function () { busy = false; bad = true; });
  }
  /* ضربة فرشاة تكشف العيون أولًا: تعلّم الزائر الحركة بدون شرح */
  function peek(c) {
    var e = c.eyes, a, z; if (e.length > 1) { a = [Math.min(e[0][0], e[1][0]) - .07, e[0][0] < e[1][0] ? e[0][1] : e[1][1]]; z = [Math.max(e[0][0], e[1][0]) + .07, e[0][0] < e[1][0] ? e[1][1] : e[0][1]]; } else if (e.length) { a = [e[0][0] - e[0][2] * .8, e[0][1]]; z = [e[0][0] + e[0][2] * .8, e[0][1]]; } else { a = [.32, .36]; z = [.66, .33]; }
    var o = { k: 0 }, r = c.eyes.length && c.eyes[0][2] < .05 ? .06 : .1; ink.life = .0; G.to(ink, { life: 0, duration: .5 * D }); ink.next = performance.now() + 1100;
    G.to(o, { k: 1, duration: .55 * D, ease: 'power2.inOut', onUpdate: function () { if (CAST[cur] !== c) return; ink.brush(a[0] + (z[0] - a[0]) * o.k, a[1] + (z[1] - a[1]) * o.k + Math.sin(o.k * 9) * .012, r); } });
    /* وبعدها ينكشف نص الوجه لحاله، والباقي للزائر */
    var f = { k: 0 }, mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2, wd = Math.max(.1, (z[0] - a[0]) / 2); G.to(f, { k: 1, duration: .9 * D, delay: .5 * D, ease: 'power1.inOut', onUpdate: function () { if (CAST[cur] !== c || open[c.id]) return; ink.brush(mx + Math.sin(f.k * 12.5) * wd, my - .05 + f.k * .2, .15); } });
  }
  /* رجع النت: نحاول نفس الرسمة مرة ثانية */
  addEventListener('online', function () { if (bad) select(cur, true); });
  function alive() { G.to(ink, { life: 0, duration: .6 * D }); ink.next = performance.now() + 250; }
  function wake(x, y) {
    var c = CAST[cur]; if (open[c.id] || busy) return; open[c.id] = 1; stop(); if (x === undefined) { x = innerWidth * .32; y = innerHeight * .42; } ink.px = x; ink.py = y; G.killTweensOf(ink);
    ink.show = 1; G.fromTo(ink, { wake: .001 }, { wake: 1, duration: 1.05 * D, ease: 'power1.in', onComplete: alive }); btns[cur].classList.add('on'); btns[cur].setAttribute('aria-label', TA(CAST[cur]) + T('، مكشوفة', ', revealed')); act(); var n = count();
    if (!reduce) { G.fromTo(stage, { scale: 1.05 }, { scale: 1, duration: .9, ease: 'power3.out' }); G.fromTo('.no', { scale: 1.5, rotation: -8 }, { scale: 1, rotation: 0, duration: .55, ease: 'back.out(2.4)' }); G.fromTo(btns[cur], { scale: 1.6 }, { scale: 1, duration: .6, ease: 'back.out(2)', clearProps: 'transform' }); }
    if (n === CAST.length && !done) { done = true; setTimeout(function () { $('.end').showModal(); }, reduce ? 200 : 2200); }
  }
  function cover() { var c = CAST[cur]; delete open[c.id]; btns[cur].classList.remove('on'); btns[cur].setAttribute('aria-label', TA(CAST[cur])); count(); sketch = false; select(cur, true); }
  function oy() { return stage.getBoundingClientRect().top; }
  /* المسح */
  var down = false, last = null, tick = 0;
  function at(e) { return ink.toUV(e.clientX, (e.clientY - oy())); }
  function rub(e) { if (open[CAST[cur].id] || busy) return; var p = at(e), q = last || p, n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) / .03)); for (var i = 1; i <= n; i++) ink.brush(q[0] + (p[0] - q[0]) * i / n, q[1] + (p[1] - q[1]) * i / n, ink.port ? .17 : .15); last = p; if (++tick % 6 === 0 && ink.covered() > .3) wake(e.clientX, (e.clientY - oy())); }
  stage.addEventListener('pointerdown', function (e) { down = true; last = null; stage.setPointerCapture(e.pointerId); ink.pointer(e.clientX, (e.clientY - oy())); G.to(ink, { hot: 1, duration: .2 }); rub(e); });
  stage.addEventListener('pointermove', function (e) { if (down || e.pointerType === 'mouse') rub(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { stage.addEventListener(n, function (e) { down = false; last = null; if (n === 'pointerleave' || e.pointerType !== 'mouse') G.to(ink, { hot: 0, duration: .5 }); }); });
  addEventListener('pointermove', function (e) { if (ink.wake > 0 && ink.wake < 1) return; ink.pointer(e.clientX, (e.clientY - oy())); if (e.target === stage) G.to(ink, { hot: 1, duration: .3, overwrite: 'auto' }); }, { passive: true });
  btns.forEach(function (b, i) { b.dataset.label = ''; b.onclick = function () { sketch = false; select(i); }; });
  $('.act').onclick = function () { open[CAST[cur].id] ? cover() : wake(); }; $('.sk').onclick = function () { sketch = !sketch; select(cur, true); };
  function step(d) { sketch = false; select((cur + d + CAST.length) % CAST.length); }
  $('.next').onclick = function () { step(1); }; $('.prev').onclick = function () { step(-1); };
  addEventListener('keydown', function (e) { if (!on || Math.abs(oy()) > innerHeight * .4 || document.activeElement.matches('textarea,input') || $('.end').open) return; var k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!k) return; e.preventDefault(); step(k); if (B.contains(document.activeElement) && document.activeElement.closest('.roster')) btns[cur].focus({ preventScroll: true }); });
  $('.end .close').onclick = function () { $('.end').close(); };
  addEventListener('resize', ink.layout);
  var on = false, born = false; addEventListener('vis', function (e) { if (e.detail.id !== 'gallery') return; on = e.detail.on; if (on && !born) { born = true; if (cur < 0) select(0); } }); addEventListener('lang', function () { if (cur >= 0) text(cur); }); G.ticker.add(function () { if (on) ink.draw(performance.now()); }); $('.trace').onclick = function () { DRAW.ref(cur); document.querySelector('#draw').scrollIntoView(); }; count();
  
  window.GAME = { wake: wake, select: select, ink: ink, open: open };
})();
