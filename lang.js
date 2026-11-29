// Picks French or English: saved choice, then ?lang=, then the browser language.
(function () {
  var html = document.documentElement;
  function set(l) {
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l);
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  set(q === 'fr' || q === 'en' ? q : saved || (nav === 'fr' ? 'fr' : 'en'));
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-set]');
    if (b) set(b.getAttribute('data-set'));
  });
})();
