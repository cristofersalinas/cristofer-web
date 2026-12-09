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

    var h = el('h2', 'post-title');
    if (p.url) { var a = el('a', null, p.title); a.href = p.url; h.appendChild(a); } else { h.textContent = p.title; }
    body.appendChild(h);
    if (p.subtitle) body.appendChild(el('p', 'post-sub', p.subtitle));

    var tags = el('ul', 'post-tags');
    [['industry', p.industry], ['type', p.type]].forEach(function (t) {
      if (t[1]) tags.appendChild(el('li', 'tag-' + t[0], t[1]));
    });
    if (p.example) tags.appendChild(el('li', 'tag-example', 'Ejemplo'));
    body.appendChild(tags);

    art.appendChild(body);
    if (p.image) {
      var img = el('img', 'post-img'); img.src = p.image; img.alt = ''; img.loading = 'lazy';
      art.appendChild(img);
    }
    return art;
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
