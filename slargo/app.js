{
  const $ = id => document.getElementById(id);
  const KINDS = ['all', 'green', 'square', 'sea', 'sport', 'culture', 'games'];
  const TYPES = { sport: ['fitness', 'petanque', 'pingpong', 'ball', 'skate'], culture: ['museums', 'art', 'books', 'stage', 'sites', 'making'], games: ['chess', 'cards', 'board'] };
  // Games are an extra on a place of any kind, so such a place shows under its own kind and under Games.
  const isKind = (p, k) => k === 'all' || (k === 'games' ? !!p.games : p.kind === k);
  const typesIn = (p, k) => (k === 'games' ? p.games : p.types) || [];
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { } } };
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/-/g, ' ').toLowerCase();
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  let lang = store.get('slargo-lang') || (navigator.language || 'fr').slice(0, 2);
  if (!TEXT[lang]) lang = 'en';
  let kind = 'all', type = null, places = [], current = null, view = 'list', listScroll = 0;
  const markers = new Map();
  // In a sentence, {city} becomes the name of the city shown.
  const t = k => { const s = TEXT[lang][k]; return typeof s === 'string' ? s.replace('{city}', () => cityName(city)) : s; };
  const cityName = c => CONFIG.cities[c].name[lang];

  // Address of a place: #<id> in the first city, #<city>/<id> in the others. #<city> alone opens a city.
  // A link always wins. Without one, the last city chosen is shown.
  const CITIES = Object.keys(CONFIG.cities), HOME = CITIES[0];
  function readHash() {
    const [a, b] = location.hash.slice(1).split('/');
    return CITIES.includes(a) ? { city: a, id: b || '' } : { city: HOME, id: a };
  }
  const hashOf = id => city === HOME ? (id ? '#' + id : '') : '#' + city + (id ? '/' + id : '');
  let city = HOME, base = null;

  const map = L.map('map', { zoomControl: false, minZoom: 11, maxZoom: 18, maxBoundsViscosity: 1, fadeAnimation: false });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  let zoom;

  // "Show my position": asked only on a tap. The position is never stored or sent anywhere.
  const mapNote = el('p', { id: 'map-note' });
  mapNote.setAttribute('role', 'status');
  $('map').append(mapNote);
  let locate, locating = false, noteTimer, me = null;
  Object.assign(map.createPane('me').style, { zIndex: 640, pointerEvents: 'none' });
  function note(key) {
    clearTimeout(noteTimer);
    mapNote.textContent = key ? t(key) : '';
    if (key) noteTimer = setTimeout(note, 7000);
  }
  const Locate = L.Control.extend({
    options: { position: 'topright' },
    onAdd() {
      const box = L.DomUtil.create('div', 'leaflet-bar locate'), b = el('button', { type: 'button', title: t('locate'), onclick: findMe });
      b.setAttribute('aria-label', t('locate'));
      b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>';
      b.setAttribute('aria-busy', locating);
      box.append(b);
      L.DomEvent.disableClickPropagation(box);
      return box;
    }
  });
  function setLocating(on) {
    locating = on;
    locate.getContainer().firstChild.setAttribute('aria-busy', on);
  }
  function findMe() {
    if (locating) return;
    note();
    if (!navigator.geolocation) return note('locateNone');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(({ coords: c }) => {
      setLocating(false);
      me?.remove(); me = null;
      const at = L.latLng(c.latitude, c.longitude);
      if (!L.latLngBounds(map.options.maxBounds).contains(at)) return note('locateOutside');
      me = L.layerGroup([
        L.circle(at, { radius: c.accuracy, interactive: false, stroke: false, fillColor: '#111', fillOpacity: .1 }),
        L.marker(at, { pane: 'me', interactive: false, keyboard: false, icon: L.divIcon({ className: 'me', iconSize: [44, 44], html: '<svg viewBox="0 0 44 44" width="44" height="44" fill="none" aria-hidden="true"><g stroke="#fff" stroke-width="6"><circle cx="22" cy="22" r="13"/><path d="M22 1v10M22 33v10M1 22h10M33 22h10"/></g><g stroke="#111" stroke-width="2"><circle cx="22" cy="22" r="13"/><path d="M22 1v10M22 33v10M1 22h10M33 22h10"/></g><circle cx="22" cy="22" r="5" fill="#111" stroke="#fff" stroke-width="2"/></svg>' }) })
      ]).addTo(map);
      map.setView(at, Math.max(map.getZoom(), 15), { animate: !matchMedia('(prefers-reduced-motion: reduce)').matches });
    }, e => { setLocating(false); note(e.code === 1 ? 'locateRefused' : 'locateFail'); }, { enableHighAccuracy: true, timeout: 10000 });
  }

  const words = list => (list || []).map(s => t('typeNames')[s]).join(', ');
  const types = p => words([...(p.types || []), ...(p.games || [])]);
  function shown() {
    const q = plain($('search').value.trim());
    return places.filter(p => isKind(p, kind) && (!type || typesIn(p, kind).includes(type)) && (!q || plain(p.name + ' ' + (p.address || '') + ' ' + (p.commune || '') + ' ' + types(p) + (p.games ? ' ' + t('games') : '')).includes(q)));
  }
  // {1} to {7} become Monday to Sunday, {m1} to {m12} January to December.
  const days = s => s.replace(/\{(m?)(\d+)\}/g, (_, m, n) => t(m ? 'months' : 'days')[n - 1]);
  function hoursText(p) {
    if (!p.hours) return t('noHours');
    return t('hoursOf')[p.hours] || days(p.hours);
  }
  function drawList() {
    const items = shown();
    $('list').replaceChildren(...items.map(p => {
      const b = el('button', { onclick: () => go(p.id) }, el('span', { textContent: p.name }, ...(p.types || p.games ? [el('small', { textContent: types(p) })] : [])), el('span', { textContent: area(p) }));
      return el('li', {}, b);
    }));
    $('empty').hidden = items.length > 0 || !places.length;
    for (const p of places) {
      const m = markers.get(p.id), on = items.includes(p) || p === current;
      if (on && !map.hasLayer(m)) m.addTo(map); else if (!on && map.hasLayer(m)) m.remove();
    }
  }
  // The commune in Brussels, the arrondissement in Marseille.
  const area = p => p.commune || t('arr')(p.arr);
  function drawFilters() {
    // Words without any place in this city are left out.
    const kinds = KINDS.filter(k => !places.length ? k !== 'games' : places.some(p => isKind(p, k)));
    $('filters').replaceChildren(...kinds.map(k => {
      const b = el('button', { textContent: t(k), onclick: () => { kind = k; type = null; drawFilters(); drawList(); $('filters').children[kinds.indexOf(k)].focus(); } });
      b.setAttribute('aria-pressed', k === kind);
      return b;
    }));
    // Second row, only while Sport, Culture or Games is selected. Pressing the chosen word again shows them all.
    const row = $('type-filters'), list = (TYPES[kind] || []).filter(s => places.some(p => isKind(p, kind) && typesIn(p, kind).includes(s)));
    row.hidden = !list.length;
    if (list.length) row.setAttribute('aria-label', t({ sport: 'filterSport', culture: 'filterCulture', games: 'filterGames' }[kind]));
    row.replaceChildren(...list.map(s => {
      const b = el('button', { textContent: t('typeNames')[s], onclick: () => { type = type === s ? null : s; drawFilters(); drawList(); row.children[list.indexOf(s)].focus(); } });
      b.setAttribute('aria-pressed', s === type);
      return b;
    }));
  }
  // What "copy address" copies: something a map app can find. The name of a sports ground alone would not be found, so it gives coordinates.
  function addressOf(p) {
    if (!p.address && p.kind === 'sport') return p.lat + ', ' + p.lon;
    const town = CONFIG.cities[city].town;
    return [...new Set([p.address || p.name, p.commune || 13000 + p.arr + ' ' + town, ...(p.commune ? [town] : [])])].join(', ');
  }
  function drawPlace() {
    const p = current, box = $('place-view');
    if (!p) return;
    const dl = el('dl'), row = (k, v) => dl.append(el('dt', { textContent: t(k) }), el('dd', {}, v));
    row('address', (p.address ? p.address + ', ' : '') + (p.commune || 'Marseille ' + area(p)));
    const copyStatus = el('p', { className: 'small' });
    copyStatus.setAttribute('role', 'status');
    dl.lastChild.append(el('br'), el('button', { className: 'link small', textContent: t('copyAddress'), onclick: () => copy(addressOf(p), copyStatus, t('copied') + ' ' + addressOf(p)) }), copyStatus);
    if (p.types) row(p.kind, words(p.types));
    if (p.games) row('games', words(p.games) + (p.gamesNote ? '. ' + days(t('notes')[p.gamesNote]) : ''));
    if (p.kind !== 'square' && p.kind !== 'sea' && (p.kind !== 'sport' || p.hours)) row('hours', hoursText(p));
    if (p.market) row('market', p.market.length === 7 ? t('days')[0] + '–' + t('days')[6] : p.market.map(d => t('days')[d - 1]).join(', '));
    if (p.has) row('has', p.has.map(h => t('hasNames')[h]).join(', ').replace(/^./, c => c.toUpperCase()));
    const notes = [p.private && t('isPrivate'), p.note && t('notes')[p.note]].filter(Boolean).join(' ');
    if (notes) row('access', notes);
    const status = el('p', { className: 'small' });
    status.setAttribute('role', 'status');
    const url = `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=17/${p.lat}/${p.lon}`;
    const link = (href, label) => el('p', {}, el('a', { href, target: '_blank', rel: 'noopener', textContent: label }));
    box.replaceChildren(
      el('button', { className: 'link back', textContent: t('back'), onclick: back }),
      el('h2', { textContent: p.name, tabIndex: -1 }), dl,
      el('button', { className: 'main', textContent: t('invite'), onclick: () => invite(p, url, status) }), status,
      ...(p.source ? [link(p.source, t('source'))] : []),
      ...(p.gamesSource ? [link(p.gamesSource, t('sourceGames'))] : []));
  }
  async function copy(text, status, ok) {
    try { await navigator.clipboard.writeText(text); status.textContent = ok; }
    catch { status.textContent = t('copyFail') + ' ' + text; }
  }
  async function invite(p, url, status) {
    const text = t('inviteText').replace('{name}', p.name) + '\n' + url;
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    copy(text, status, t('copied'));
  }

  function show(v) {
    if (view === 'list' && v !== 'list') listScroll = $('panel').scrollTop;
    view = v;
    $('list-view').hidden = v !== 'list'; $('place-view').hidden = v !== 'place'; $('suggest-view').hidden = v !== 'suggest';
    $('panel').scrollTop = v === 'list' ? listScroll : 0;
  }
  function icon(p) {
    const s = 32;
    return L.divIcon({ className: 'dot' + (p.private ? ' private' : '') + (p === current ? ' on' : ''), html: '<i></i>', iconSize: [s, s] });
  }
  function select(p) {
    const old = current;
    note();
    current = p;
    for (const q of [old, p]) if (q) { markers.get(q.id).setIcon(icon(q)).setZIndexOffset(q === p ? 1000 : 0); label(q); }
    drawList();
    if (p) { drawPlace(); show('place'); map.setView([p.lat, p.lon], Math.max(map.getZoom(), 15), { animate: !matchMedia('(prefers-reduced-motion: reduce)').matches }); }
    else if (view === 'place') show('list');
  }
  function label(p) {
    const e = markers.get(p.id).getElement();
    if (e) e.setAttribute('aria-label', p.name);
  }
  // The place in the address bar (#parc-borely) is the one shown, so a link to a place can be shared.
  const go = id => { if (location.hash === hashOf(id)) route(); else location.hash = hashOf(id); };
  function route() {
    const h = readHash();
    if (h.city !== city) return setCity(h.city);
    select(places.find(p => p.id === h.id) || null);
    if (current) $('place-view').querySelector('h2').focus({ preventScroll: true });
  }
  function back() {
    if (current) location.hash = hashOf('');
    show('list');
  }

  // Only the files of the city shown are loaded, each at most once.
  const files = new Map();
  function load(f) {
    if (!files.has(f)) files.set(f, fetch(f).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); }).catch(e => { files.delete(f); throw e; }));
    return files.get(f);
  }
  function setCity(c) {
    const { center, zoom, bounds, places: placesFile, map: mapFile } = CONFIG.cities[c];
    city = c; store.set('slargo-city', c);
    markers.forEach(m => m.remove()); markers.clear();
    base?.remove(); base = null; me?.remove(); me = null;
    places = []; current = null; kind = 'all'; type = null; listScroll = 0; $('search').value = '';
    show('list');
    map.setMaxBounds(null).setView(center, zoom, { animate: false }).setMaxBounds(bounds);
    setLang(lang);
    const fail = e => { console.error(e); if (c === city) { $('empty').hidden = false; $('empty').textContent = t('loadFail'); } };
    load(placesFile).then(list => {
      if (c !== city) return;
      places = [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      for (const p of places) {
        const m = L.marker([p.lat, p.lon], { icon: icon(p), title: '', alt: p.name, keyboard: true }).bindTooltip(p.name, { direction: 'top', offset: [0, -10] });
        m.on('add', () => label(p)).on('click', () => go(p.id));
        markers.set(p.id, m);
      }
      drawFilters(); drawList(); route();
    }).catch(fail);
    load(mapFile).then(d => { if (c === city) base = makeBasemap(d).addTo(map); }).catch(fail);
  }
  $('cities').replaceChildren(...CITIES.map(c => {
    const b = el('button', { type: 'button', onclick: () => { if (c !== city) location.hash = c === HOME ? '' : c; } });
    b.dataset.city = c;
    return b;
  }));

  function setLang(l) {
    lang = l; store.set('slargo-lang', l);
    document.documentElement.lang = l;
    document.title = t('title') + ', ' + cityName(city) + ' — Mindsence';
    document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
    document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.tLabel)));
    document.querySelectorAll('[data-t-placeholder]').forEach(e => e.placeholder = t(e.dataset.tPlaceholder));
    document.querySelectorAll('[data-lang]').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === l));
    document.querySelectorAll('[data-city]').forEach(e => { e.textContent = cityName(e.dataset.city); e.setAttribute('aria-pressed', e.dataset.city === city); });
    $('s-send').textContent = t(CONFIG.suggestEmail ? 'send' : 'copy');
    $('s-status').textContent = '';
    note();
    zoom?.remove(); locate?.remove();
    zoom = L.control.zoom({ position: 'topright', zoomInTitle: t('zoomIn'), zoomOutTitle: t('zoomOut') }).addTo(map);
    locate = new Locate().addTo(map);
    drawFilters(); drawList(); drawPlace();
  }

  $('langs').onclick = e => e.target.dataset.lang && setLang(e.target.dataset.lang);
  $('search').oninput = drawList;
  $('open-suggest').onclick = () => { show('suggest'); $('s-name').focus(); };
  document.querySelector('#suggest-view .back').onclick = back;

  // Keep an unfinished suggestion in this browser until it is sent.
  const fields = ['s-name', 's-where', 's-why'];
  try { const d = JSON.parse(store.get('slargo-draft') || '{}'); fields.forEach(f => $(f).value = d[f] || ''); } catch { }
  $('suggest-view').oninput = () => store.set('slargo-draft', JSON.stringify(Object.fromEntries(fields.map(f => [f, $(f).value]))));
  $('suggest-view').onsubmit = e => {
    e.preventDefault();
    const text = [t('suggest') + (city === HOME ? '' : ', ' + cityName(city)), ...[['fName', 's-name'], ['fWhere', 's-where'], ['fWhy', 's-why']].map(([k, f]) => t(k) + ' : ' + $(f).value.trim())].join('\n');
    if (CONFIG.suggestEmail) {
      $('s-status').textContent = t('mailHint') + ' ' + CONFIG.suggestEmail;
      location.href = `mailto:${CONFIG.suggestEmail}?subject=${encodeURIComponent(t('suggest'))}&body=${encodeURIComponent(text)}`;
    }
    else copy(text, $('s-status'), t('notSet'));
  };

  addEventListener('hashchange', route);
  new ResizeObserver(() => map.invalidateSize()).observe($('map'));
  const saved = store.get('slargo-city');
  if (!location.hash.slice(1) && saved !== HOME && CITIES.includes(saved)) history.replaceState(null, '', '#' + saved);
  setCity(readHash().city);
}
