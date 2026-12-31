/* عربي / English */
(function () {
  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) { } var q = new URLSearchParams(location.search).get('lang'), ok = function (v) { return /^ar/i.test(v) ? 'ar' : /^en/i.test(v) ? 'en' : null; }, L = ok(q) || ok(saved) || (/^ar/.test(navigator.language) ? 'ar' : 'en'), M = { 'يناير': 'January', 'فبراير': 'February', 'مارس': 'March', 'مايو': 'May', 'يونيو': 'June', 'يوليو': 'July', 'أغسطس': 'August', 'سبتمبر': 'September', 'أكتوبر': 'October', 'نوفمبر': 'November', 'ديسمبر': 'December', 'أحمد': 'Ahmed', 'مسابقة قرانديزر': 'Grendizer contest' };
  window.T = function (a, e) { return L === 'ar' ? a : e; };
  window.TD = function (s) { return L === 'ar' ? s : s.split(' ').length > 1 && M[s] ? M[s] : s.split(' ').map(function (w) { return M[w] || w; }).join(' '); };
  window.TA = function (c) { return L === 'ar' ? c.alt : 'Drawing by Ahmed' + (c.date ? ', ' + TD(c.date) : ''); };
  function put() {
    var h = document.documentElement; h.lang = L; h.dir = L === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (e) { if (!e.dataset.ar) e.dataset.ar = e.textContent; e.textContent = e.dataset[L]; });
    document.querySelectorAll('[data-en-label]').forEach(function (e) { if (!e.dataset.arLabel) e.dataset.arLabel = e.getAttribute('aria-label'); e.setAttribute('aria-label', L === 'ar' ? e.dataset.arLabel : e.dataset.enLabel); });
    document.querySelectorAll('[data-en-alt]').forEach(function (e) { if (!e.dataset.arAlt) e.dataset.arAlt = e.alt; e.alt = L === 'ar' ? e.dataset.arAlt : e.dataset.enAlt; });
    document.querySelectorAll('[data-n]').forEach(function (b) { b.setAttribute('aria-label', TA(CAST[b.dataset.n - 1])); }); var t = document.getElementById('idea'); t.placeholder = T('مثلًا: وجهي بستايل مانجا', 'For example: my face, manga style'); document.title = T('أحمد، رسام وجوه ومانجا', 'Ahmed, face and manga artist'); dispatchEvent(new Event('lang'));
  }
  document.querySelector('.lang').onclick = function () { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lang', L); } catch (e) { } put(); }; put();
})();
