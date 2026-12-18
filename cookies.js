/* Aviso de cookies de alentopilates.es (primera capa + configuración).
   La web no instala cookies de análisis, publicidad ni de terceros: solo guarda
   en este navegador la elección del usuario (almacenamiento técnico, 24 meses). */
(function () {
  var KEY = 'alento-cookies', MAX = 730 * 864e5;
  var base = (document.currentScript && document.currentScript.getAttribute('data-base')) || '';
  function get() { try { var v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.ts < MAX ? v : null; } catch (e) { return null; } }
  function set(choice) { try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, ts: Date.now() })); } catch (e) {} close(); }
  var css = '#ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:560px;margin:0 auto;background:#fff;color:#3E4C38;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:20px 22px;font:14px/1.55 Poppins,system-ui,sans-serif}'
    + '#ck p{margin:0 0 14px}#ck a{color:#B5714F}#ck .r{display:flex;flex-wrap:wrap;gap:8px}'
    + '#ck button{font:500 14px Poppins,system-ui,sans-serif;border:0;border-radius:40px;padding:9px 16px;cursor:pointer;background:#3E4C38;color:#F1ECE2}'
    + '#ck button.g{background:transparent;color:#3E4C38;box-shadow:inset 0 0 0 1.5px #3E4C38}#ck button.l{background:none;color:#3E4C38;text-decoration:underline;padding:9px 4px}'
    + '#ck .t{display:flex;justify-content:space-between;gap:12px;align-items:center;border-top:1px solid #eee;padding:10px 0}#ck .t small{color:#7A8C67}#ck h3{margin:0 0 8px;font-size:16px}';
  var box;
  function close() { if (box) { box.remove(); box = null; } }
  function el(html) { close(); if (!document.getElementById('ck-css')) { var s = document.createElement('style'); s.id = 'ck-css'; s.textContent = css; document.head.appendChild(s); }
    box = document.createElement('div'); box.id = 'ck'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Aviso de cookies'); box.innerHTML = html; document.body.appendChild(box);
    box.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'ok') set('acepto'); else if (a === 'no') set('rechazo'); else if (a === 'cfg') panel(); else if (a === 'save') set(box.querySelector('#ck-all') && box.querySelector('#ck-all').checked ? 'acepto' : 'rechazo'); }); }
  function first() {
    el('<p>Utilizamos únicamente almacenamiento técnico propio, necesario para el funcionamiento de la web y para recordar su elección sobre cookies. No utilizamos cookies de análisis, de publicidad ni de terceros. Puede obtener más información pulsando <a href="' + base + 'cookies/">Más información</a> o bien conocer cómo cambiar la configuración pulsando en <a href="#" data-a="cfg">Configuración de cookies</a>.</p>'
      + '<div class="r"><button data-a="ok">Acepto</button><button class="g" data-a="no">Rechazo</button><button class="l" data-a="cfg">Configuración de cookies</button></div>');
  }
  function panel() {
    var v = get();
    el('<h3>Configuración de cookies</h3>'
      + '<div class="t"><span>Cookies técnicas (necesarias)<br><small>Guardan su elección sobre cookies. <a href="' + base + 'cookies/">Información</a></small></span><small>Siempre activas</small></div>'
      + '<div class="t"><span>Cookies de análisis, publicidad o de terceros<br><small>Esta web no las utiliza.</small></span><small>No se usan</small></div>'
      + '<p style="margin-top:10px">Al pulsar «Guardar configuración» se guardará su selección. Si no ha seleccionado ninguna opción, equivale a rechazar todas las cookies no necesarias.</p>'
      + '<div class="r"><button data-a="save">Guardar configuración</button><button class="g" data-a="ok">Acepto</button><button class="g" data-a="no">Rechazo</button></div>');
  }
  window.alentoCookies = { open: panel };
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-cookies]'); if (t) { e.preventDefault(); panel(); } });
  function start() { if (!get()) first(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
