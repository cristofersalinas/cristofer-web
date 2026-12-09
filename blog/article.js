/* Visor de documentos (por ejemplo, el extracto de una revista) dentro de la página de una entrada */
(function () {
  var Site = window.Site || { t: function (k) { return k; } };
  var btn = document.querySelector('.doc-open');
  if (!btn) return;
  var pages = [];
  try { pages = JSON.parse(btn.getAttribute('data-pages')); } catch (e) { return; }
  var dlg;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  btn.addEventListener('click', function () {
    if (!dlg) {
      dlg = el('dialog', 'doc');
      dlg.setAttribute('aria-label', Site.t('doc.viewer'));
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
      var bar = el('div', 'doc-bar');
      bar.appendChild(el('span', 'doc-title', btn.getAttribute('data-title') || 'Documento'));
      var cl = el('button', 'doc-close', Site.t('doc.close')); cl.type = 'button';
      cl.addEventListener('click', function () { dlg.close(); });
      bar.appendChild(cl); dlg.appendChild(bar);
      var sc = el('div', 'doc-pages');
      pages.forEach(function (src, i) { var im = el('img'); im.src = src; im.alt = Site.t('doc.page', { i: i + 1, n: pages.length }); sc.appendChild(im); });
      dlg.appendChild(sc);
    }
    dlg.showModal();
    var sc2 = dlg.querySelector('.doc-pages'), at = sc2.children[+btn.getAttribute('data-open') || 0];
    if (at && (+btn.getAttribute('data-open') || 0) > 0) {
      Promise.all(Array.prototype.map.call(sc2.children, function (im) { return im.decode ? im.decode().catch(function () {}) : null; }))
        .then(function () { sc2.scrollTop = at.offsetTop - sc2.offsetTop - 16; });
    }
  });
})();
