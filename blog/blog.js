(function () {
  var FILTERS = ['todo', 'fintech', 'marketplace', 'citas'];
  var list = document.getElementById('post-list');
  var empty = document.getElementById('empty');
  var tabs = document.querySelectorAll('[role="tab"]');
  var posts = (window.POSTS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });

  function fmt(d) {
    var dt = new Date(d + 'T12:00:00');
    return dt.toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '');
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function card(p) {
    var art = el('article', 'post');
    var body = el('div', 'post-body');

    var meta = el('div', 'post-meta');
    var av = el('img', 'avatar'); av.src = '../img/portrait.jpg'; av.alt = ''; av.width = 24; av.height = 24;
    meta.appendChild(av);
    meta.appendChild(el('span', 'author', 'Cristofer Salinas'));
    meta.appendChild(el('span', 'dot', '·'));
    meta.appendChild(el('time', 'date', fmt(p.date)));
    body.appendChild(meta);

    var link = p.sourceUrl || p.url;
    if (p.title) {
      var h = el('h2', 'post-title');
      if (link) { var a = el('a', null, p.title); a.href = link; if (p.sourceUrl) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } h.appendChild(a); } else { h.textContent = p.title; }
      body.appendChild(h);
    }
    if (p.subtitle) body.appendChild(el('p', 'post-sub', p.subtitle));
    if (p.text) {
      var tx = el('p', p.title ? 'post-text' : 'post-text post-text-lead', p.text);
      body.appendChild(tx);
      if (p.text.length > 320) {
        var tg = el('button', 'post-more', 'Leer más');
        tg.type = 'button'; tg.setAttribute('aria-expanded', 'false');
        tg.addEventListener('click', function () {
          var open = tx.classList.toggle('expanded');
          tg.textContent = open ? 'Leer menos' : 'Leer más';
          tg.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        body.appendChild(tg);
      }
    }

    var tags = el('ul', 'post-tags');
    var SRC = { x: 'X', linkedin: 'LinkedIn' };
    [['industry', p.industry], ['type', p.type || (p.source ? 'Post corto' : null)]].forEach(function (t) {
      if (t[1]) tags.appendChild(el('li', 'tag-' + t[0], t[1]));
    });
    if (p.source) tags.appendChild(el('li', 'tag-source', SRC[p.source] || p.source));
    if (p.example) tags.appendChild(el('li', 'tag-example', 'Ejemplo'));
    body.appendChild(tags);
    if (p.pages) {
      var row = el('div', 'post-docs');
      var vb = el('button', 'doc-btn', 'Ver el extracto (' + p.pages.length + ' págs.)');
      vb.type = 'button';
      vb.addEventListener('click', function () { openDoc(p); });
      row.appendChild(vb);
      if (p.pdf) { var d = el('a', 'doc-link', 'Descargar PDF'); d.href = p.pdf; d.setAttribute('download', ''); row.appendChild(d); }
      body.appendChild(row);
    }
    if (p.source && p.sourceUrl) {
      var o = el('a', 'post-origin', 'Ver el post original en ' + (SRC[p.source] || p.source) + ' ↗');
      o.href = p.sourceUrl; o.target = '_blank'; o.rel = 'noopener noreferrer';
      body.appendChild(o);
    }

    art.appendChild(body);
    if (p.image) {
      var img = el('img', 'post-img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; if (p.imagePos) img.style.objectPosition = p.imagePos;
      art.appendChild(img);
    }
    return art;
  }

  var dlg;
  function openDoc(p) {
    if (!dlg) {
      dlg = el('dialog', 'doc');
      dlg.setAttribute('aria-label', 'Visor del documento');
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.textContent = '';
    var bar = el('div', 'doc-bar');
    bar.appendChild(el('span', 'doc-title', p.title));
    var cl = el('button', 'doc-close', 'Cerrar'); cl.type = 'button';
    cl.addEventListener('click', function () { dlg.close(); });
    bar.appendChild(cl);
    dlg.appendChild(bar);
    var sc = el('div', 'doc-pages');
    p.pages.forEach(function (src, i) {
      var im = el('img'); im.src = src; im.alt = 'Página ' + (i + 1) + ' de ' + p.pages.length;
      sc.appendChild(im);
    });
    dlg.appendChild(sc);
    dlg.showModal();
    var at = sc.children[p.openAt || 0];
    if (at && (p.openAt || 0) > 0) {
      Promise.all(Array.prototype.map.call(sc.children, function (im) { return im.decode ? im.decode().catch(function () {}) : null; }))
        .then(function () { sc.scrollTop = at.offsetTop - sc.offsetTop - 16; });
    }
  }

  function render(filter) {
    list.textContent = '';
    var shown = posts.filter(function (p) { return filter === 'todo' || p.category === filter; });
    shown.forEach(function (p) { list.appendChild(card(p)); });
    empty.hidden = shown.length > 0;
    tabs.forEach(function (t) {
      var on = t.dataset.filter === filter;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
  }

  function current() {
    var h = (location.hash || '').replace('#', '');
    return FILTERS.indexOf(h) > -1 ? h : 'todo';
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      history.replaceState(null, '', t.dataset.filter === 'todo' ? location.pathname : '#' + t.dataset.filter);
      render(t.dataset.filter);
    });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n == null) return;
      var next = tabs[(n + tabs.length) % tabs.length];
      next.focus(); next.click();
    });
  });
  window.addEventListener('hashchange', function () { render(current()); });
  render(current());
})();
