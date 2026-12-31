/* موسيقى ولمسة هوفر. الصوت يبدأ بعد أول ضغطة، والزر يكتمه، والاختيار ينحفظ */
(function () {
  var b = document.querySelector('.snd'), off = false, started = false, A = {}; try { off = localStorage.getItem('mute') === '1'; } catch (e) { }
  function a(n, v, l) { var x = new Audio('sound/' + n + (n === 'music' && new Audio().canPlayType('audio/ogg; codecs="opus"') ? '.ogg' : '.mp3') + '?v=2'); x.preload = 'auto'; x.volume = v; x.loop = !!l; A[n] = x; x.v = v; return x; }
  a('music', 1, 1); /* المستوى الهادي داخل الملف نفسه، لأن الآيفون يتجاهل volume */ a('hover1', .09); a('hover2', .09); a('hover3', .09);
  function ui() { b.setAttribute('aria-pressed', !off && started); b.textContent = !off && started ? T('الصوت شغال', 'Sound on') : T('شغّل الصوت', 'Turn sound on'); }
  function start() { if (off) return; started = true; ['music'].forEach(function (n) { A[n].play().catch(function () { started = false; ui(); }); }); ui(); }
  b.onclick = function (e) { e.stopPropagation(); if (started && !off) { off = true; Object.keys(A).forEach(function (k) { A[k].pause(); }); } else { off = false; start(); } try { localStorage.setItem('mute', off ? '1' : '0'); } catch (x) { } ui(); };
  ['pointerup', 'keydown'].forEach(function (n) { addEventListener(n, function (e) { if (!started && !off && !(e.target.closest && e.target.closest('.snd'))) start(); }); });
  document.addEventListener('visibilitychange', function () { if (!started || off) return; ['music'].forEach(function (n) { document.hidden ? A[n].pause() : A[n].play().catch(function () { }); }); });
  window.SND = { on: function () { return started && !off; } };
  /* مؤثر واحد فقط: لمسة خفيفة عند المرور على الأزرار */
  var last = 0, k = 0; document.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse' || off || !started) return; var t = e.target.closest('button,a,label.none'), n = performance.now(); if (!t || t.contains(e.relatedTarget) || n - last < 70) return; last = n; var x = A['hover' + (k++ % 3 + 1)]; x.currentTime = 0; x.play().catch(function () { }); });
  addEventListener('lang', ui); ui();
})();
