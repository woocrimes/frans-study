// Thema, navigatie, uitspraak (Web Speech API) en kleine hulpjes
(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  window.store = { get: get, set: set };
  var saved = get('fr-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  window.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  window.speak = function (text, btn) {
    if (!('speechSynthesis' in window)) { alert('Deze browser kan geen tekst voorlezen.'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/…|\.\.\./g, ', ').replace(/ \/ /g, ', ').replace(/\([^)]*\)/g, ''));
    u.lang = 'fr-FR'; u.rate = 0.85;
    var vs = speechSynthesis.getVoices().filter(function (v) { return /^fr/i.test(v.lang); });
    var v = vs.filter(function (v) { return /BE/i.test(v.lang); })[0] || vs[0];
    if (v) { u.voice = v; u.lang = v.lang; }
    else if (speechSynthesis.getVoices().length && btn) btn.title = 'Geen Franse stem gevonden op dit toestel: de uitspraak kan verkeerd klinken.';
    speechSynthesis.speak(u);
  };
  window.sayBtn = function (t) { return '<button class="say" type="button" aria-label="Luister" title="Luister" data-say="' + esc(t) + '">🔊</button>'; };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.say');
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.getAttribute('data-say'), b); }
  }, true);
  if ('speechSynthesis' in window) speechSynthesis.getVoices();

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('nav.top');
    if (nav) {
      var here = location.pathname.split('/').pop();
      nav.innerHTML = [['index.html', '← Home'], ['examen.html', 'Examen'], ['gesprek.html', 'Gesprek'], ['dialoog.html', 'Dialoog'], ['woordenschat.html', 'Woorden'], ['oefenen.html', 'Oefenen'], ['taal.html', 'Taal']]
        .map(function (p) { return p[0] === here ? '<b>' + p[1] + '</b>' : '<a href="' + p[0] + '">' + p[1] + '</a>'; }).join('');
    }
    document.querySelectorAll('.fr').forEach(function (el) { el.lang = 'fr'; el.insertAdjacentHTML('beforeend', sayBtn(el.textContent)); });
    document.querySelectorAll('.check[data-key]').forEach(function (ul) {
      var key = 'fr-check-' + ul.getAttribute('data-key'), st = JSON.parse(get(key) || '{}');
      ul.querySelectorAll('input').forEach(function (c, i) {
        c.checked = !!st[i];
        c.onchange = function () { st[i] = c.checked; set(key, JSON.stringify(st)); };
      });
    });
    var b = document.createElement('button');
    b.className = 'theme-btn'; b.textContent = '◐ thema';
    b.onclick = function () {
      var cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next); set('fr-theme', next);
    };
    document.body.appendChild(b);
  });
})();
