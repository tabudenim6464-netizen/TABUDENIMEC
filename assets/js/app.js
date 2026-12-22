/* TABU DENIM — tienda: catálogo por colores, ficha con galería, bolsa y pedido por WhatsApp */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var WA = '593983077517';
  var IMG = 'assets/img/p/';
  var ASK = 'Necesito asesoría';
  var DATA = window.TABU_CATALOG;
  var PRODUCTS = DATA.products;
  var byId = {}; PRODUCTS.forEach(function (p, i) { p.order = i; byId[p.id] = p; });

  /* ---------- Helpers ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + (n % 1 ? n.toFixed(2).replace('.', ',') : String(n)); };
  var cents = function (c) { return '$' + (c / 100).toFixed(2).replace('.', ','); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wa = function (text) { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var img = function (file, sm) { return IMG + file + (sm ? '-sm' : '') + '.webp'; };
  var srcset = function (file) { return img(file, true) + ' 560w, ' + img(file) + ' 1000w'; };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var sizeRange = function (p) { if (p.sizesLabel) return p.sizesLabel; return 'Tallas ' + (p.sizes.length > 1 ? p.sizes[0] + '–' + p.sizes[p.sizes.length - 1] : p.sizes[0]); };
  /* Opciones de compra: productos simples = 1 opción con 1 grupo de tallas; conjuntos = varias opciones con varias tallas */
  var optsOf = function (p) { return p.options || [{ label: '', price: p.price, groups: [['Talla', p.sizes]] }]; };
  var minPrice = function (p) { return Math.min.apply(null, optsOf(p).map(function (o) { return o.price || 1e9; })); };
  var priceTxt = function (p) { if (p.options) return 'Desde ' + money(minPrice(p)); return p.price ? money(p.price) : 'Precio por consulta'; };
  var unitOf = function (it) { return optsOf(byId[it.id])[it.opt || 0].price; };
  var nameOf = function (it) { var p = byId[it.id]; return p.name + (p.options ? ' · ' + p.options[it.opt || 0].label : ''); };
  var firstImg = function (p, color) {
    var v = p.variants.filter(function (x) { return x.color === color && !x.view; })[0] || p.variants[0];
    return v.img;
  };

  /* ---------- Tema claro / oscuro ---------- */
  var root = document.documentElement, themeBtn = $('#themeBtn'), metaTheme = $('#metaTheme');
  function applyTheme(t, animate) {
    var set = function () { root.setAttribute('data-theme', t); };
    if (animate && !reduce && document.startViewTransition) document.startViewTransition(set); else set();
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#09090b' : '#ffffff');
  }
  applyTheme(root.getAttribute('data-theme') || 'light');
  themeBtn.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(t, true);
    try { localStorage.setItem('tabu-theme', t); } catch (e) {}
  });

  /* ---------- Header / menú ---------- */
  var header = $('#header'), nav = $('#mainNav'), menuBtn = $('#menuBtn');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    if (open) nav.style.height = (window.innerHeight - header.getBoundingClientRect().bottom) + 'px';
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
    document.body.classList.toggle('locked', open);
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1024 && nav.classList.contains('open')) setMenu(false); });

  /* ---------- Catálogo ---------- */
  var grid = $('#grid'), filtersEl = $('#filters'), sortEl = $('#sort'), countEl = $('#resultCount');
  var state = { cat: 'todos', sort: 'featured' };
  var inCat = function (p, c) { return c === 'todos' || (c === 'best' ? !!p.best : p.cat === c); };
  filtersEl.innerHTML = DATA.cats.map(function (c) {
    var n = PRODUCTS.filter(function (p) { return inCat(p, c[0]); }).length;
    return '<button class="filter" type="button" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === 'todos') + '">' + c[1] + ' <sup>' + n + '</sup></button>';
  }).join('');

  var small = window.matchMedia('(max-width:760px)');
  var MAXDOTS = small.matches ? 4 : 6;
  var onSmall = function () { var m = small.matches ? 4 : 6; if (m !== MAXDOTS) { MAXDOTS = m; render(); } };
  if (small.addEventListener) small.addEventListener('change', onSmall);
  function cardHTML(p, i) {
    var c0 = p.colors[0];
    var dots = p.colors.slice(0, MAXDOTS).map(function (c, k) {
      return '<button type="button" class="sw" data-sw="' + esc(c.color) + '" aria-label="Color ' + esc(c.color) + '" aria-pressed="' + (k === 0) + '" style="--c:' + c.hex + '"></button>';
    }).join('') + (p.colors.length > MAXDOTS ? '<button type="button" class="sw-more" data-open="' + p.id + '" aria-label="Ver los ' + p.colors.length + ' colores">+' + (p.colors.length - MAXDOTS) + '</button>' : '');
    return '<article class="pcard" data-id="' + p.id + '" style="--d:' + (reduce ? 0 : Math.min(i, 8) * 40) + 'ms">' +
      '<div class="pcard-media' + (p.contain ? ' contain' : '') + '">' +
        (p.badge ? '<span class="pbadge' + (p.best ? ' is-best' : '') + '">' + esc(p.badge) + '</span>' : '') +
        '<button class="pcard-hit" type="button" data-open="' + p.id + '" aria-label="Ver ' + esc(p.name) + '">' +
          '<img src="' + img(firstImg(p, c0.color), true) + '" srcset="' + srcset(firstImg(p, c0.color)) + '" sizes="(max-width:760px) 50vw, 25vw" alt="' + esc(p.name) + ' color ' + esc(c0.color) + '" loading="' + (i < 4 ? 'eager' : 'lazy') + '" decoding="async" width="560" height="747">' +
        '</button>' +
        '<button class="pcard-quick" type="button" data-open="' + p.id + '"><svg><use href="#i-bag"/></svg> Elegir talla</button>' +
      '</div>' +
      '<div class="pcard-body">' +
        '<div class="sws" role="group" aria-label="Colores de ' + esc(p.name) + '">' + dots + '</div>' +
        '<h3 class="pcard-title"><button type="button" data-open="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="pcard-meta"><span class="pcard-color">' + esc(c0.color) + '</span> · ' + p.colors.length + (p.colors.length === 1 ? ' color' : ' colores') + ' · ' + sizeRange(p) + '</p>' +
        '<p class="pcard-price' + (p.price || p.options ? '' : ' ask') + '">' + priceTxt(p) + '</p>' +
        '<button class="pcard-add" type="button" data-open="' + p.id + '"><svg><use href="#i-bag"/></svg> Elegir talla</button>' +
      '</div></article>';
  }
  function render() {
    var list = PRODUCTS.filter(function (p) { return inCat(p, state.cat); });
    var big = 1e6;
    if (state.sort === 'price-asc') list.sort(function (a, b) { return (a.price || big) - (b.price || big); });
    else if (state.sort === 'price-desc') list.sort(function (a, b) { return (b.price || -1) - (a.price || -1); });
    else if (state.sort === 'colors') list.sort(function (a, b) { return b.colors.length - a.colors.length; });
    grid.innerHTML = list.map(cardHTML).join('');
    grid.classList.add('is-ready');
    countEl.textContent = list.length + (list.length === 1 ? ' modelo' : ' modelos');
  }
  function setCat(cat, scroll) {
    state.cat = cat;
    $$('.filter', filtersEl).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === cat)); });
    render();
    if (scroll) $('#tienda').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  filtersEl.addEventListener('click', function (e) { var b = e.target.closest('.filter'); if (b) setCat(b.dataset.cat); });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; render(); });
  $$('[data-goto]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); setMenu(false); setCat(a.dataset.goto, true); }); });

  // cambio de color en la tarjeta
  function swapCard(card, color) {
    var p = byId[card.dataset.id], im = $('.pcard-hit img', card), f = firstImg(p, color);
    im.src = img(f, true); im.srcset = srcset(f); im.alt = p.name + ' color ' + color;
    $$('.sw', card).forEach(function (s) { s.setAttribute('aria-pressed', String(s.dataset.sw === color)); });
    $('.pcard-color', card).textContent = color;
    card.dataset.color = color;
  }
  grid.addEventListener('click', function (e) {
    var sw = e.target.closest('.sw');
    if (sw) { swapCard(sw.closest('.pcard'), sw.dataset.sw); return; }
    var t = e.target.closest('[data-open]');
    if (t) { var card = t.closest('.pcard'); openQV(t.dataset.open, t, card && card.dataset.color); }
  });
  // vista previa al pasar el mouse por los colores (escritorio)
  grid.addEventListener('mouseover', function (e) { var sw = e.target.closest('.sw'); if (sw && window.matchMedia('(hover:hover)').matches) swapCard(sw.closest('.pcard'), sw.dataset.sw); });
  render();

  /* ---------- Diálogos (focus trap + Esc) ---------- */
  var openStack = [];
  function focusables(el) { return $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', el).filter(function (x) { return x.offsetParent !== null; }); }
  function openDialog(el, overlay, ret) {
    el.hidden = false; if (overlay) overlay.hidden = false;
    document.body.classList.add('locked');
    openStack.push({ el: el, overlay: overlay, ret: ret || document.activeElement });
    var f = focusables(el); (f[1] || f[0] || el).focus({ preventScroll: true });
  }
  function closeDialog() {
    var d = openStack.pop(); if (!d) return;
    if (d.el.id === 'qv') clearLink();
    d.el.hidden = true; if (d.overlay) d.overlay.hidden = true;
    if (!openStack.length) document.body.classList.remove('locked');
    if (d.ret && d.ret.focus && document.contains(d.ret)) d.ret.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) {
    var top = openStack[openStack.length - 1]; if (!top) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (top.el.id === 'qv' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('.chips')) { e.preventDefault(); qvStep(e.key === 'ArrowRight' ? 1 : -1); }
    if (e.key === 'Tab') {
      var f = focusables(top.el); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeDialog); });
  $$('.overlay').forEach(function (o) { o.addEventListener('click', closeDialog); });

  /* ---------- Ficha de producto (galería + opciones) ---------- */
  var qv = $('#qv'), qvOverlay = $('#qvOverlay'), cur = null, sel = {}, gIdx = 0, gal = [];
  function chips(container, items, current, isColor) {
    container.setAttribute('role', 'radiogroup');
    container.innerHTML = items.map(function (it) {
      var label = isColor ? it.color : it;
      return '<button type="button" class="chip" role="radio" data-val="' + esc(label) + '" aria-checked="' + (current === label) + '">' +
        (isColor ? '<span class="dot" style="background:' + it.hex + '"></span>' : '') + esc(label) + '</button>';
    }).join('');
  }
  function galleryFor(p, color) {
    // fotos del color elegido primero (frontal + otras vistas), luego el resto
    var mine = p.variants.filter(function (v) { return v.color === color; });
    var rest = p.variants.filter(function (v) { return v.color !== color; });
    // una foto compartida por varios colores aparece una sola vez y no cambia el color elegido
    var uses = {}, seenImg = {};
    p.variants.forEach(function (v) { uses[v.img] = (uses[v.img] || 0) + 1; });
    return mine.concat(rest).filter(function (v) { if (seenImg[v.img]) return false; seenImg[v.img] = 1; return true; })
      .map(function (v) { return uses[v.img] > 1 ? { color: v.color, img: v.img, view: v.view, hex: v.hex, shared: true } : v; });
  }
  function showGal(i) {
    gIdx = (i + gal.length) % gal.length;
    var v = gal[gIdx], m = $('#qvImg');
    m.src = img(v.img); m.alt = cur.name + ' · ' + (v.shared ? 'varios colores' : v.color) + (v.view ? ' (' + v.view + ')' : '');
    $$('#qvThumbs button').forEach(function (b, k) { b.setAttribute('aria-current', String(k === gIdx)); });
    var t = $$('#qvThumbs button')[gIdx]; if (t) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    $('#qvCount').textContent = (gIdx + 1) + ' / ' + gal.length;
    if (!v.view && !v.shared && v.color !== sel.color) setColor(v.color, true);
  }
  function qvStep(d) { showGal(gIdx + d); }
  function buildGal(color, keepIdx) {
    gal = galleryFor(cur, color);
    $('#qvThumbs').innerHTML = gal.map(function (v, k) {
      return '<button type="button" aria-label="Foto ' + (k + 1) + ': ' + (v.shared ? 'varios colores' : esc(v.color)) + (v.view ? ' ' + esc(v.view) : '') + '"><img src="' + img(v.img, true) + '" alt="" loading="lazy" width="80" height="106"></button>';
    }).join('');
    showGal(keepIdx || 0);
  }
  function setColor(color, fromGallery) {
    sel.color = color;
    $$('#qvColors .chip').forEach(function (x) { x.setAttribute('aria-checked', String(x.dataset.val === color)); });
    $('#qvColorName').textContent = color;
    if (!fromGallery) buildGal(color);
    if (!qv.hidden) setLink();
  }
  function openQV(id, from, color) {
    var p = byId[id]; if (!p) return; cur = p;
    sel = { opt: 0, sizes: [], color: color || p.colors[0].color, qty: 1 };
    qv.classList.toggle('contain', !!p.contain);
    $('#qvKicker').textContent = p.line;
    $('#qvTitle').textContent = p.name;
    $('#qvOptsBox').hidden = !p.options;
    if (p.options) chips($('#qvOpts'), p.options.map(function (o) { return o.label + ' · ' + money(o.price); }), p.options[0].label + ' · ' + money(p.options[0].price), false);
    $('#qvBadge').textContent = p.badge || ''; $('#qvBadge').hidden = !p.badge;
    $('#qvDesc').textContent = p.desc;
    $('#qvFeats').innerHTML = p.feats.map(function (f) { return '<li><svg><use href="#i-check"/></svg>' + esc(f) + '</li>'; }).join('');
    renderSizes();
    chips($('#qvColors'), p.colors, sel.color, true);
    $('#qvColorName').textContent = sel.color;
    $('#qvQty').textContent = '1';
    $('#qvSizeErr').hidden = true;
    buildGal(sel.color);
    openDialog(qv, qvOverlay, from);
    $('.qv-body', qv).scrollTop = 0;
    setLink();
  }

  /* ---------- Enlace directo a un producto (para enviar al cliente) ----------
     Formato: …/#producto=gurkha&color=camel  → abre la ficha con ese color */
  var slug = function (t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  function linkFor(p, color) { return location.origin + location.pathname + '#producto=' + p.id + '&color=' + slug(color); }
  function setLink() { if (cur && history.replaceState) history.replaceState(null, '', '#producto=' + cur.id + '&color=' + slug(sel.color)); }
  function clearLink() { if (/^#producto=/.test(location.hash) && history.replaceState) history.replaceState(null, '', location.pathname + location.search); }
  function openFromLink() {
    var m = /^#producto=([a-z0-9-]+)(?:&color=([a-z0-9-]+))?/.exec(location.hash); if (!m) return false;
    var p = byId[m[1]]; if (!p) { while (openStack.length) closeDialog(); clearLink(); return false; }
    var c = m[2] && p.colors.filter(function (x) { return slug(x.color) === m[2]; })[0];
    if (state.cat !== 'todos') setCat('todos');
    var card = $('.pcard[data-id="' + p.id + '"]');
    if (card) { card.scrollIntoView({ block: 'center' }); if (c) swapCard(card, c.color); }
    while (openStack.length) closeDialog();
    openQV(p.id, card ? $('.pcard-title button', card) : null, c ? c.color : null);
    return true;
  }
  window.addEventListener('hashchange', openFromLink);
  $('#qvShare').addEventListener('click', function () {
    var url = linkFor(cur, sel.color), title = cur.name + ' · ' + sel.color + ' | TABU DENIM';
    var copy = function () {
      var done = function () { toast('Enlace copiado: pégalo en WhatsApp'); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
      function fallback() { var t = document.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { window.prompt('Copia este enlace:', url); } t.remove(); }
    };
    if (navigator.share && window.matchMedia('(pointer:coarse)').matches) navigator.share({ title: title, text: title, url: url }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); });
    else copy();
  });
  $('#qvThumbs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showGal($$('#qvThumbs button').indexOf(b)); });
  $('#qvPrev').addEventListener('click', function () { qvStep(-1); });
  $('#qvNext').addEventListener('click', function () { qvStep(1); });
  var tx = null, media = $('.qv-media');
  media.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  media.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) qvStep(dx < 0 ? 1 : -1); tx = null; });

  function radio(container, onPick) {
    container.addEventListener('click', function (e) {
      var c = e.target.closest('.chip'); if (!c) return;
      $$('.chip', container).forEach(function (x) { x.setAttribute('aria-checked', String(x === c)); });
      onPick(c.dataset.val);
    });
    container.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0) return;
      e.preventDefault(); e.stopPropagation();
      var cs = $$('.chip', container), i = cs.indexOf(document.activeElement);
      var n = cs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + cs.length) % cs.length]; n.focus(); n.click();
    });
  }
  function renderSizes() {
    var o = optsOf(cur)[sel.opt], multi = o.groups.length > 1;
    sel.sizes = o.groups.map(function () { return ''; });
    $('#qvPrice').textContent = cur.options ? money(o.price) : priceTxt(cur);
    $('#qvSizes').innerHTML = o.groups.map(function (g, gi) {
      return '<div class="size-group" data-g="' + gi + '">' + (multi ? '<p class="size-sub">Talla de ' + esc(g[0].toLowerCase()) + '</p>' : '') +
        '<div class="chips" role="radiogroup" aria-label="Talla' + (multi ? ' de ' + esc(g[0].toLowerCase()) : '') + '">' +
        g[1].concat([ASK]).map(function (z) { return '<button type="button" class="chip" role="radio" data-val="' + esc(z) + '" aria-checked="false">' + esc(z) + '</button>'; }).join('') +
        '</div></div>';
    }).join('');
    $('#qvSizeErr').hidden = true;
  }
  function sizeStr() {
    var o = optsOf(cur)[sel.opt];
    return o.groups.map(function (g, i) { return (o.groups.length > 1 ? g[0] + ' ' : '') + sel.sizes[i]; }).join(' · ');
  }
  $('#qvSizes').addEventListener('click', function (e) {
    var c = e.target.closest('.chip'); if (!c) return;
    var grp = c.closest('.size-group');
    $$('.chip', grp).forEach(function (x) { x.setAttribute('aria-checked', String(x === c)); });
    sel.sizes[+grp.dataset.g] = c.dataset.val;
    if (sel.sizes.every(Boolean)) $('#qvSizeErr').hidden = true;
  });
  $('#qvSizes').addEventListener('keydown', function (e) {
    if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0 || !e.target.closest('.chip')) return;
    e.preventDefault(); e.stopPropagation();
    var cs = $$('.chip', e.target.closest('.chips')), i = cs.indexOf(document.activeElement);
    var n = cs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + cs.length) % cs.length]; n.focus(); n.click();
  });
  radio($('#qvOpts'), function (v) {
    sel.opt = $$('#qvOpts .chip').map(function (x) { return x.dataset.val; }).indexOf(v);
    renderSizes();
  });
  radio($('#qvColors'), function (v) { setColor(v); });
  $('#qvMinus').addEventListener('click', function () { sel.qty = Math.max(1, sel.qty - 1); $('#qvQty').textContent = sel.qty; });
  $('#qvPlus').addEventListener('click', function () { sel.qty = Math.min(20, sel.qty + 1); $('#qvQty').textContent = sel.qty; });
  function needSize() {
    if (sel.sizes.every(Boolean)) return false;
    var s = $('#qvSizes'); $('#qvSizeErr').hidden = false;
    $('#qvSizeErr').textContent = sel.sizes.length > 1 ? 'Elige ambas tallas' : 'Elige una talla';
    s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
    s.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    return true;
  }
  $('#qvAdd').addEventListener('click', function () {
    if (needSize()) return;
    addToBag(cur.id, sizeStr(), sel.color, sel.qty, sel.opt);
    closeDialog();
    toast(cur.name + ' · ' + sel.color + ' · talla ' + sizeStr(), true);
  });
  $('#qvWa').addEventListener('click', function () {
    if (needSize()) return;
    addToBag(cur.id, sizeStr(), sel.color, sel.qty, sel.opt);
    closeDialog();
    openBag($('#bagBtn'));
  });

  /* ---------- Bolsa ---------- */
  var bag = store.get('tabu-bag-v2', []).filter(function (it) { return byId[it.id]; });
  var bagEl = $('#bag'), bagOverlay = $('#bagOverlay');
  function save() { store.set('tabu-bag-v2', bag); }
  function addToBag(id, size, color, qty, opt) {
    opt = opt || 0;
    var ex = bag.filter(function (it) { return it.id === id && it.size === size && it.color === color && (it.opt || 0) === opt; })[0];
    if (ex) ex.qty = Math.min(20, ex.qty + qty); else bag.push({ id: id, size: size, color: color, qty: qty, opt: opt });
    save(); renderBag(true);
  }
  function renderBag(bump) {
    var count = bag.reduce(function (s, it) { return s + it.qty; }, 0), subtotal = 0, pending = 0;
    $('#bagList').innerHTML = bag.map(function (it, i) {
      var p = byId[it.id], u = unitOf(it);
      if (u) subtotal += u * it.qty; else pending += it.qty;
      return '<li class="bag-item"><img class="' + (p.contain ? 'contain' : '') + '" src="' + img(firstImg(p, it.color), true) + '" alt="" width="84" height="112" loading="lazy">' +
        '<div><h3>' + esc(nameOf(it)) + '</h3><p class="bag-meta">' + esc(it.color) + ' · Talla ' + esc(it.size) + '</p>' +
        '<div class="bag-row"><div class="qty"><button type="button" data-dec="' + i + '" aria-label="Restar uno"><svg><use href="#i-minus"/></svg></button><output>' + it.qty + '</output><button type="button" data-inc="' + i + '" aria-label="Sumar uno"><svg><use href="#i-plus"/></svg></button></div>' +
        '<span class="bag-price">' + (u ? money(u * it.qty) : 'Por consultar') + '</span>' +
        '<button class="bag-remove" type="button" data-rm="' + i + '" aria-label="Quitar ' + esc(p.name) + '"><svg><use href="#i-trash"/></svg></button></div></div></li>';
    }).join('');
    var empty = !bag.length;
    $('#bagEmpty').hidden = !empty; $('#orderForm').hidden = empty; $('#bagFoot').hidden = empty;
    updatePaymentSummary();
    $('#bagNote').textContent = (pending ? pending + (pending === 1 ? ' prenda con precio por confirmar. ' : ' prendas con precio por confirmar. ') : '') + 'El envío se cotiza según tu ciudad.';
    $('#bagHeadCount').textContent = count ? '(' + count + ')' : '';
    ['#bagCount', '#mbCount'].forEach(function (s) { $(s).textContent = count; });
    $('#bagBtn').setAttribute('aria-label', 'Abrir bolsa de pedido, ' + count + (count === 1 ? ' prenda' : ' prendas'));
    if (bump && !reduce) { var c = $('#bagCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }
  $('#bagList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var i;
    if (b.dataset.inc) { i = +b.dataset.inc; bag[i].qty = Math.min(20, bag[i].qty + 1); }
    else if (b.dataset.dec) { i = +b.dataset.dec; if (bag[i].qty > 1) bag[i].qty--; else bag.splice(i, 1); }
    else if (b.dataset.rm) bag.splice(+b.dataset.rm, 1);
    save(); renderBag();
  });
  function openBag(from) { toastEl.classList.remove('show'); renderBag(); openDialog(bagEl, bagOverlay, from); }
  $('#bagBtn').addEventListener('click', function () { openBag(this); });
  $('#mbBag').addEventListener('click', function () { openBag(this); });
  $('#clearBag').addEventListener('click', function () { if (window.confirm('¿Vaciar la bolsa?')) { bag = []; save(); renderBag(); } });
  $$('#bagEmpty [data-close]').forEach(function (a) { a.addEventListener('click', function () { setCat('todos'); }); });

  var form = $('#orderForm'), KEEP = ['nombre', 'apellidos', 'whatsapp', 'ciudad', 'direccion'], saved = store.get('tabu-form2', {});
  KEEP.forEach(function (k) { if (saved[k]) form.elements[k].value = saved[k]; });
  form.addEventListener('input', function () { var o = {}; KEEP.forEach(function (k) { o[k] = form.elements[k].value; }); store.set('tabu-form2', o); });

  /* ---------- Opciones de pago (contraentrega / anticipado 5%) ---------- */
  var selectedPayment = null;
  function bagCents() { return bag.reduce(function (s, it) { var u = unitOf(it); return s + (u ? Math.round(u * 100) * it.qty : 0); }, 0); }
  function getPaymentTotals() {
    var base = bagCents();
    var discount = selectedPayment === 'prepaid' ? Math.round(base * 5 / 100) : 0;
    return { base: base, discount: discount, due: base - discount };
  }
  function updatePaymentSummary() {
    var panel = $('#paymentDetail'), t = getPaymentTotals();
    var pend = bag.some(function (it) { return !unitOf(it); }) ? ' Las prendas con precio por consulta se suman al confirmar.' : '';
    $('#sumLabel').textContent = selectedPayment === 'prepaid' ? 'Total con 5% de descuento' : 'Subtotal';
    $('#bagSubtotal').textContent = cents(t.due);
    if (!selectedPayment) { panel.hidden = true; return; }
    panel.hidden = false;
    $('#paymentBase').textContent = cents(t.base);
    $('#paymentDiscountRow').hidden = selectedPayment !== 'prepaid';
    $('#paymentDiscount').textContent = '− ' + cents(t.discount);
    $('#paymentDue').textContent = cents(t.due);
    if (selectedPayment === 'cod') {
      $('#paymentMessage').textContent = '¡Perfecto! Seleccionaste pagar al recibir.';
      $('#paymentDueLabel').textContent = 'Prendas a pagar al recibir';
      $('#paymentNote').textContent = 'Solo abonas el costo del envío por adelantado; tus prendas (' + cents(t.due) + ') las pagas cuando lleguen. Te confirmamos el valor del envío y cómo abonarlo por WhatsApp.' + pend;
    } else {
      $('#paymentMessage').textContent = '¡Excelente! Tus prendas tienen 5% de descuento por pago anticipado.';
      $('#paymentDueLabel').textContent = 'Prendas con descuento';
      $('#paymentNote').textContent = 'Pagas ' + cents(t.due) + ' por tus prendas. El envío es adicional y te lo confirmamos por WhatsApp junto con las instrucciones de pago.' + pend;
    }
  }
  $$('input[name="paymentMethod"]').forEach(function (r) {
    r.addEventListener('change', function () { if (!r.checked) return; selectedPayment = r.value; $('#payErr').hidden = true; updatePaymentSummary(); });
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); sendOrder(); });
  $('#sendOrder').addEventListener('click', sendOrder);
  function validate(input) {
    var ok = input.value.trim().length > 1, lab = input.closest('label');
    lab.classList.toggle('invalid', !ok); $('.err', lab).hidden = ok; input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  var RULES = {
    fNombre: function (v) { return v.length > 1; }, fApellido: function (v) { return v.length > 1; },
    fWhatsapp: function (v) { return /^0?9\d{8}$/.test(v.replace(/[\s-]/g, '').replace(/^\+?593/, '0')); },
    fCedula: function (v) { return /^(\d{10}|\d{13})$/.test(v.replace(/\s/g, '')); },
    fCiudad: function (v) { return v.length > 1; }, fDireccion: function (v) { return v.length > 4; }
  };
  function check(input) {
    var ok = RULES[input.id](input.value.trim()), lab = input.closest('label');
    lab.classList.toggle('invalid', !ok); $('.err', lab).hidden = ok; input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  Object.keys(RULES).forEach(function (id) { $('#' + id).addEventListener('blur', function () { if (this.value) check(this); }); });
  function sendOrder() {
    if (!selectedPayment) {
      $('#payErr').hidden = false;
      $('.payment-section').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      $('input[name="paymentMethod"]').focus({ preventScroll: true });
      return;
    }
    var bad = Object.keys(RULES).filter(function (id) { return !check($('#' + id)); });
    if (bad.length) { $('#' + bad[0]).focus(); return; }
    var f = form.elements, t = getPaymentTotals();
    var lines = bag.map(function (it, i) {
      var u = unitOf(it);
      return (i + 1) + '. *' + nameOf(it) + '*\n   Color: ' + it.color + ' · Talla: ' + it.size + ' · Cant.: ' + it.qty + ' · ' + (u ? money(u * it.qty) : 'precio por confirmar');
    });
    var pend = bag.some(function (it) { return !unitOf(it); }) ? '\n(+ prendas con precio por confirmar)' : '';
    var payInfo = selectedPayment === 'cod'
      ? '📦 *Forma de pago: CONTRAENTREGA*\n💵 *Prendas al recibir:* ' + cents(t.due) + pend + '\n🚚 *Envío:* se abona por adelantado (valor pendiente de confirmar).\n⚠️ Confirmen el costo del envío y cómo abonarlo antes de procesar el pedido.'
      : '💳 *Forma de pago: ANTICIPADO*\n💵 *Precio de las prendas:* ' + cents(t.base) + '\n🎁 *Descuento 5%:* -' + cents(t.discount) + '\n✅ *Prendas con descuento:* ' + cents(t.due) + pend + '\n🚚 *Envío:* adicional, pendiente de cotizar.\n⚠️ Envíen instrucciones de pago y confirmen el total final.';
    wa('🛒 *SOLICITUD DE PEDIDO · TABU DENIM*\n\n' + lines.join('\n') + '\n\n' + payInfo +
      '\n\n👤 *Cliente:*\n• Nombre: ' + f.nombre.value.trim() + '\n• Apellidos: ' + f.apellidos.value.trim() + '\n• WhatsApp: ' + f.whatsapp.value.trim() + '\n• Cédula: ' + f.cedula.value.trim() +
      '\n\n📦 *Datos para el envío:*\n• Ciudad: ' + f.ciudad.value.trim() + '\n• Dirección: ' + f.direccion.value.trim() +
      (f.notes.value.trim() ? '\n• Notas: ' + f.notes.value.trim() : '') +
      '\n\nQuiero confirmar mi pedido y el costo de envío.');
  }

  /* ---------- Toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(text, withLink) {
    toastEl.innerHTML = '<svg><use href="#i-check"/></svg><span>' + esc(text) + '</span>' + (withLink ? '<button type="button">Ver bolsa</button>' : '');
    toastEl.classList.add('show');
    var b = $('button', toastEl); if (b) b.addEventListener('click', function () { openBag($('#bagBtn')); });
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 3800);
  }
  renderBag();

  /* ---------- Reveal ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add('in'); });

  /* ---------- Navidad: luces en la cabecera + nieve suave en toda la página ---------- */
  (function () {
    if (!root.classList.contains('xmas')) return;
    // Luces: cable en arcos (SVG) con una bombilla en cada punto bajo
    var lights = $('#xmasLights');
    function buildLights() {
      if (!lights) return;
      var w = lights.offsetWidth || window.innerWidth, gap = w < 760 ? 36 : 44, n = Math.ceil(w / gap) + 1, d = 'M0 2', html = '';
      for (var k = 0; k < n; k++) { var x0 = k * gap; d += ' Q' + (x0 + gap / 2) + ' 14 ' + (x0 + gap) + ' 2'; html += '<span class="bulb" style="left:' + (x0 + gap / 2) + 'px;--dl:' + ((k * 0.37) % 2.8).toFixed(2) + 's"></span>'; }
      lights.innerHTML = '<svg aria-hidden="true" preserveAspectRatio="none"><path d="' + d + '"/></svg>' + html;
    }
    buildLights();
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(buildLights, 150); });

    // Nieve natural: 3 capas de profundidad, viento con ráfagas suaves, movimiento por tiempo real (fluido a 60/120 Hz)
    var cv = $('#snow'), btn = $('#snowToggle'); if (!cv) return;
    var ctx = cv.getContext('2d'), flakes = [], W = 0, H = 0, raf = 0, last = 0, T = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var on = true; try { on = localStorage.getItem('tabu-snow') !== 'off'; } catch (e) {}
    if (reduce) on = false;
    function sprite(dark) {
      var c = document.createElement('canvas'), z = 64; c.width = c.height = z; var g = c.getContext('2d');
      var r = g.createRadialGradient(z / 2, z / 2, 0, z / 2, z / 2, z / 2);
      if (dark) { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.9)'); r.addColorStop(.7, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
      else { r.addColorStop(0, 'rgba(148,163,184,.95)'); r.addColorStop(.4, 'rgba(148,163,184,.8)'); r.addColorStop(.75, 'rgba(148,163,184,.3)'); r.addColorStop(1, 'rgba(148,163,184,0)'); }
      g.fillStyle = r; g.beginPath(); g.arc(z / 2, z / 2, z / 2, 0, 6.283); g.fill(); return c;
    }
    var spLight = sprite(false), spDark = sprite(true);
    // capas: lejos (pequeña, lenta, tenue) → cerca (grande, rápida)
    var LAYERS = [
      { share: .5, r: [0.8, 1.6], v: [18, 30], a: [.35, .55], sway: [6, 14] },
      { share: .35, r: [1.6, 2.8], v: [30, 48], a: [.55, .8], sway: [10, 22] },
      { share: .15, r: [2.8, 4.6], v: [48, 72], a: [.7, .95], sway: [14, 30] }
    ];
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    function flake(L, y) {
      var l = LAYERS[L];
      return { L: L, x: Math.random() * W, y: y, r: rnd(l.r[0], l.r[1]), vy: rnd(l.v[0], l.v[1]), a: rnd(l.a[0], l.a[1]),
        amp: rnd(l.sway[0], l.sway[1]), f: rnd(.25, .7), ph: Math.random() * 6.283, vx: 0, depth: (L + 1) / 3 };
    }
    function make() {
      var n = W < 760 ? 60 : 130; flakes = [];
      LAYERS.forEach(function (l, L) { for (var k = 0; k < Math.round(n * l.share); k++) flakes.push(flake(L, Math.random() * H)); });
    }
    // viento: suma de senos lentos = ráfagas suaves e irregulares (px/s)
    function wind(t) { return 14 * Math.sin(t * .11) + 9 * Math.sin(t * .27 + 1.3) + 5 * Math.sin(t * .63 + 2.1); }
    function size(keep) {
      var nw = window.innerWidth, nh = window.innerHeight;
      if (keep && W) { var sx = nw / W; flakes.forEach(function (f) { f.x *= sx; }); }  // no reiniciar al mostrar/ocultar la barra del navegador
      W = nw; H = nh; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function tick(now) {
      if (!last) last = now;
      var dt = Math.min((now - last) / 1000, .05); last = now; T += dt;
      ctx.clearRect(0, 0, W, H);
      var sp = root.getAttribute('data-theme') === 'dark' ? spDark : spLight, w = wind(T);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.vx += (w * f.depth - f.vx) * Math.min(1, dt * 1.5);                       // inercia: siguen al viento con retraso
        f.ph += f.f * dt * 6.283;
        f.x += (f.vx + Math.cos(f.ph) * f.amp * f.f * 6.283 * .35) * dt;            // vaivén propio de cada copo
        f.y += f.vy * dt * (1 + .08 * Math.sin(f.ph * .5));                          // leve variación de velocidad
        if (f.y > H + 10) { flakes[i] = flake(f.L, -10 - Math.random() * 40); continue; }
        if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
        var d = f.r * 2.8; ctx.globalAlpha = f.a; ctx.drawImage(sp, f.x - d / 2, f.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1; raf = requestAnimationFrame(tick);
    }
    function start() { if (raf) return; cv.style.display = ''; size(false); make(); last = 0; raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
    function setOn(v, save) {
      on = v; if (on) start(); else stop();
      if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', 'Nieve: ' + (on ? 'activada' : 'desactivada')); }
      if (save) { try { localStorage.setItem('tabu-snow', on ? 'on' : 'off'); } catch (e) {} }
    }
    if (btn) btn.addEventListener('click', function () { setOn(!on, true); });
    setOn(on, false);
    var rzT; window.addEventListener('resize', function () { if (!on) return; clearTimeout(rzT); rzT = setTimeout(function () { size(true); }, 100); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } });
  })();

  $('#year').textContent = new Date().getFullYear();
  openFromLink();
})();
