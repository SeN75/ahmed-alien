/* ارسم: نفس خطوات أحمد. سكتش أحمر، ثم حبر فوقه، ثم ألوان تحت الحبر. كل شيء يبقى في جهاز الزائر. */
(function () {
  var kept = false;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.from(document.querySelectorAll(s)); }, W = 1080, H = 1350, CAST = window.CAST;
  var paper = $('.paper'), L = {}, X = {}; ['color', 'sketch', 'ink'].forEach(function (k) { var c = $('.l-' + k); c.width = W; c.height = H; L[k] = c; X[k] = c.getContext('2d'); });
  var STEP = { sketch: { b: 'pencil', c: '#d3262f', s: 7 }, ink: { b: 'pen', c: '#04120B', s: 12 }, color: { b: 'soft', c: null, s: 60 } }, step = 'sketch', brush = 'pencil', color = '#d3262f', size = 7, undo = [], redo = [], ref = 0, tint = null, mine = '#6B3FF0', hsv = [255, .74, .94], mix = $('.mix');
  function press(sel, f) { $$(sel).forEach(function (b) { b.setAttribute('aria-pressed', !!f(b)); }); }
  function ui() { press('.steps button', function (b) { return b.dataset.s === step; }); press('.brushes button', function (b) { return b.dataset.b === brush; }); press('.pal button', function (b) { return b.dataset.c === color && brush !== 'rub'; }); $('#size').value = size; $('.undo').disabled = !undo.length; $('.redo').disabled = !redo.length; $('.big-undo').disabled = !undo.length; paper.classList.toggle('blank', !undo.length && !redo.length && !kept); }
  function pal() { var c = ref < 0 ? CAST[0].pal : CAST[ref].pal, A = ['#d3262f', '#04120B', '#ffffff'].concat(c); $('.pal').innerHTML = ''; A.forEach(function (v) { var b = document.createElement('button'); b.type = 'button'; b.dataset.c = v; b.style.setProperty('--c', v); b.setAttribute('aria-label', T('لون ', 'Colour ') + v); b.onclick = function () { color = v; if (brush === 'rub') brush = STEP[step].b; ui(); }; $('.pal').append(b); }); STEP.color.c = c[1]; var any = document.createElement('button'); any.type = 'button'; any.className = 'any'; any.dataset.c = mine; any.setAttribute('aria-label', T('اختر أي لون', 'Pick any colour')); any.setAttribute('aria-expanded', !mix.hidden); any.onclick = function () { mix.hidden ? open() : shut(); }; $('.pal').prepend(any); }
  /* أي لون: مربع الدرجات وشريط الألوان */
  function hex() { var f = function (n) { var k = (n + hsv[0] / 60) % 6; return Math.round(255 * hsv[2] * (1 - hsv[1] * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(5) + f(3) + f(1); }
  function read(v) { var a = [1, 3, 5].map(function (i) { return parseInt(v.substr(i, 2), 16) / 255; }), M = Math.max.apply(0, a), d = M - Math.min.apply(0, a), h = !d ? hsv[0] : M === a[0] ? ((a[1] - a[2]) / d + 6) % 6 * 60 : M === a[1] ? ((a[2] - a[0]) / d + 2) * 60 : ((a[0] - a[1]) / d + 4) * 60; hsv = [h, M ? d / M : 0, M]; }
  function show() { var sv = $('.sv'); mix.style.setProperty('--h', 'hsl(' + hsv[0] + ' 100% 50%)'); mix.style.setProperty('--now', hex()); sv.firstElementChild.style.left = hsv[1] * 100 + '%'; sv.firstElementChild.style.top = (1 - hsv[2]) * 100 + '%'; sv.setAttribute('aria-valuenow', Math.round(hsv[2] * 100)); sv.setAttribute('aria-valuetext', hex()); $('.hue').value = hsv[0]; }
  function use() { mine = color = hex(); if (brush === 'rub') brush = STEP[step].b; var a = $('.any'); a.dataset.c = mine; a.style.setProperty('--c', mine); show(); ui(); }
  function open() { read(color); mix.hidden = false; $('.any').setAttribute('aria-expanded', true); show(); } function shut() { mix.hidden = true; $('.any').setAttribute('aria-expanded', false); }
  (function () { var sv = $('.sv'), on = false, at = function (e) { var r = sv.getBoundingClientRect(), c = function (v) { return Math.max(0, Math.min(1, v)); }; hsv[1] = c((e.clientX - r.left) / r.width); hsv[2] = 1 - c((e.clientY - r.top) / r.height); use(); }; sv.addEventListener('pointerdown', function (e) { on = true; sv.setPointerCapture(e.pointerId); at(e); }); sv.addEventListener('pointermove', function (e) { if (on) at(e); }); ['pointerup', 'pointercancel'].forEach(function (n) { sv.addEventListener(n, function () { on = false; }); });
    sv.addEventListener('keydown', function (e) { var k = { ArrowLeft: [1, -.04], ArrowRight: [1, .04], ArrowDown: [2, -.04], ArrowUp: [2, .04] }[e.key]; if (!k) return; e.preventDefault(); hsv[k[0]] = Math.max(0, Math.min(1, hsv[k[0]] + k[1])); use(); }); $('.hue').oninput = function () { hsv[0] = +this.value; if (hsv[1] < .08 || hsv[2] < .12) { hsv[1] = .8; hsv[2] = .9; } use(); }; $('.mixok').onclick = shut; mix.addEventListener('keydown', function (e) { if (e.key === 'Escape') { shut(); $('.any').focus(); } }); })();
  function setStep(s) { step = s; brush = STEP[s].b; color = STEP[s].c; size = STEP[s].s; L.sketch.style.opacity = s === 'sketch' ? 1 : s === 'ink' ? .4 : .12; ui(); }
  function setRef(i, src) { ref = i; var im = $('.ref'), big = $('.beside'); if (src || i >= 0) { im.src = big.src = src || 'art/' + CAST[i].id + '.webp'; im.hidden = big.hidden = false; } else im.hidden = big.hidden = true; press('.refs button', function (b) { return +b.dataset.i === i && !src; }); if (!src) pal(); ghost(); setStep(step); }
  function ghost() { $('.ref').style.opacity = $('#ghost').value / 100; }
  /* الفرش */
  var down = null, last, acc, grain = document.createElement('canvas'); grain.width = grain.height = 64; (function () { var g = grain.getContext('2d'), d = g.createImageData(64, 64); for (var i = 3; i < d.data.length; i += 4) d.data[i] = Math.random() * 255; g.putImageData(d, 0, 0); })();
  function pt(e) { var r = paper.getBoundingClientRect(), a = (e.clientX - r.left) / r.width, b = (e.clientY - r.top) / r.height, u = turn < 0 ? 1 - b : turn ? b : a, v = turn < 0 ? a : turn ? 1 - a : b; return { x: u * W, y: v * H, p: e.pointerType === 'pen' ? Math.max(.08, e.pressure) : null, t: e.timeStamp }; }
  function dab(c, x, y, r) {
    c.fillStyle = color; if (brush === 'rub') { c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x, y, r * 1.6, 0, 7); c.fill(); }
    else if (brush === 'pen') { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    else if (brush === 'pencil') { c.globalAlpha = .55; for (var i = 0; i < 5; i++) { var a = Math.random() * 6.3, q = Math.random() * r * .8; c.fillRect(x + Math.cos(a) * q, y + Math.sin(a) * q, 1.9, 1.9); } c.globalAlpha = .28; c.beginPath(); c.arc(x, y, r * .42, 0, 7); c.fill(); }
    else if (brush === 'soft') { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color + '00'); c.globalAlpha = .13; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    else { var S = 15; for (var j = Math.floor((y - r) / S); j <= (y + r) / S; j++) for (var k = Math.floor((x - r) / S); k <= (x + r) / S; k++) { var X0 = k * S + (j % 2 ? S / 2 : 0), Y0 = j * S, d = Math.hypot(X0 - x, Y0 - y); if (d < r) { c.beginPath(); c.arc(X0, Y0, 5.6 * Math.sqrt(1 - d / r) + .4, 0, 7); c.fill(); } } }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  function line(a, b) { var c = X[step], d = Math.hypot(b.x - a.x, b.y - a.y), r0 = a.r, sp = d / Math.max(4, b.t - a.t), f = b.p !== null ? .25 + b.p * 1.3 : brush === 'pen' ? Math.max(.3, 1.15 - sp * .16) : 1; b.r = r0 + (size / 2 * f - r0) * .35; var g = brush === 'dot' ? Math.max(5, b.r * .4) : brush === 'soft' ? Math.max(2, b.r * .22) : Math.max(.8, b.r * .28), n = Math.max(1, Math.ceil(d / g)); for (var i = 1; i <= n; i++) { var k = i / n; dab(c, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, Math.max(.6, r0 + (b.r - r0) * k)); } }
  function snap(s) { var c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(L[s], 0, 0); return { s: s, c: c }; }
  function put(o) { if (o.c.width > W || o.c.height > H) fit(o.c.width, o.c.height); X[o.s].clearRect(0, 0, W, H); X[o.s].drawImage(o.c, (W - o.c.width) / 2, (H - o.c.height) / 2); }
  /* مقاس الورقة يتغير والرسمة تبقى في نصها، والمرجع يبقى راكب عليها */
  function fit(w, h) { if (w === W && h === H) return; var old = ['color', 'sketch', 'ink'].map(snap), dx = (w - W) / 2, dy = (h - H) / 2; W = w; H = h; old.forEach(function (o) { L[o.s].width = W; L[o.s].height = H; X[o.s].drawImage(o.c, dx, dy); }); var r = $('.ref').style; r.right = r.bottom = 'auto'; r.width = 108000 / W + '%'; r.height = 135000 / H + '%'; r.left = (1 - 1080 / W) * 50 + '%'; r.top = (1 - 1350 / H) * 50 + '%'; paper.style.setProperty('--ar', W / H); $('.paperbox').classList.toggle('grown', W !== 1080 || H !== 1350); }
  /* الرسم على كل الشاشة. أول مرة تتمدد الورقة لمقاس الشاشة */
  var desk = $('.desk'), full = false, turn = 0, made = null, shutOut = [], root = document.documentElement;
  function tools(v) { desk.classList.toggle('bare', !v); $('.big-tools').setAttribute('aria-expanded', v); if (!v) shut(); }
  function clean() { return ['color', 'sketch', 'ink'].every(function (k) { var t = document.createElement('canvas'); t.width = W >> 2; t.height = H >> 2; var c = t.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(L[k], 0, 0, t.width, t.height); var d = c.getImageData(0, 0, t.width, t.height).data; for (var i = 3; i < d.length; i += 4) if (d[i]) return false; return true; }); }
  function angle() { return (screen.orientation ? screen.orientation.angle : window.orientation || 0) % 360; }
  function grow() { if (!full || down !== null || W !== 1080 || H !== 1350) return; var w = innerWidth, h = innerHeight; made = angle(); if (w / h < .8) fit(1080, Math.min(2600, Math.round(1080 * h / w))); else fit(Math.min(2700, Math.round(1350 * w / h)), 1350); shape(); }
  /* لف الجوال: الورقة الفاضية تاخذ مقاس الشاشة الجديد، واللي فيها رسم تلف مع الجوال وتبقى مالية الشاشة */
  function shape() {
    turn = 0; if (full && matchMedia('(pointer: coarse)').matches && (W > H) !== (innerWidth > innerHeight)) { var q = ((made === null ? 0 : made) - angle() + 540) % 360 - 180; turn = q === 90 ? 90 : -90; }
    desk.classList.toggle('turned', !!turn); paper.style.setProperty('--turn', turn + 'deg');
  }
  function resized() { if (!full || down !== null) return; if ((W !== 1080 || H !== 1350) && clean()) { fit(1080, 1350); grow(); } else { grow(); shape(); } }
  /* قارئ الشاشة ولوحة المفاتيح يبقون داخل الورقة وهي مالية الشاشة */
  function alone(v) { if (!v) { shutOut.forEach(function (e) { e.inert = false; }); shutOut = []; return; } for (var e = desk; e !== document.body; e = e.parentElement) Array.from(e.parentElement.children).forEach(function (q) { if (q !== e && !q.inert && !/^(SCRIPT|DIALOG)$/.test(q.tagName)) { q.inert = true; shutOut.push(q); } }); }
  function enter() {
    if (full) return; full = true; desk.classList.add('full'); root.classList.add('drawing'); alone(true); tools(true); shut(); shape(); $('.big-off').focus({ preventScroll: true });
    if (!(history.state && history.state.paper)) history.pushState({ paper: 1 }, '');
    var go = null; try { go = root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }) : null; } catch (e) { }
    Promise.resolve(go).then(function () { var o = screen.orientation; if (go && full && o && o.lock && matchMedia('(pointer: coarse)').matches) return o.lock(innerWidth > innerHeight ? 'landscape' : 'portrait'); }).catch(function () { }).then(function () { setTimeout(resized, 350); });
  }
  function leave(back) {
    if (!full) return; full = false; desk.classList.remove('full', 'bare'); root.classList.remove('drawing'); alone(false); shape(); shut(); if (screen.orientation && screen.orientation.unlock) try { screen.orientation.unlock(); } catch (e) { }
    if (document.fullscreenElement) document.exitFullscreen().catch(function () { }); if (back !== true && history.state && history.state.paper) history.back();
    setTimeout(function () { $('#draw').scrollIntoView({ behavior: 'instant' }); $('.big-on').focus({ preventScroll: true }); }, 250);
  }
  /* زر الرجوع يقفل الورقة وما يطلع من الموقع */
  addEventListener('popstate', function () { leave(true); }); if (history.state && history.state.paper) history.replaceState(null, ''); addEventListener('resize', resized);
  $('.big-on').onclick = enter; $('.big-off').onclick = function () { leave(); }; $('.big-undo').onclick = function () { back(); }; $('.big-tools').onclick = function () { tools(desk.classList.contains('bare')); }; document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) leave(); }); addEventListener('keydown', function (e) { if (full && e.key === 'Escape' && mix.hidden) leave(); });
  /* التراجع محدود بالذاكرة (نحو 100 ميجا)، عشان الجوال ما يختنق */
  function area(o) { return (o.all || [o]).reduce(function (n, q) { return n + q.c.width * q.c.height; }, 0); }
  function drop(a) { a.forEach(function (o) { (o.all || [o]).forEach(function (q) { q.c.width = q.c.height = 0; }); }); }
  function push(o) { drop(redo); redo = []; undo.push(o); var n = undo.reduce(function (t, q) { return t + area(q); }, 0); while (undo.length > 1 && (undo.length > 14 || n > 25e6)) { var q = undo.shift(); n -= area(q); drop([q]); } }
  function mark() { push(snap(step)); }
  paper.addEventListener('pointerdown', function (e) { if (down !== null || e.button > 0) return; e.preventDefault(); shut(); if (full) tools(false); desk.classList.add('inking'); down = e.pointerId; paper.setPointerCapture(down); mark(); last = pt(e); last.r = size / 2 * (brush === 'pen' ? .45 : last.p !== null ? .25 + last.p : 1); dab(X[step], last.x, last.y, last.r); ui(); });
  paper.addEventListener('pointermove', function (e) { if (e.pointerId !== down) return; var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (ev.length ? ev : [e]).forEach(function (q) { var b = pt(q); if (Math.hypot(b.x - last.x, b.y - last.y) < .5) return; line(last, b); last = b; }); });
  ['pointerup', 'pointercancel'].forEach(function (n) { paper.addEventListener(n, function (e) { if (e.pointerId === down) { down = null; desk.classList.remove('inking'); keep(); if (full) shape(); } }); });
  function back() { if (!undo.length) return; var o = undo.pop(); if (o.all) { redo.push({ all: ['color', 'sketch', 'ink'].map(snap) }); o.all.forEach(put); } else { redo.push(snap(o.s)); put(o); } ui(); keep(); if (full) shape(); }
  function fwd() { if (!redo.length) return; var o = redo.pop(); if (o.all) { undo.push({ all: ['color', 'sketch', 'ink'].map(snap) }); o.all.forEach(put); } else { undo.push(snap(o.s)); put(o); } ui(); keep(); if (full) shape(); }
  $('.undo').onclick = back; $('.redo').onclick = fwd; addEventListener('keydown', function (e) { if (Math.abs(document.querySelector('#draw').getBoundingClientRect().top) < innerHeight * .6 && (e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? fwd() : back(); } });
  $('.wipeout').onclick = function () { push({ all: ['color', 'sketch', 'ink'].map(snap) }); ['color', 'sketch', 'ink'].forEach(function (k) { X[k].clearRect(0, 0, W, H); }); fit(1080, 1350); if (full) { made = null; grow(); } ui(); keep(); };
  function flat() { var o = document.createElement('canvas'); o.width = W; o.height = H; var c = o.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.drawImage(L.color, 0, 0); c.globalAlpha = step === 'sketch' ? 1 : step === 'ink' ? .4 : 0; c.drawImage(L.sketch, 0, 0); c.globalAlpha = 1; c.drawImage(L.ink, 0, 0); return o; }
  function give(b, n) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }
  /* متصفح إنستقرام وأمثاله ما ينزّل الملفات: نعرض الصورة، والزائر يشاركها أو يحفظها بضغطة مطوّلة */
  var inapp = /Instagram|FBAN|FBAV|Snapchat|TikTok|musical_ly|BytedanceWebview|Line\//i.test(navigator.userAgent), named = 'my-story.png';
  $('.save').onclick = function () { flat().toBlob(function (b) { if (inapp) { present(b, 'my-drawing.png', T('رسمتك', 'Your drawing')); return; } give(b, 'my-drawing.png'); $('.dsaid').textContent = T('بدأ تنزيل رسمتك: my-drawing.png', 'Your drawing is downloading: my-drawing.png'); }); };
  function present(b, n, alt) { blob = b; named = n; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); var im = box.querySelector('img'), card = n === 'my-story.png'; im.width = card ? 1080 : W; im.height = card ? 1920 : H; im.src = url; im.alt = alt; $('.cshare').hidden = !(navigator.canShare && navigator.canShare({ files: [file()] })); $('.csave').hidden = inapp; $('.hold').hidden = !inapp; $('.dsaid').textContent = ''; box.showModal(); }
  /* بطاقة ستوري 9:16: رسمة الزائر، ومين صاحب الموقع. المرجع وصورة الزائر ما يدخلون فيها */
  var box = $('.cardbox'), blob = null, url = null;
  function empty(o) { var t = document.createElement('canvas'); t.width = 108; t.height = 135; var c = t.getContext('2d'); c.drawImage(o, 0, 0, 108, 135); var d = c.getImageData(0, 0, 108, 135).data; for (var i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 745) return false; return true; }
  function story(o) {
    var css = getComputedStyle(document.documentElement), v = function (n) { return css.getPropertyValue(n).trim(); }, k = document.createElement('canvas'); k.width = 1080; k.height = 1920; var c = k.getContext('2d'); c.fillStyle = v('--void'); c.fillRect(0, 0, 1080, 1920);
    for (var j = 0; j < 70; j++) for (var i = 0; i < 40; i++) { var X = i * 28 + (j % 2 ? 14 : 0), Y = j * 28, up = Math.max(0, 1 - Y / 620), dn = Math.max(0, (Y - 1330) / 590), r = Math.max(up * up, dn * dn) * 15; if (r < .5) continue; c.fillStyle = up > dn ? v('--violet') : v('--forest'); c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); }
    var q = Math.min(860 / W, 1120 / H), w = W * q, h = H * q, x = 540 - w / 2, y = 800 - h / 2; c.fillStyle = v('--violet'); c.fillRect(x + 24, y + 24, w, h); c.drawImage(o, x, y, w, h);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = T('rtl', 'ltr'); c.fillStyle = v('--paper'); c.font = '400 62px ' + v('--display'); c.fillText(T('رسمتها في موقع أحمد', "I drew this on Ahmed's site"), 540, 1450); c.direction = 'ltr'; c.fillStyle = v('--glow'); c.font = '400 80px ' + v('--display'); c.fillText('@ahmed_alien_12', 540, 1565); return k;
  }
  $('.story').onclick = function () { var o = flat(); if (empty(o)) { $('.dsaid').textContent = T('ارسم شي أول، وبعدها نسوي لك البطاقة.', 'Draw something first, then make the card.'); return; } var f = getComputedStyle(document.documentElement).getPropertyValue('--display'); Promise.all([document.fonts.load('400 62px ' + f, 'رسمتها'), document.fonts.load('400 62px ' + f, 'Ahmed')]).catch(function () { }).then(function () { story(o).toBlob(function (b) { present(b, 'my-story.png', T('بطاقة فيها رسمتك وحساب أحمد', 'A card with your drawing and the Ahmed account')); }, 'image/png'); }); };
  function file() { return new File([blob], named, { type: 'image/png' }); }
  $('.cshare').onclick = function () { navigator.share({ files: [file()] }).catch(function () { }); }; $('.csave').onclick = function () { give(blob, named); }; $('.cclose').onclick = function () { box.close(); }; box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  $$('.steps button').forEach(function (b) { b.onclick = function () { setStep(b.dataset.s); }; }); $$('.brushes button').forEach(function (b) { b.onclick = function () { brush = b.dataset.b; if (brush === 'dot' && size < 50) size = 70; ui(); }; }); $('#size').oninput = function () { size = +this.value; }; $('#ghost').oninput = ghost;
  $$('.refs button').forEach(function (b) { b.onclick = function () { setRef(+b.dataset.i); }; }); $('#mine').onchange = function () { if (this.files[0]) setRef(-1, URL.createObjectURL(this.files[0])); };
  /* الرسمة تنحفظ في جهاز الزائر فقط، وترجع له إذا حدّث الصفحة */
  var dbp = null, timer = 0, drew = false;
  function db() { return dbp || (dbp = new Promise(function (ok, no) { var q = indexedDB.open('ahmed-draw', 1); q.onupgradeneeded = function () { q.result.createObjectStore('p'); }; q.onsuccess = function () { ok(q.result); }; q.onerror = no; })); }
  function store(v) { return db().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction('p', v === undefined ? 'readonly' : 'readwrite'), o = t.objectStore('p'), q = v === undefined ? o.get('now') : v ? o.put(v, 'now') : o.delete('now'); t.oncomplete = function () { ok(q.result); }; t.onerror = t.onabort = no; }); }); }
  function keep() { drew = true; clearTimeout(timer); timer = setTimeout(save, 700); }
  function save() {
    clearTimeout(timer); timer = 0; if (down !== null) return keep(); kept = !clean(); if (!kept) return store(null).catch(function () { }); var w = W, h = H, m = made, s = step;
    Promise.all(['color', 'sketch', 'ink'].map(function (k) { return new Promise(function (ok) { L[k].toBlob(ok, 'image/png'); }).then(function (b) { return b.arrayBuffer(); }); })).then(function (a) { return store({ w: w, h: h, made: m, step: s, a: a }); }).catch(function () { });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden && timer) save(); }); addEventListener('pagehide', function () { if (timer) save(); });
  if (window.indexedDB) store().then(function (v) { if (!v) return; return Promise.all(v.a.map(function (b) { return createImageBitmap(new Blob([b], { type: 'image/png' })); })).then(function (m) { if (drew || down !== null) return; fit(v.w, v.h); made = v.made; ['color', 'sketch', 'ink'].forEach(function (k, i) { X[k].drawImage(m[i], 0, 0); }); kept = true; setStep(v.step); ui(); if (full) shape(); }); }).catch(function () { });
  addEventListener('lang', function () { $('.dsaid').textContent = ''; });
  window.DRAW = { ref: setRef }; setRef(CAST.findIndex(function (c) { return c.id === 'draw-final'; }));
})();
