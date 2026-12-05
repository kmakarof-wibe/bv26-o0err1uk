(function () {
  'use strict';

  // Named views of the map: [[south, west], [north, east]]. "city" views fit to the day's points without stations and airports.
  var AREAS = {
    route:       { label: 'Весь маршрут', b: [[48.03, 16.20], [48.32, 17.30]] },
    bratislava:  { label: 'Братислава',   b: [[48.1385, 17.0960], [48.1605, 17.1320]], city: true },
    wien:        { label: 'Вена, центр',  b: [[48.1955, 16.3495], [48.2190, 16.4000]], city: true },
    wien_wide:   { label: 'Вена целиком', b: [[48.1700, 16.2900], [48.2440, 16.4300]] },
    schoenbrunn: { label: 'Шёнбрунн',     b: [[48.1765, 16.2975], [48.1925, 16.3235]], city: true }
  };
  var P = window.TRIP.P, DAYS = window.TRIP.DAYS, ZONES = window.ZONES || [];
  var DOW = { 22: 'вт', 23: 'ср', 24: 'чт', 25: 'пт', 26: 'сб' };
  var DATES = [22, 23, 24, 25, 26];
  var ZK = {
    old:    { c: '#c2571a', label: 'старый город', short: 'старый город' },
    grand:  { c: '#b8860b', label: 'дворцы и парадные площади', short: 'дворцы' },
    shop:   { c: '#d1477a', label: 'торговые улицы', short: 'торговые улицы' },
    boho:   { c: '#8b5fd6', label: 'атмосферные кварталы', short: 'атмосферные кварталы' },
    taste:  { c: '#a3703a', label: 'рынок и еда', short: 'рынок и еда' },
    modern: { c: '#2f7fd1', label: 'небоскрёбы и новая архитектура', short: 'небоскрёбы' },
    green:  { c: '#2f9e62', label: 'парки и зелень', short: 'парки' },
    fun:    { c: '#e07a1f', label: 'развлечения', short: 'развлечения' }
  };
  var LAYERS = [
    { id: 'prog', label: 'Программа' },
    { id: 'zones', label: 'Районы' },
    { id: 'sight', label: 'Музеи' },
    { id: 'market', label: 'Ярмарки' },
    { id: 'food', label: 'Еда' }
  ];
  var S = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    cafe: '<svg viewBox="0 0 16 16" aria-hidden="true"><path ' + S + ' d="M3 6.5h8V10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM11 7.5h1.1a1.5 1.5 0 0 1 0 3H11M5.5 2.5v1.8M8.5 2.5v1.8"/></svg>',
    rest: '<svg viewBox="0 0 16 16" aria-hidden="true"><path ' + S + ' d="M4 2v4.2a1.6 1.6 0 0 0 3.2 0V2M5.6 7.8V14M11.4 14V2c-1.5.9-2.2 2.6-2.2 4.6 0 1.1.8 1.8 2.2 1.8"/></svg>',
    bar: '<svg viewBox="0 0 16 16" aria-hidden="true"><path ' + S + ' d="M3.5 2.5h9L8 8zM8 8v5.2M5.5 13.5h5"/></svg>',
    market: '<svg viewBox="0 0 16 16" aria-hidden="true"><path ' + S + ' d="M8 1.8 5 6h1.6L3.6 10.6h8.8L9.4 6H11zM8 10.6V14"/></svg>',
    sight: '<svg viewBox="0 0 16 16" aria-hidden="true"><path ' + S + ' d="M2.5 6 8 2.5 13.5 6M3.8 6.6v5.2M6.6 6.6v5.2M9.4 6.6v5.2M12.2 6.6v5.2M2.5 13.4h11"/></svg>',
    gm: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7.5 8.5"/></svg>'
  };

  var $ = function (id) { return document.getElementById(id); };
  var mainEl = $('main'), vp = $('map'), chipsEl = $('chips'), layersEl = $('layers');
  var sheet = $('sheet'), tabsEl = $('tabs'), card = $('card'), toastEl = $('toast'), locBtn = $('loc');
  var area = null, cardKey = null, solo = false;   // solo: only the zones are drawn
  var grip = $('grip'), gripTitle = $('griptitle'), legend = $('legend');
  var day = null, selKey = null, selI = -1;
  var on = { prog: true, sight: true, market: true, food: true, zones: true };
  try {
    var saved = JSON.parse(localStorage.getItem('trip-layers') || 'null');
    if (saved) LAYERS.forEach(function (l) { if (typeof saved[l.id] === 'boolean') on[l.id] = saved[l.id]; });
  } catch (e) {}

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function placeUrl(key) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(P[key].g); }
  function dirUrl(r) {
    var q = r.stops.map(function (k) { return P[k].g; });
    var u = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(q[0]) +
      '&destination=' + encodeURIComponent(q[q.length - 1]) + '&travelmode=' + r.mode;
    if (q.length > 2) u += '&waypoints=' + encodeURIComponent(q.slice(1, -1).join('|'));
    return u;
  }
  function routeUrl(key) {
    var p = P[key], far = me.ll && map.distance(me.ll, [p.lat, p.lon]) > 2500;
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.g) + '&travelmode=' + (far ? 'transit' : 'walking');
  }
  function gmLink(href, label) {
    return '<a class="gm" href="' + esc(href) + '" target="_blank" rel="noopener">' + ICONS.gm + esc(label) + '</a>';
  }

  /* ---------- opening hours ---------- */
  // hrs[d]: 'HH:MM–HH:MM' = open, null = closed that day, missing = not confirmed.
  function hoursState(p, d) {
    if (!p.hrs || !(String(d) in p.hrs)) return 'unknown';
    return p.hrs[d] === null ? 'closed' : 'open';
  }
  function hoursToday(p, d) {
    var st = hoursState(p, d);
    if (st === 'open') return '<span class="tag ok">сегодня ' + esc(p.hrs[d]) + '</span>';
    if (st === 'closed') return '<span class="tag off">сегодня закрыто</span>';
    return '<span class="tag warn">часы на ' + d + '-е уточнить</span>';
  }
  function hoursAll(p) {
    if (!p.hrs) return '';
    var ds = p.city === 'ba' ? [22, 23] : [23, 24, 25, 26];
    return '<div class="hrs">' + ds.map(function (d) {
      var st = hoursState(p, d);
      var v = st === 'open' ? p.hrs[d] : st === 'closed' ? 'закрыто' : 'уточнить';
      return '<span class="' + st + '"><b>' + d + ' ' + DOW[d] + '</b> ' + esc(v) + '</span>';
    }).join('') + '</div>';
  }
  function dayFor(p) {
    return day && day.dnum && (!p.city || (day.cities || ['wien']).indexOf(p.city) >= 0) ? day.dnum : 0;
  }
  function iconFor(p) { return ICONS[p.cat === 'market' ? 'market' : p.cat === 'sight' ? 'sight' : (p.ico || 'rest')]; }

  /* ---------- ratings ---------- */
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function r1(r) { return r.toFixed(1).replace('.', ','); }
  function reviews(n) {
    var a = n % 10, b = n % 100;
    return num(n) + ' ' + (a === 1 && b !== 11 ? 'отзыв' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'отзыва' : 'отзывов');
  }
  function rateHtml(p) {
    if (!p.r) return '';
    return '<p class="rate"><b>★ ' + r1(p.r) + '</b><span>' + reviews(p.rc) + (p.rnote ? ' · ' + esc(p.rnote) : '') + '</span></p>';
  }
  function whyHtml(p) { return p.why ? '<p class="why"><b>Почему:</b> ' + esc(p.why) + '</p>' : ''; }
  // What locals and travellers say outside Google (Reddit, city guides).
  function sayHtml(p) { return p.say ? '<p class="say"><b>Что говорят:</b> ' + esc(p.say) + '</p>' : ''; }
  function byRating(a, b) { return (P[b].r || 0) - (P[a].r || 0) || (P[b].rc || 0) - (P[a].rc || 0); }
  function hoursBlock(p) {
    if (p.hrs) return dayFor(p) ? hoursToday(p, day.dnum) : null;
    return p.cat && !p.free ? '<span class="tag warn">часы в праздники уточнить</span>' : '';
  }

  /* ---------- list ---------- */
  function numberItems(d) {
    var seen = {}, n = 0;
    d.items.forEach(function (it) {
      if (!it.p) return;
      if (!seen[it.p]) seen[it.p] = ++n;
      it.n = seen[it.p];
    });
  }
  function tagsHtml(tags) {
    return tags && tags.length ? '<div class="tags">' + tags.map(function (t) { return '<span class="tag ' + t[0] + '">' + esc(t[1]) + '</span>'; }).join('') + '</div>' : '';
  }
  function placeRow(key) {
    var p = P[key], h = '<li class="item place ' + p.cat + '" data-k="' + key + '" tabindex="0">';
    h += '<div class="time"><span class="kind-ico ' + p.cat + '">' + iconFor(p) + '</span></div><div class="body">';
    h += '<div class="title"><span>' + esc(p.name) + '</span></div>';
    h += '<p class="meta">' + esc([p.kind, p.area].filter(Boolean).join(' · ')) + '</p>';
    h += rateHtml(p) + whyHtml(p) + sayHtml(p);
    if (p.note) h += '<p class="text">' + esc(p.note) + '</p>';
    h += infoHtml(p);
    h += gmLink(placeUrl(key), 'Открыть в Google Maps');
    return h + '</div></li>';
  }
  // Hours for the current day (or all days on the overview tabs) plus the place's own tags.
  function infoHtml(p) {
    var hb = hoursBlock(p), tags = (p.tags || []).map(function (t) { return '<span class="tag ' + t[0] + '">' + esc(t[1]) + '</span>'; }).join('');
    if (hb === null) return hoursAll(p) + (tags ? '<div class="tags">' + tags + '</div>' : '');
    return hb || tags ? '<div class="tags">' + hb + tags + '</div>' : '';
  }
  function section(title, keys) {
    if (!keys.length) return '';
    return '<h3>' + esc(title) + '</h3><ul class="items">' + keys.map(placeRow).join('') + '</ul>';
  }
  function zoneList() {
    var h = '';
    ZONES.forEach(function (z, i) {
      var k = ZK[z.k];
      h += '<li class="item zone" data-z="' + i + '" tabindex="0"><div class="time"><span class="zsw" style="background:' + k.c + '"></span></div><div class="body">' +
        '<div class="title"><span>' + esc(z.name) + '</span></div><p class="meta">' + esc(k.label + ' · ' + (z.id.indexOf('ba_') === 0 ? 'Братислава' : 'Вена')) + '</p><p class="text">' + esc(z.desc) + '</p></div></li>';
    });
    return '<h3>Районы по смыслу</h3><ul class="items">' + h + '</ul>';
  }
  function keysWhere(fn) { return Object.keys(P).filter(function (k) { return P[k].cat && fn(P[k], k); }); }

  function renderSheet() {
    var h = '<div class="day-head"><h2>' + esc(day.title) + '</h2>';
    if (day.note) h += '<p class="note">' + esc(day.note) + '</p>';
    if (day.routes && day.routes.length) {
      h += '<div class="routes"><span class="routes-label">Маршруты в Google Maps</span>';
      day.routes.forEach(function (r) { h += gmLink(dirUrl(r), r.label); });
      h += '</div>';
    }
    h += '</div><ul class="items">';
    var shown = {};
    (day.items || []).forEach(function (it, i) {
      if (it.h) { h += '</ul><h3>' + esc(it.h) + '</h3><ul class="items">'; return; }
      h += '<li class="item" data-i="' + i + '"' + (it.p ? ' data-k="' + it.p + '" tabindex="0"' : '') + '>';
      h += '<div class="time">' + esc(it.t || '') + '</div><div class="body">';
      h += '<div class="title">' + (it.p ? '<span class="badge">' + it.n + '</span>' : '') + '<span>' + esc(it.title) + '</span></div>';
      var pl = it.p && P[it.p].cat && !shown[it.p] ? P[it.p] : null;
      if (pl) { shown[it.p] = true; h += rateHtml(pl); }
      if (it.text) h += '<p class="text">' + esc(it.text) + '</p>';
      if (pl) h += whyHtml(pl);
      if (it.list) h += '<ol class="text">' + it.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
      h += tagsHtml(it.tags);
      if (it.p) h += gmLink(placeUrl(it.p), 'Открыть в Google Maps');
      h += '</div></li>';
    });
    h += '</ul>';
    if (day.dnum) {
      var d = day.dnum, cities = day.cities || ['wien'];
      h += section('Ярмарки сегодня', keysWhere(function (p) { return p.cat === 'market' && cities.indexOf(p.city) >= 0; }).sort(function (a, b) {
        var o = { open: 0, unknown: 1, closed: 2 };
        return o[hoursState(P[a], d)] - o[hoursState(P[b], d)] || byRating(a, b);
      }));
      h += section('Где поесть рядом', keysWhere(function (p) { return p.cat === 'food' && p.days && p.days.indexOf(d) >= 0; }).sort(byRating));
    }
    if (day.id === 'places') {
      (window.TRIP.SECTIONS || []).forEach(function (s) {
        h += section(s.title, keysWhere(function (p) { return p.sec === s.id || p.sec2 === s.id; }).sort(byRating));
      });
      h += zoneList();
    }
    h += '<p class="foot">Время местное. Часы работы сверены по открытым источникам в начале декабря 2026 года. Пометка «уточнить» стоит там, где подтверждения на эти даты нет. Оценки и число отзывов: Google Maps, 4 декабря 2026 года. Карта и контуры парков и кварталов: © OpenStreetMap; граница центра Вены: Stadt Wien, data.wien.gv.at. Смысловые районы размечены приблизительно. Ваше местоположение показывается только на этом устройстве и никуда не передаётся.</p>';
    sheet.innerHTML = h;
    sheet.scrollTop = 0;
  }

  /* ---------- map ---------- */
  var map = L.map('lmap', { zoomControl: false, attributionControl: false, zoomSnap: 0.25, minZoom: 5, maxZoom: 19 });
  map.setView([48.18, 16.75], 10);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
  map.createPane('zones').style.zIndex = 350;
  map.createPane('zlabels').style.zIndex = 450;
  var zoneLayer = L.layerGroup(), zlabelLayer = L.layerGroup(), pinLayer = L.layerGroup().addTo(map);
  var trail = L.polyline([], { color: '#a4263b', weight: 2.5, dashArray: '2 7', opacity: 0.85, lineCap: 'round', interactive: false }).addTo(map);
  var marks = {};
  var me = { ll: null, acc: 0, dot: null, ring: null, watch: null, byTap: false, first: true };
  var touched = false;
  vp.addEventListener('pointerdown', function () { touched = true; }, true);

  function divIcon(html) { return L.divIcon({ className: 'mk', iconSize: [0, 0], html: html }); }
  ZONES.forEach(function (z, i) {
    var c = ZK[z.k].c;
    z.poly = L.polygon(z.rings, { pane: 'zones', color: c, weight: 2, opacity: 0.9, fillColor: c, fillOpacity: 0.28 })
      .on('click', function (e) { L.DomEvent.stop(e); showZone(i); }).addTo(zoneLayer);
    z.label = L.marker(z.c, { pane: 'zlabels', keyboard: false, icon: divIcon('<div class="zl" style="--c:' + c + '">' + esc(z.name) + '</div>') })
      .on('click', function (e) { L.DomEvent.stop(e); showZone(i); }).addTo(zlabelLayer);
  });
  legend.innerHTML = Object.keys(ZK).map(function (k) { return '<span><i style="background:' + ZK[k].c + '"></i>' + esc(ZK[k].short) + '</span>'; }).join('');
  function hiZone(sel) {
    ZONES.forEach(function (z, j) { z.poly.setStyle(j === sel ? { weight: 4, fillOpacity: 0.5 } : { weight: 2, fillOpacity: solo ? 0.36 : 0.28 }); });
  }
  function syncSolo() {
    vp.classList.toggle('solo', solo);
    legend.hidden = !solo || !card.hidden;
  }
  function toggle(l, v) { if (v && !map.hasLayer(l)) map.addLayer(l); else if (!v && map.hasLayer(l)) map.removeLayer(l); }
  // Zoom decides how much detail the markers carry and which zone names fit.
  function onZoom() {
    var z = map.getZoom(), showZ = (on.zones || solo) && z >= 11.5;
    vp.classList.toggle('far', z < 14.75);
    vp.classList.toggle('near', z >= 14.75);
    vp.classList.toggle('tiny', z < 12.5);
    toggle(zoneLayer, showZ); toggle(zlabelLayer, showZ);
    if (showZ) ZONES.forEach(function (zn) {
      var el = zn.label.getElement();
      if (el) el.style.display = zn.a * Math.pow(4, z - 16) >= (solo ? 2200 : 5000) ? '' : 'none';
    });
  }
  map.on('zoomend', onZoom);
  map.on('click', function () { hideCard(); });

  function inArea(lat, lon, key) {
    var b = AREAS[key].b;
    return lat >= b[0][0] && lat <= b[1][0] && lon >= b[0][1] && lon <= b[1][1];
  }
  function progKeys() {
    var keys = [], seen = {};
    (day.items || []).forEach(function (it) { if (it.p && !seen[it.p]) { seen[it.p] = true; keys.push(it.p); } });
    return keys;
  }
  function layerKeys() {
    var inProg = {};
    if (on.prog) progKeys().forEach(function (k) { inProg[k] = true; });
    return Object.keys(P).filter(function (k) { return P[k].cat && on[P[k].cat] && !inProg[k]; });
  }
  function fit(animate) {
    var here = function (k) { return inArea(P[k].lat, P[k].lon, area); };
    var keys = on.prog ? progKeys().filter(here) : [];
    var near = keys.filter(function (k) { return !P[k].hub; });
    if (near.length && AREAS[area].city) keys = near;
    if (keys.length < 2 && area !== 'route') keys = keys.concat(layerKeys().filter(here));
    var pts = keys.map(function (k) { return [P[k].lat, P[k].lon]; });
    if (me.ll && inArea(me.ll[0], me.ll[1], area)) pts.push(me.ll);
    if (pts.length < 2) { map.fitBounds(AREAS[area].b, { animate: !!animate }); return; }
    map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [34, 64], paddingBottomRight: [66, 60], maxZoom: 16.5, animate: !!animate });
  }
  // Puts a point in the upper quarter of the map: the info card takes the lower half.
  function focusOn(ll, zoom) {
    var c = map.unproject(map.project(ll, zoom).add([0, map.getSize().y * 0.27]), zoom);
    map.setView(c, zoom, { animate: map.distance(map.getCenter(), ll) < 6000 });
  }

  function marker(key, html, zoff) {
    var p = P[key];
    return L.marker([p.lat, p.lon], { icon: divIcon(html), zIndexOffset: zoff, alt: p.name + (p.r ? ', оценка ' + r1(p.r) : ''), keyboard: true })
      .on('click', function (e) { L.DomEvent.stop(e); select(key, null, 'map'); });
  }
  function drawPins() {
    var d = day.dnum, line = [], last = null;
    pinLayer.clearLayers(); marks = {};
    if (solo) { trail.setLatLngs([]); return; }
    layerKeys().forEach(function (k) {
      var pl = P[k], off = dayFor(pl) && hoursState(pl, d) === 'closed';
      marks[k] = marker(k, '<div class="lp ' + pl.cat + (off ? ' off' : '') + (pl.r ? ' rated' : '') + '">' + iconFor(pl) + (pl.r ? '<span class="rt">' + r1(pl.r) + '</span>' : '') + '</div>', 0).addTo(pinLayer);
    });
    if (on.prog) (day.items || []).forEach(function (it) {
      if (!it.p) return;
      if (!marks[it.p]) marks[it.p] = marker(it.p, '<div class="pin">' + it.n + '</div>', 1000).addTo(pinLayer);
      if (it.p !== last) line.push([P[it.p].lat, P[it.p].lon]);
      last = it.p;
    });
    trail.setLatLngs(on.prog && day.dnum ? line : []);
  }

  function setArea(key, whole) {
    area = key;
    Array.prototype.forEach.call(chipsEl.children, function (c) { c.setAttribute('aria-pressed', c.dataset.map === key ? 'true' : 'false'); });
    if (whole) map.fitBounds(AREAS[key].b, { animate: false }); else fit(false);
    onZoom();
  }
  function renderChips() {
    chipsEl.innerHTML = day.maps.length < 2 ? '' : day.maps.map(function (k) {
      return '<button class="chip" type="button" data-map="' + k + '" aria-pressed="false">' + esc(AREAS[k].label) + '</button>';
    }).join('');
  }
  function renderLayers() {
    var left = layersEl.scrollLeft;
    layersEl.innerHTML = LAYERS.map(function (l) {
      var z = l.id === 'zones', pressed = z ? on.zones || solo : on[l.id] && !solo;
      return '<button class="chip lay ' + l.id + (z && solo ? ' solo' : '') + '" type="button" data-layer="' + l.id + '" aria-pressed="' + (pressed ? 'true' : 'false') + '"><i></i>' + esc(z && solo ? 'Только районы' : l.label) + '</button>';
    }).join('');
    layersEl.scrollLeft = left;
  }

  /* ---------- my location ---------- */
  var toastTimer = 0;
  function toast(text) {
    toastEl.textContent = text; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 5000);
  }
  function fmtDist(d) {
    if (d < 950) return Math.max(10, Math.round(d / 10) * 10) + ' м';
    return (d < 20000 ? (d / 1000).toFixed(1).replace('.', ',') : num(Math.round(d / 1000))) + ' км';
  }
  function distHtml(p) {
    return me.ll ? '<p class="dist">От вас ' + fmtDist(map.distance(me.ll, [p.lat, p.lon])) + ' по прямой</p>' : '';
  }
  function awayKm() {
    return Math.min(map.distance(me.ll, [P.mercure.lat, P.mercure.lon]), map.distance(me.ll, [P.marrols.lat, P.marrols.lon])) / 1000;
  }
  function goMe() {
    if (awayKm() > 150) { toast('Вы сейчас далеко от маршрута: до Вены ' + fmtDist(map.distance(me.ll, [P.mercure.lat, P.mercure.lon])) + '.'); return; }
    map.setView(me.ll, Math.max(map.getZoom(), 16), { animate: map.distance(map.getCenter(), me.ll) < 6000 });
  }
  function locState(s) { locBtn.classList.toggle('on', s === 'on'); locBtn.classList.toggle('wait', s === 'wait'); }
  function onPos(pos) {
    me.ll = [pos.coords.latitude, pos.coords.longitude];
    me.acc = pos.coords.accuracy || 0;
    if (!me.dot) {
      me.ring = L.circle(me.ll, { radius: me.acc, color: '#1a73e8', weight: 1, opacity: 0.5, fillColor: '#1a73e8', fillOpacity: 0.12, interactive: false }).addTo(map);
      me.dot = L.marker(me.ll, { icon: divIcon('<div class="me"></div>'), zIndexOffset: 5000, keyboard: false, interactive: false, alt: 'Вы здесь' }).addTo(map);
    } else {
      me.ring.setLatLng(me.ll).setRadius(me.acc);
      me.dot.setLatLng(me.ll);
    }
    locState('on');
    try { localStorage.setItem('trip-loc', '1'); } catch (e) {}
    if (me.first) {
      me.first = false;
      if (me.byTap) goMe();
      else if (!touched && !selKey && inArea(me.ll[0], me.ll[1], area)) fit(true);
    }
    var dEl = cardKey && card.querySelector('.dist');
    if (dEl) dEl.outerHTML = distHtml(P[cardKey]);
    else if (cardKey && !card.hidden) showCard(cardKey);
  }
  function onErr(err) {
    if (err.code === 1) {
      toast('Доступ к местоположению запрещён. Разрешите его для этого сайта в настройках браузера.');
      navigator.geolocation.clearWatch(me.watch); me.watch = null; locState('');
      try { localStorage.removeItem('trip-loc'); } catch (e) {}
    } else if (!me.ll) {
      toast('Пока не удалось определить местоположение. Проверьте, что геолокация включена.');
    }
  }
  function locate(byTap) {
    if (!navigator.geolocation) { if (byTap) toast('Этот браузер не сообщает местоположение.'); return; }
    if (me.watch !== null) { if (me.ll && byTap) goMe(); return; }
    me.byTap = byTap; me.first = true;
    locState('wait');
    me.watch = navigator.geolocation.watchPosition(onPos, onErr, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
  }
  locBtn.addEventListener('click', function () { locate(true); });

  /* ---------- selection and the info card ---------- */
  function markSel() {
    Object.keys(marks).forEach(function (k) {
      var el = marks[k].getElement(), s = k === selKey;
      if (!el || !el.firstChild) return;
      el.firstChild.classList.toggle('sel', s);
      marks[k].setZIndexOffset(s ? 3000 : el.firstChild.classList.contains('pin') ? 1000 : 0);
    });
    Array.prototype.forEach.call(sheet.querySelectorAll('.item'), function (li) {
      li.classList.toggle('sel', selI >= 0 ? +li.dataset.i === selI : (!!selKey && li.dataset.k === selKey && !li.hasAttribute('data-i')));
    });
  }
  function showCard(key) {
    var p = P[key], h = '<button class="card-x" type="button" aria-label="Закрыть">×</button>';
    h += '<div class="card-title">' + esc(p.name) + '</div>';
    var meta = [p.kind, p.area].filter(Boolean).join(' · ');
    if (meta) h += '<div class="meta">' + esc(meta) + '</div>';
    h += rateHtml(p) + distHtml(p) + whyHtml(p) + sayHtml(p);
    if (p.note) h += '<p class="text">' + esc(p.note) + '</p>';
    h += infoHtml(p);
    h += '<div class="links">' + gmLink(placeUrl(key), 'Открыть в Google Maps') + gmLink(routeUrl(key), 'Маршрут от меня') + '</div>';
    card.innerHTML = h;
    card.hidden = false;
    card.scrollTop = 0;
    cardKey = key;
    hiZone(-1); syncSolo();
  }
  function showZone(i, move) {
    var z = ZONES[+i];
    if (!z) return;
    selKey = null; selI = -1; cardKey = null;
    if (!on.zones) { on.zones = true; saveLayers(); renderLayers(); }
    if (move) afterSheet(function () { map.fitBounds(L.latLngBounds(z.rings[0]), { paddingTopLeft: [30, 60], paddingBottomRight: [60, 120], maxZoom: 16, animate: false }); onZoom(); });
    onZoom();
    hiZone(+i);
    var k = ZK[z.k];
    card.innerHTML = '<button class="card-x" type="button" aria-label="Закрыть">×</button><div class="card-title"><span class="zsw" style="background:' + k.c + '"></span> ' + esc(z.name) + '</div>' +
      '<div class="meta">' + esc(k.label) + '</div><p class="text">' + esc(z.desc) + '</p>';
    card.hidden = false;
    syncSolo();
    markSel();
  }
  function hideCard() { card.hidden = true; cardKey = null; hiZone(-1); syncSolo(); }

  // from: 'list' moves the map to the place, 'map' scrolls the list to it.
  function select(key, i, from) {
    var p = P[key];
    if (!p) return;
    selKey = key; selI = typeof i === 'number' ? i : -1;
    if (solo || (p.cat && !on[p.cat])) { solo = false; if (p.cat) on[p.cat] = true; saveLayers(); renderLayers(); drawPins(); onZoom(); }
    if (from === 'list') {
      afterSheet(function () { focusOn([p.lat, p.lon], Math.max(map.getZoom(), 16)); });
    } else {
      var li = sheet.querySelector('.item[data-k="' + key + '"]');
      if (li) {
        if (li.hasAttribute('data-i')) selI = +li.dataset.i;
        li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
    showCard(key);
    markSel();
  }
  function saveLayers() { try { localStorage.setItem('trip-layers', JSON.stringify(on)); } catch (e) {} }

  /* ---------- controls ---------- */
  $('zin').addEventListener('click', function () { map.zoomIn(1); });
  $('zout').addEventListener('click', function () { map.zoomOut(1); });
  $('zfit').addEventListener('click', function () { fit(true); });
  $('grow').addEventListener('click', function () { setSheet(sheetState === 'map' ? 'half' : 'map'); });

  /* ---------- bottom sheet: list / half / map ---------- */
  var sheetState = 'half', sheetT = 0, drag = null, wide = window.matchMedia('(min-width: 900px)');
  function setH(px) { mainEl.style.setProperty('--maph', px + 'px'); }
  function halfPx() { return Math.round(mainEl.clientHeight * 0.43); }
  // The grip overlaps the map by its negative top margin, so only the rest of it takes room.
  function mapMax() { return mainEl.clientHeight - grip.offsetHeight - (parseFloat(getComputedStyle(grip).marginTop) || 0); }
  function setSheet(st) {
    sheetState = st;
    mainEl.classList.toggle('s-map', st === 'map');
    mainEl.classList.toggle('s-list', st === 'list');
    setH(st === 'map' ? mapMax() : st === 'list' ? 0 : halfPx());
    clearTimeout(sheetT);
    sheetT = setTimeout(function () { map.invalidateSize({ pan: false }); }, 300);
  }
  // Runs fn once the map is visible again (the list state hides it).
  function afterSheet(fn) {
    if (sheetState !== 'list' || wide.matches) { fn(); return; }
    setSheet('half');
    setTimeout(function () { map.invalidateSize({ pan: false }); fn(); }, 320);
  }
  function dragStart(y) {
    drag = { y: y, h: vp.offsetHeight, st: sheetState, moved: 0, dy: 0, raf: 0 };
    drag.cur = drag.h;
    mainEl.classList.add('dragging');
    mainEl.classList.remove('s-map', 's-list');
    drag.max = mapMax();
    setH(drag.h);
  }
  function dragMove(y) {
    drag.dy = y - drag.y;
    drag.moved = Math.max(drag.moved, Math.abs(drag.dy));
    drag.cur = Math.max(0, Math.min(drag.max, drag.h + drag.dy));
    setH(drag.cur);
    if (!drag.raf) drag.raf = requestAnimationFrame(function () { if (drag) drag.raf = 0; map.invalidateSize({ pan: false }); });
  }
  function dragEnd() {
    var d = drag, order = ['list', 'half', 'map'];
    drag = null;
    mainEl.classList.remove('dragging');
    if (d.moved < 6) { setSheet(d.st === 'half' ? 'map' : 'half'); return; }   // a tap on the grip
    var h = d.cur, pos = [0, halfPx(), d.max], best = 0, from = order.indexOf(d.st);
    pos.forEach(function (p, i) { if (Math.abs(p - h) < Math.abs(pos[best] - h)) best = i; });
    if (best === from && Math.abs(d.dy) > 40) best = Math.max(0, Math.min(2, from + (d.dy > 0 ? 1 : -1)));
    setSheet(order[best]);
  }
  grip.addEventListener('pointerdown', function (e) {
    try { grip.setPointerCapture(e.pointerId); } catch (err) {}
    dragStart(e.clientY);
  });
  grip.addEventListener('pointermove', function (e) { if (drag) dragMove(e.clientY); });
  grip.addEventListener('pointerup', function () { if (drag) dragEnd(); });
  grip.addEventListener('pointercancel', function () { if (drag) dragEnd(); });
  grip.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSheet(sheetState === 'half' ? 'map' : 'half'); }
  });
  // Pulling the list down from its top drags the whole sheet.
  var ts = null;
  sheet.addEventListener('touchstart', function (e) {
    ts = e.touches.length === 1 && !wide.matches ? { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false } : null;
  }, { passive: true });
  sheet.addEventListener('touchmove', function (e) {
    if (!ts) return;
    var t = e.touches[0], dy = t.clientY - ts.y, dx = t.clientX - ts.x;
    if (!ts.on) {
      if (Math.abs(dy) < 10 && Math.abs(dx) < 10) return;
      if (sheet.scrollTop > 0 || dy < 10 || Math.abs(dx) > dy) { ts = null; return; }
      ts.on = true;
      dragStart(t.clientY);
    }
    if (e.cancelable) e.preventDefault();
    dragMove(t.clientY);
  }, { passive: false });
  function touchEnd() { if (ts && ts.on && drag) dragEnd(); ts = null; }
  sheet.addEventListener('touchend', touchEnd);
  sheet.addEventListener('touchcancel', touchEnd);
  window.addEventListener('resize', function () { if (!drag && !wide.matches) setSheet(sheetState); });
  chipsEl.addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (c) { hideCard(); setArea(c.dataset.map, c.dataset.map !== day.map); }
  });
  layersEl.addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    var id = c.dataset.layer;
    if (id === 'zones') {
      if (solo) { solo = false; on.zones = false; }
      else if (on.zones) solo = true;
      else on.zones = true;
    } else if (solo) { solo = false; on[id] = true; }
    else on[id] = !on[id];
    if (solo && cardKey) hideCard();
    saveLayers(); renderLayers(); drawPins(); syncSolo(); hiZone(-1); onZoom(); markSel();
  });
  card.addEventListener('click', function (e) { if (e.target.closest('.card-x')) hideCard(); });
  sheet.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    var zi = e.target.closest('.item[data-z]');
    if (zi) { showZone(zi.dataset.z, true); return; }
    var li = e.target.closest('.item[data-k]');
    if (li) select(li.dataset.k, li.hasAttribute('data-i') ? +li.dataset.i : null, 'list');
  });
  sheet.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var li = e.target;
    if (li.classList && li.classList.contains('item') && li.dataset.k) { e.preventDefault(); select(li.dataset.k, li.hasAttribute('data-i') ? +li.dataset.i : null, 'list'); }
  });

  /* ---------- days ---------- */
  function todayId() {
    try {
      var s = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      var m = /^2026-12-(2[2-6])$/.exec(s);
      return m ? 'd' + m[1] : null;
    } catch (e) { return null; }
  }
  function showDay(id) {
    var d = null;
    DAYS.forEach(function (x) { if (x.id === id) d = x; });
    if (!d) d = DAYS[0];
    if (day === d) return;
    day = d; selKey = null; selI = -1;
    hideCard();
    Array.prototype.forEach.call(tabsEl.children, function (b) { b.setAttribute('aria-pressed', b.dataset.id === d.id ? 'true' : 'false'); });
    gripTitle.textContent = d.title;
    renderSheet();
    renderChips();
    drawPins();
    setArea(d.map);
    markSel();
    var active = tabsEl.querySelector('[aria-pressed="true"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  DAYS.forEach(function (d) { if (d.items) numberItems(d); });
  var today = todayId();
  tabsEl.innerHTML = DAYS.map(function (d) {
    return '<button class="tab' + (d.id === today ? ' today' : '') + '" type="button" data-id="' + d.id + '" aria-pressed="false"><span class="dow">' + esc(d.dow) + '</span><span class="num">' + esc(d.num) + '</span></button>';
  }).join('');
  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.tab');
    if (!b) return;
    showDay(b.dataset.id);
    try { location.hash = b.dataset.id; } catch (err) {}
  });
  window.addEventListener('hashchange', function () {
    var id = location.hash.replace('#', '');
    if (id) showDay(id);
  });

  renderLayers();
  showDay(location.hash.replace('#', '') || today || 'plan');
  // Start showing the location at once if this browser has already been allowed to.
  var wasOn = false;
  try { wasOn = localStorage.getItem('trip-loc') === '1'; } catch (e) {}
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'geolocation' }).then(function (st) {
      if (st.state === 'granted' || (wasOn && st.state !== 'denied')) locate(false);
    }, function () { if (wasOn) locate(false); });
  } else if (wasOn) locate(false);
})();
