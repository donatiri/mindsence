// Draws the grey background map from the city's basemap file, so no outside map service is needed.
// Coordinates in the file are whole numbers of 0.00001 degree from the file's origin, each stored as the step from the previous one.
const BIN = 13;

function makeBasemap(data) {
  const ORIGIN = data.origin || [5.27, 43.195];
  const X = lon => (lon + 180) / 360;
  const Y = lat => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2;
  const point = (x, y) => [X(ORIGIN[0] + x / 1e5), Y(ORIGIN[1] + y / 1e5)];
  const bins = new Map(), n = 2 ** BIN;
  let order = 0;

  function add(kind, rings) {
    let a = 1, b = 1, c = 0, d = 0;
    const path = rings.map(r => {
      const out = new Float64Array(r.length);
      let x = 0, y = 0;
      for (let i = 0; i < r.length; i += 2) {
        x += r[i]; y += r[i + 1];
        const [u, v] = point(x, y);
        out[i] = u; out[i + 1] = v;
        a = Math.min(a, u); c = Math.max(c, u); b = Math.min(b, v); d = Math.max(d, v);
      }
      return out;
    });
    const item = { kind, path, order: order++ }, m = .03;
    for (let i = Math.floor(a * n - m); i <= Math.floor(c * n + m); i++)
      for (let j = Math.floor(b * n - m); j <= Math.floor(d * n + m); j++) {
        const k = i + ',' + j;
        if (!bins.has(k)) bins.set(k, []);
        bins.get(k).push(item);
      }
  }
  for (const kind of ['land', 'green', 'plaza', 'water']) data[kind].forEach(p => add(kind, p));
  for (let k = 4; k >= 0; k--) data.roads[k].forEach(l => add(k, [l]));
  const labels = data.labels.map(([t, x, y, a, z]) => ({ t, p: point(x, y), a, z }));
  const hoods = data.hoods.map(([t, x, y, size]) => ({ t, p: point(x, y), size }));

  const fill = { land: '#fff', green: '#efefef', plaza: '#f4f4f4', water: '#e4e4e4' };
  // line width at zoom 14 and first zoom shown: motorways, main, local, streets, footpaths
  const roads = [[3, 11], [2.4, 11], [1.8, 12], [1.1, 13], [.6, 15]];

  function draw(ctx, z, tx, ty, S) {
    const scale = S * 2 ** z, ox = tx * S, oy = ty * S;
    let items;
    if (z >= BIN) { const f = 2 ** (z - BIN); items = bins.get(Math.floor(tx / f) + ',' + Math.floor(ty / f)) || []; }
    else {
      const f = 2 ** (BIN - z), set = new Set();
      for (let i = 0; i < f; i++) for (let j = 0; j < f; j++) (bins.get((tx * f + i) + ',' + (ty * f + j)) || []).forEach(o => set.add(o));
      items = [...set].sort((a, b) => a.order - b.order);
    }
    ctx.fillStyle = '#e4e4e4'; ctx.fillRect(0, 0, S, S);
    ctx.lineCap = ctx.lineJoin = 'round';
    for (let i = 0; i < items.length;) {
      const kind = items[i].kind, isLand = kind === 'land';
      ctx.beginPath();
      do {
        for (const r of items[i].path) {
          for (let k = 0; k < r.length; k += 2) ctx[k ? 'lineTo' : 'moveTo'](r[k] * scale - ox, r[k + 1] * scale - oy);
          if (typeof kind === 'string') ctx.closePath();
        }
        i++;
      } while (!isLand && i < items.length && items[i].kind === kind);
      if (typeof kind === 'string') { ctx.fillStyle = fill[kind]; ctx.fill('evenodd'); }
      else if (z >= roads[kind][1]) {
        ctx.strokeStyle = '#d6d6d6';
        ctx.lineWidth = roads[kind][0] * (z > 14 ? 1.55 ** (z - 14) : z < 13 ? .55 : .8);
        ctx.stroke();
      }
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#6b6b6b';
    const near = (x, y) => x > -160 && y > -160 && x < S + 160 && y < S + 160;
    if (z <= 14) {
      ctx.font = '12px system-ui, sans-serif';
      for (const h of hoods) {
        const x = h.p[0] * scale - ox, y = h.p[1] * scale - oy;
        if (h.shown[z] && near(x, y)) { ctx.strokeText(h.t, x, y); ctx.fillText(h.t, x, y); }
      }
    }
    if (z >= 15) {
      ctx.font = '11px system-ui, sans-serif';
      for (const l of labels) {
        if (l.z > z) continue;
        const x = l.p[0] * scale - ox, y = l.p[1] * scale - oy;
        if (!near(x, y)) continue;
        ctx.save(); ctx.translate(x, y); ctx.rotate(l.a); ctx.strokeText(l.t, 0, 0); ctx.fillText(l.t, 0, 0); ctx.restore();
      }
    }
  }
  // Keep only neighbourhood names that do not touch a bigger one at the same zoom.
  hoods.forEach(h => h.shown = {});
  for (let z = 11; z <= 14; z++) {
    const kept = [], s = 256 * 2 ** z;
    for (const h of hoods) {
      const x = h.p[0] * s, y = h.p[1] * s, w = h.t.length * 7;
      if (kept.every(k => Math.abs(k.x - x) > (k.w + w) / 2 + 12 || Math.abs(k.y - y) > 26)) { h.shown[z] = true; kept.push({ x, y, w }); }
    }
  }

  const Layer = L.GridLayer.extend({
    createTile(c) {
      const S = this.getTileSize().x, r = Math.min(window.devicePixelRatio || 1, 2), el = document.createElement('canvas');
      el.width = el.height = S * r;
      const ctx = el.getContext('2d');
      ctx.scale(r, r);
      draw(ctx, c.z, c.x, c.y, S);
      return el;
    }
  });
  return new Layer({ attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, <a href="https://overturemaps.org">Overture Maps</a>' });
}
