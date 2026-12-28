// Dibuja plantas, cortes, fachadas y cubiertas a escala. Lo usan los planos de la página y las láminas.
// S es cuántas unidades de dibujo mide un metro.
function Plano(key) {
  const D = window.BIM_DATA[key], X = window.PLAN_EXTRA[key], I = window.PROYECTOS[key];
  const W = D.wM, lvls = Object.keys(D.levels).map(Number), H = D.levels[1].hM || D.hM;
  const LOC = key === "bar" || key === "rop";   // locales arrendados en el primer piso de un edificio
  const INK = "#18201c", RED = "#9a3f25", GRY = "#6d7872", GLASS = "#5f9aa8", GRN = "#1f5a43";
  const n2 = v => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",");
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace(".", ",");
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const line = (x1, y1, x2, y2, w = 0.18, c = INK, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const rect = (x, y, w, h, f = "none", s = INK, sw = 0.18, d = "") => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${f}" stroke="${s}" stroke-width="${sw}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const text = (x, y, t, s = 2.4, a = "middle", o = {}) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="${o.c || INK}" font-weight="${o.b ? 700 : 400}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ""}${o.halo ? ` paint-order="stroke" stroke="#fff" stroke-width="0.9" stroke-linejoin="round"` : ""}>${esc(t)}</text>`;
  const uniq = a => [...new Set(a.map(v => +v.toFixed(3)))].sort((a, b) => a - b);

  /* ---------- cotas ---------- */
  function dimH(ox, S, y, xs, from, small) {   // cadena horizontal; from = y desde donde salen las líneas de referencia
    let g = line(ox + xs[0] * S, y, ox + xs[xs.length - 1] * S, y, 0.13, RED);
    xs.forEach((v, i) => {
      const x = ox + v * S;
      g += line(x, from, x, y + Math.sign(y - from) * 1.2, 0.09, RED) + line(x - 0.8, y + 0.8, x + 0.8, y - 0.8, 0.28, RED);
      if (i) { const p = ox + xs[i - 1] * S, w = x - p, s = w < 6.5 ? 1.75 : small || 2.3; g += text((x + p) / 2, y - 0.8, n2((x - p) / S), s, "middle", { c: RED, halo: 1 }); }
    });
    return g;
  }
  function dimV(oy, S, x, ys, from, small) {
    let g = line(x, oy + ys[0] * S, x, oy + ys[ys.length - 1] * S, 0.13, RED);
    ys.forEach((v, i) => {
      const y = oy + v * S;
      g += line(from, y, x + Math.sign(x - from) * 1.2, y, 0.09, RED) + line(x - 0.8, y + 0.8, x + 0.8, y - 0.8, 0.28, RED);
      if (i) { const p = oy + ys[i - 1] * S, h = y - p, s = h < 6.5 ? 1.75 : small || 2.3; g += text(x - 0.8, (y + p) / 2, n2((y - p) / S), s, "middle", { c: RED, r: -90, halo: 1 }); }
    });
    return g;
  }
  const bubble = (x, y, t) => `<circle cx="${x}" cy="${y}" r="2.7" fill="#fff" stroke="${INK}" stroke-width="0.22"/>` + text(x, y + 1, t, 2.8, "middle", { b: 1 });
  const north = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${INK}" stroke-width="0.25"/><path d="M${x} ${y - 6} L${x + 2.6} ${y + 4} L${x} ${y + 2} L${x - 2.6} ${y + 4} Z" fill="${INK}"/>` + text(x, y + 9.4, "Norte según el lote", 2.1);
  const bar = (x, y, S, m) => { let g = ""; for (let i = 0; i < m; i++) g += rect(x + i * S, y, S, 1.1, i % 2 ? "#fff" : INK, INK, 0.15); for (let i = 0; i <= m; i += m > 6 ? 2 : 1) g += text(x + i * S, y + 3.9, String(i), 2.1); return g + text(x + m * S + 2, y + 1.3, "metros", 2.1, "start"); };
  const tri = (x, y, t, a = "start") => `<path d="M${x} ${y} l-1.5 -2.4 h3 Z" fill="${INK}"/>` + line(x - 1.5, y, x + 9, y, 0.15) + text(x + 2.4, y - 0.9, t, 2.3, a);

  /* ---------- planta ---------- */
  function zoneAt(l, x, y) { return D.levels[l].zones.find(z => x > z.x && x < z.x + z.w && y > z.y && y < z.y + z.h); }
  const soft = z => /corridor|lobby|reception|clinic_rec|core/.test(z.kind) || z.tone === "core" && /corridor/.test(z.kind);
  function doorSym(l, d, ox, oy, S) {
    const [t, w, force, lado] = window.planDoor(key, l, d), h = d[2] === "h", x = ox + d[0] * S, y = oy + d[1] * S, r = w * S, T = 0.2 * S;
    if (t === "x") return "";
    let g = h ? rect(x - r / 2, y - T / 2, r, T, "#fff", "none", 0) : rect(x - T / 2, y - r / 2, T, r, "#fff", "none", 0);
    if (t === "o") return g;
    const a = h ? line(x - r / 2, y - T / 2, x - r / 2, y + T / 2, 0.25) + line(x + r / 2, y - T / 2, x + r / 2, y + T / 2, 0.25) : line(x - T / 2, y - r / 2, x + T / 2, y - r / 2, 0.25) + line(x - T / 2, y + r / 2, x + T / 2, y + r / 2, 0.25);
    g += a;
    if (t === "e") return g + (h ? line(x - r / 2, y - 0.35, x, y - 0.35, 0.45) + line(x, y + 0.35, x + r / 2, y + 0.35, 0.45) : line(x - 0.35, y - r / 2, x - 0.35, y, 0.45) + line(x + 0.35, y, x + 0.35, y + r / 2, 0.45));
    if (t === "r") return g + line(x - r / 2, y, x + r / 2, y, 0.5, INK, "1 0.5");
    // la hoja gira hacia el espacio al que se entra y se apoya en el muro más cercano
    const e = 0.2, za = h ? zoneAt(l, d[0], d[1] - e) : zoneAt(l, d[0] - e, d[1]), zb = h ? zoneAt(l, d[0], d[1] + e) : zoneAt(l, d[0] + e, d[1]);
    let dir = !za ? 1 : !zb ? -1 : soft(za) && !soft(zb) ? 1 : soft(zb) && !soft(za) ? -1 : za.w * za.h <= zb.w * zb.h ? -1 : 1;
    if (force) dir = force;
    const zt = (dir < 0 ? za : zb) || za || zb, lo = h ? d[0] - zt.x : d[1] - zt.y, hi = h ? zt.x + zt.w - d[0] : zt.y + zt.h - d[1];
    if (t === "c") { const off = dir * 0.13 * S, sg = lado || (lo <= hi ? 1 : -1), a0 = -r / 2 + sg * r * 0.45, b0 = r / 2 + sg * r * 0.45; return g + (h ? line(x + a0, y + off, x + b0, y + off, 0.5, RED) : line(x + off, y + a0, x + off, y + b0, 0.5, RED)); }
    const leaf = (hinge, sgn, len) => h
      ? line(x + hinge, y, x + hinge, y + dir * len, 0.35, RED) + `<path d="M${x + hinge} ${y + dir * len} A${len} ${len} 0 0 ${(sgn * dir > 0) ? 0 : 1} ${x + hinge + sgn * len} ${y}" fill="none" stroke="${RED}" stroke-width="0.14"/>`
      : line(x, y + hinge, x + dir * len, y + hinge, 0.35, RED) + `<path d="M${x + dir * len} ${y + hinge} A${len} ${len} 0 0 ${(sgn * dir > 0) ? 1 : 0} ${x} ${y + hinge + sgn * len}" fill="none" stroke="${RED}" stroke-width="0.14"/>`;
    if (t === "2") return g + leaf(-r / 2, 1, r / 2) + leaf(r / 2, -1, r / 2);
    return g + (lo <= hi ? leaf(-r / 2, 1, r) : leaf(r / 2, -1, r));
  }
  function winSym(o, y, ox, S, T) {
    const x = ox + o[0] * S, w = (o[1] - o[0]) * S, k = o[4];
    if (k === "p") return "";
    if (k === "g") return rect(x, y - T / 2, w, T, "#fff", "none", 0) + line(x, y, x + w, y, 0.6, INK, "2 0.8") + line(x, y - T / 2, x, y + T / 2, 0.25) + line(x + w, y - T / 2, x + w, y + T / 2, 0.25);
    if (k === "r") return rect(x, y - T / 2, w, T, "#fff", "none", 0) + line(x, y, x + w, y, 0.5, INK, "1 0.5");
    return rect(x, y - T / 2, w, T, "#fff", INK, 0.2) + line(x, y - T / 7, x + w, y - T / 7, 0.18, GLASS) + line(x, y + T / 7, x + w, y + T / 7, 0.18, GLASS);
  }
  const sideSym = (a, ox, oy, S, T, at = W * S - T / 2) => `<g transform="translate(${ox + at} ${oy}) rotate(90)">${winSym(a, 0, 0, S, T * 1.08)}</g>`;
  const furn = (l, ox, oy, S) => `<g transform="translate(${ox} ${oy}) scale(${S / 45})">` + D.levels[l].zones.map(z => drawRoomFurniture(z.id, z.x * 45, z.y * 45, z.w * 45, z.h * 45, z.w, z.h)).join("").replace(/Tuyo (arriba|abajo)/g, "Piso 4 $1").replace(/font-size="[\d.]+"/g, m => `font-size="${Math.max(6.4, parseFloat(m.slice(11)))}"`) + `</g>`;
  const rec = l => (X.recess || {})[l] || [], inRec = (l, m) => (rec(l).find(r => m > r[0] && m < r[1]) || [0, 0, 0])[2];
  const openAir = z => /^(e1-patio|e5-perg|e5-mir|r4-terr)$/.test(z.id);

  const spots = {};
  // busca dónde cabe el nombre sin tapar muebles, puertas ni textos
  function freeSpot(l, z, lw, lh) {
    const tmp = document.createElementNS("http://www.w3.org/2000/svg", "svg"); tmp.setAttribute("viewBox", "0 0 1000 1200"); tmp.style.cssText = "position:absolute;left:0;top:0;width:1000px;height:1200px;visibility:hidden";
    tmp.innerHTML = drawRoomFurniture(z.id, z.x * 45, z.y * 45, z.w * 45, z.h * 45, z.w, z.h); document.body.appendChild(tmp);
    const B = [...tmp.querySelectorAll("rect,circle,ellipse,path,line,text,polygon")].map(e => { const b = e.getBBox(), big = b.width * b.height > z.w * z.h * 45 * 45 * 0.55; return { x: b.x / 45, y: b.y / 45, w: Math.max(b.width / 45, 0.04), h: Math.max(b.height / 45, 0.04), k: big ? 0 : e.tagName === "text" ? 6 : e.tagName === "circle" && b.width > 50 ? 0.3 : 1.5 }; });
    tmp.remove();
    D.levels[l].doors.forEach(d => { const [t, w] = window.planDoor(key, l, d); if (t === "x" || t === "e") return; B.push(d[2] === "h" ? { x: d[0] - w / 2, y: d[1] - (/[oc]/.test(t) ? 0.2 : w), w, h: /[oc]/.test(t) ? 0.4 : 2 * w, k: 1.2 } : { x: d[0] - (/[oc]/.test(t) ? 0.2 : w), y: d[1] - w / 2, w: /[oc]/.test(t) ? 0.4 : 2 * w, h: w, k: 1.2 }); });
    let best = null; const m = 0.12, x0 = z.x + m + lw / 2, x1 = z.x + z.w - m - lw / 2, y0 = z.y + m + lh / 2, y1 = z.y + z.h - m - lh / 2;
    const xs = x1 > x0 ? Array.from({ length: Math.floor((x1 - x0) / 0.1) + 1 }, (_, i) => x0 + i * 0.1) : [z.x + z.w / 2], ys = y1 > y0 ? Array.from({ length: Math.floor((y1 - y0) / 0.1) + 1 }, (_, i) => y0 + i * 0.1) : [z.y + z.h / 2];
    xs.forEach(px => ys.forEach(py => { let c = 0.03 * Math.hypot(px - z.x - z.w / 2, py - z.y - z.h / 2); B.forEach(b => { if (!b.k) return; const ix = Math.min(px + lw / 2, b.x + b.w) - Math.max(px - lw / 2, b.x), iy = Math.min(py + lh / 2, b.y + b.h) - Math.max(py - lh / 2, b.y); if (ix > 0 && iy > 0) c += b.k * ix * iy; }); if (!best || c < best[2]) best = [px, py, c]; }));
    return best;
  }

  function plan(l, ox, oy, S, o = {}) {
    const L = D.levels[l], T = 0.15 * S, t = 0.12 * S; let g = "";
    g += rect(ox, oy, W * S, H * S, "#fff", "none", 0);
    L.zones.forEach(z => { g += rect(ox + z.x * S, oy + z.y * S, z.w * S, z.h * S, openAir(z) ? "#eef3ee" : z.tone === "core" ? "#f3f5f3" : z.over ? "#fff" : "none", "#aab3ad", 0.12, "1.2 0.9"); });
    g += furn(l, ox, oy, S);
    // muros
    const ext = `<path d="M${ox} ${oy} h${W * S} v${H * S} h${-W * S} Z M${ox + T} ${oy + T} v${H * S - 2 * T} h${W * S - 2 * T} v${-(H * S - 2 * T)} Z" fill="${INK}" fill-rule="evenodd"/>`;
    if (X.wing) {   // esquina: planta en L, con el patio en el rincón de adentro
      const d = X.wing.d, a = X.wing.x0, P = q => "M" + q.map(c => `${ox + c[0] * S} ${oy + c[1] * S}`).join(" L") + " Z", e = 0.15, out = [[a, -d], [W, -d], [W, H], [0, H], [0, 0], [a, 0]], inn = [[a + e, e - d], [W - e, e - d], [W - e, H - e], [e, H - e], [e, e], [a + e, e]];
      g += rect(ox, oy - d * S, a * S, 0.1 * S, "#8c9690", "none", 0) + rect(ox, oy - d * S, 0.1 * S, d * S, "#8c9690", "none", 0) + (l > 1 ? text(ox + a / 2 * S, oy - d / 2 * S, "Patio abajo", 2.4, "middle", { c: GRY }) : "") + `<path d="${P(out)} ${P(inn)}" fill="${l === 5 ? "#8c9690" : INK}" fill-rule="evenodd"/>`;
      if (l === 5) g += `<path d="${P([[0, 0], [a, 0], [a, -d], [W, -d], [W, 6.9], [W - e, 6.9], [W - e, e - d], [a + e, e - d], [a + e, e], [e, e], [e, H - e], [2.6, H - e], [2.6, H], [0, H]])}" fill="${INK}"/>`;
    } else if (key === "res" && l === 4) {
      g += `<path d="M${ox} ${oy} h${W * S} v${H * S} h${-4.7 * S} v${-T} h${4.7 * S - T} v${-(H * S - 2 * T)} h${-(W * S - 2 * T)} v${10.6 * S - T} h${-T} Z" fill="${INK}"/>` + rect(ox, oy + 10.6 * S, T, 2.4 * S, "#8c9690", "none", 0) + rect(ox, oy + H * S - T, 7.3 * S, T, "#8c9690", "none", 0);
    } else g += ext;
    L.walls.forEach(w => { const h = w[1] === w[3]; g += h ? rect(ox + Math.min(w[0], w[2]) * S - t / 2, oy + w[1] * S - t / 2, Math.abs(w[2] - w[0]) * S + t, t, INK, "none", 0) : rect(ox + w[0] * S - t / 2, oy + Math.min(w[1], w[3]) * S - t / 2, t, Math.abs(w[3] - w[1]) * S + t, INK, "none", 0); });
    // nichos: el piso queda afuera y el muro se devuelve
    rec(l).forEach(r => { const e = 0.12, yb = oy + (H - r[2]) * S; g += rect(ox + (r[0] - (r[0] < 0.2 ? 0 : e)) * S, yb - T, (r[1] - r[0] + (r[0] < 0.2 || r[1] > W - 0.2 ? 1 : 2) * e) * S, r[2] * S + T, INK, "none", 0) + rect(ox + r[0] * S, yb, (r[1] - r[0]) * S, r[2] * S + 0.3, "#eef0ee", "none", 0); if (r[0] < 0.2) g += rect(ox, yb - T, T, r[2] * S + T, INK, "none", 0); if (r[1] > W - 0.2) g += rect(ox + W * S - T, yb - T, T, r[2] * S + T, INK, "none", 0); });
    // ventanas y puertas
    ((X.front || {})[l] || []).forEach(a => { g += winSym(a, oy + (H - inRec(l, (a[0] + a[1]) / 2)) * S - T / 2, ox, S, T * 1.08); });
    ((X.rear || {})[l] || []).forEach(a => { g += winSym(a, oy + T / 2, ox, S, T * 1.08); });
    ((X.side || {})[l] || []).forEach(a => { g += sideSym(a, ox, oy, S, T); });
    ((X.patio || {})[l] || []).forEach(a => { g += sideSym(a, ox, oy, S, T, X.wing.x0 * S + T / 2); });
    ((X.inner || {})[l] || []).forEach(a => { g += winSym(a, oy + 10.6 * S, ox, S, t * 1.15); });
    ((X.glass || {})[l] || []).forEach(a => { g += a[0] === a[2] ? sideSym([a[1], a[3]], ox, oy, S, t * 0.95, a[0] * S) : winSym([a[0], a[2]], oy + a[1] * S, ox, S, t * 1.02); });
    L.doors.forEach(d => { const dd = d[1] >= H - 0.01 && d[2] === "h" ? [d[0], d[1] - 0.075, "h"] : d[1] <= 0.01 && d[2] === "h" ? [d[0], d[1] < 0 ? d[1] : 0.075, "h"] : d[2] === "v" && d[0] >= W - 0.01 ? [W - 0.075, d[1], "v"] : d; const k = window.planDoor(key, l, d); const keep = window.planDoor; window.planDoor = () => k; g += doorSym(l, dd, ox, oy, S); window.planDoor = keep; });
    if (X.reserve && !o.noLabels) { const r = X.reserve; g += rect(ox + (r.x + 0.1) * S, oy + (r.y + 0.19) * S, (r.w - 0.29) * S, (r.h - 0.29) * S, "none", GRN, 0.5, "2 1.2"); }
    // nombres, en el lugar más despejado de cada espacio
    if (!o.noLabels) L.zones.forEach(z => {
      if (/-core$/.test(z.id)) return;
      const nm = (I.names || {})[z.id] || z.short || z.name, sz = Math.max(1.9, Math.min(z.id === "e2-c4" ? 2.25 : 2.8, (z.w * S - 2.5) / (nm.length * 0.56))), lw = Math.max(nm.length * sz * 0.56, 8.5) + 1.2, lh = 6.2;
      const ck = [z.id, S].join(), spot = spots[ck] || (spots[ck] = z.id === "e2-c4" ? [z.x + 1.9, z.y + 0.4] : freeSpot(l, z, lw / S, lh / S)), [mx, my] = spot, cx = ox + mx * S, cy = oy + my * S;
      g += `<rect x="${cx - lw / 2}" y="${cy - lh / 2}" width="${lw}" height="${lh}" fill="#fff" fill-opacity="0.88"/>` + text(cx, cy - 0.2, nm, sz, "middle", { b: 1 }) + text(cx, cy + 2.5, z.area, Math.min(2.3, sz), "middle", { c: "#4d5852" });
    });
    // cotas y ejes
    if (!o.noDims) {
      const top = uniq([0, W, ...L.walls.filter(w => w[0] === w[2] && Math.abs(Math.min(w[1], w[3])) < 0.01).map(w => w[0])]);
      const bot = uniq([0, W, ...L.walls.filter(w => w[0] === w[2] && Math.max(w[1], w[3]) > H - 0.01).map(w => w[0])]);
      const lef = uniq([0, H, ...L.walls.filter(w => w[1] === w[3] && Math.min(w[0], w[2]) < 0.01).map(w => w[1])]);
      const rig = uniq([0, H, ...L.walls.filter(w => w[1] === w[3] && Math.max(w[0], w[2]) > W - 0.01).map(w => w[1] === 0.06 ? 0 : w[1])]);
      const wd = X.wing ? X.wing.d : 0, x0 = ox, x1 = ox + W * S, y0 = oy - wd * S, y1 = oy + H * S;
      if (wd) { const jar = ((X.glass || {})[l] || []).filter(a => a[1] < -5 && a[2] > W - 0.2).map(a => a[1]); lef.unshift(-wd); rig.unshift(-wd, ...jar); }
      g += (wd ? dimH(ox, S, y0 - 5, uniq([0, X.wing.x0, W, ...L.walls.filter(w => w[0] === w[2] && Math.min(w[1], w[3]) < -5).map(w => w[0])]), y0 - 1) + dimH(ox, S, y0 - 10, top, y0 - 6) : dimH(ox, S, y0 - 5, top, y0 - 1)) + (bot.length > 2 ? dimH(ox, S, y1 + 5.5, bot, y1 + 1) : "") + dimH(ox, S, y1 + 11, [0, W], y1 + 6, 2.6);
      g += dimV(oy, S, x0 - 5, lef, x0 - 1) + dimV(oy, S, x0 - 10.5, wd ? [-wd, 0, H] : [0, H], x0 - 6, 2.6) + dimV(oy, S, x1 + 6, rig, x1 + 1);
      if (o.page) return g;
      I.axes[0].forEach((a, i) => { const x = ox + a * S; const e = wd ? 5 : 0; g += line(x, y0 - 6.5 - e, x, y0 - 10 - e, 0.12, GRY) + bubble(x, y0 - 12.6 - e, String.fromCharCode(65 + i)); });
      I.axes[1].forEach((a, i) => { const y = oy + a * S; g += line(x0 - 12, y, x0 - 15.5, y, 0.12, GRY) + bubble(x0 - 18.2, y, String(i + 1)); });
      // líneas de corte
      const cx = ox + I.cut.x * S, cy = oy + I.cut.y * S;
      g += line(cx, y0 - 9, cx, y0 - 2, 0.35, GRN) + line(cx, y1 + 13, cx, y1 + 18, 0.35, GRN) + text(cx + 1.4, y1 + 17.6, "Corte A", 2.3, "start", { c: GRN, b: 1 });
      g += line(x0 - 15, cy, x0 - 12, cy, 0.35, GRN) + line(x1 + 8, cy, x1 + 14, cy, 0.35, GRN) + text(x1 + 8.4, cy - 1, "Corte B", 2.3, "start", { c: GRN, b: 1 });
      g += tri(ox + W * S - 13, y1 + 17.6, "N " + (X.floors[l - 1] ? "+" : "±") + n2(X.floors[l - 1]));
    }
    return g;
  }

  /* ---------- fachadas ---------- */
  function openEl(o, x, base, S, st) {   // o en metros, base = y del nivel del piso
    const X0 = x(o[0]), X1 = x(o[1]), L0 = Math.min(X0, X1), w = Math.abs(X1 - X0), y = base - o[3] * S, h = (o[3] - o[2]) * S, k = o[4]; let g = "";
    const lit = st.lit;
    if (k === "g") { g += rect(L0, y, w, h, st.gate, INK, 0.25); const n = st.slats || 0; if (n) for (let i = 1; i < w / 1.1; i++) g += line(L0 + i * 1.1, y, L0 + i * 1.1, y + h, 0.12, "#2b1c14"); else for (let i = 1; i < h / 2.2; i++) g += line(L0, y + i * 2.2, L0 + w, y + i * 2.2, 0.12, "#5b645f"); g += line(L0 + w / 2, y, L0 + w / 2, y + h, 0.25); return g; }
    if (k === "r") { g += rect(L0, y, w, h, "#eceeec", INK, 0.25); for (let i = 1; i < w / 0.9; i++) g += line(L0 + i * 0.9, y, L0 + i * 0.9, y + h, 0.18); return g; }
    if (k === "c") { g += rect(L0, y, w, h, "#efe6da", INK, 0.2); for (let i = 1; i < h / 1.3; i++) g += line(L0, y + i * 1.3, L0 + w, y + i * 1.3, 0.35, "#8a5a3c"); return g; }
    if (k === "p") return rect(L0, y, w, h, st.door || "#6b3f28", INK, 0.25) + `<circle cx="${L0 + w * 0.85}" cy="${y + h * 0.55}" r="0.35" fill="#fff"/>`;
    g += rect(L0, y, w, h, lit, INK, 0.35);
    const parts = Math.max(1, Math.round((o[1] - o[0]) / (st.pane || 0.85))); for (let i = 1; i < parts; i++) g += line(L0 + w * i / parts, y, L0 + w * i / parts, y + h, 0.25);
    if (o[5]) { const fh = o[5] === "E" ? h : Math.min(h, (2 - o[2]) * S); g += rect(L0 + 0.15, y + h - fh, w - 0.3, fh - 0.15, "#ffffff", "none", 0).replace('fill="#ffffff"', 'fill="#ffffff" fill-opacity="0.78"') + (o[5] === "e" ? line(L0, y + h - fh, L0 + w, y + h - fh, 0.18, GRY) : ""); }
    else if (h > 12 && !st.clean) g += line(L0, y + h * 0.28, L0 + w, y + h * 0.28, 0.18);
    return g;
  }
  function brick(x, y, w, h, base, joint) { let g = rect(x, y, w, h, base, "none", 0); for (let i = 1; i < h / 1.15; i++) g += line(x, y + i * 1.15, x + w, y + i * 1.15, 0.06, joint); return g; }
  // Edificio en esquina. front: calle; side: carrera; rear: patio. o.grow = pisos que se le suman después
  function elevEdif(side, ox, gy, S, o = {}) {
    const n = o.grow || 0, len = side === "side" ? H : W, F = X.floors.concat(Array.from({ length: n }, (_, i) => +(16 + i * 3.2).toFixed(2))), top = +(X.top + n * 3.2).toFixed(2), over = +(X.over + n * 3.2).toFixed(2), t = F[F.length - 1], N = F.length;
    const x = m => ox + (side === "front" ? m : len - m) * S, Y = m => gy - m * S, st = { lit: "#dce8ea", gate: "#c9cdcb", pane: 1.2, clean: 1 }, BR = "#c4785a", J = "#a4614a", GR = "#e3e6e4", STN = "#d9dcd9", OAK = "#c9a273"; let g = "";
    const wd = X.wing.d, a0 = side === "side" ? -wd : 0, box = (a, b, f, h, c, sw = 0.2) => rect(Math.min(x(a), x(b)), Y(f + h), Math.abs(b - a) * S, h * S, c, INK, sw), br = (a, b, f, h) => brick(Math.min(x(a), x(b)), Y(f + h), Math.abs(b - a) * S, h * S, BR, J) + box(a, b, f, h, "none", 0.15);
    const eave = (a, b, f) => box(a, b, f, 0.1, OAK, 0.12) + box(a, b, f + 0.1, 0.22, GR, 0.2);   // alero: roble por debajo, gris perla en el canto
    const E0 = side === "side" ? -4.6 : 1.1, E1 = len + 0.5, B0 = side === "side" ? -wd : 0, B1 = side === "side" ? -3.15 : 2.1;
    if (!o.bare) { const nb = (px, w, t) => rect(px, Y(6.6), w, 6.6 * S, "#eceeec", "#c4ccc6", 0.15) + text(px + w / 2, Y(1.4), t, 2.3, "middle", { c: GRY }); if (side === "front") g += nb(ox - 26, 26, "Vecino") + text(ox + W * S + 11, gy - 1.4, "Carrera", 2.4, "middle", { c: GRY }); if (side === "side") g += nb(x(-6.3), 14, "Vecino") + text(ox - 11, gy - 1.4, "Calle", 2.4, "middle", { c: GRY }); if (side === "rear") g += nb(ox + W * S, 20, "Vecino") + text(ox - 11, gy - 1.4, "Carrera", 2.4, "middle", { c: GRY }); }
    g += side === "side" ? box(0, 4.85, t, over - t, STN) : box(0, 4.3, t, over - t, STN);
    // terraza: atrás lo cubierto; adelante barra, pérgola, jardinera de piedra y vidrio
    const rail = (a, b, p = a) => { let r = box(a, b, t, 1.8, "#cfe3e8", 0.2).replace('fill="#cfe3e8"', 'fill="#cfe3e8" fill-opacity="0.45"') + line(x(a), Y(t + 1.8), x(b), Y(t + 1.8), 0.35, GLASS); const k = Math.round((b - a) * 2); for (let i = 0; i < k; i++) if (a + (i + 0.5) * (b - a) / k > p) r += `<circle cx="${x(a + (i + 0.5) * (b - a) / k)}" cy="${Y(t + 0.98)}" r="${0.12 * S}" fill="#5d8264"/>`; return r + box(a, b, t, 0.9, STN); };
    if (side === "front") {
      g += box(2.6, 12, t, top - t, "#f0f2f0", 0.15) + openEl([5.3, 11.6, 0.05, 2.6, "vp"], x, Y(t), S, st);
      [2.75, 7.3].forEach(m => g += line(x(m), Y(t), x(m), Y(top - 0.2), 0.7)); for (let i = 0; i < 9; i++) g += line(x(2.9 + i * 0.54), Y(top - 0.2), x(2.9 + i * 0.54), Y(top - 0.34), 0.5, OAK);
      g += rail(2.6, 12, 3.6) + eave(E0, E1, top - 0.2) + br(0, 2.1, t, top + 0.45 - t) + box(2.1, 2.6, t, 1.05, STN);
    } else if (side === "side") {
      g += rail(6.9, 11.2) + box(B1, 6.9, t, top - t, STN) + (X.side[5] || []).map(a => openEl(a, x, Y(t), S, st)).join("") + eave(E0, E1, top - 0.2) + br(B0, B1, t, top + 0.45 - t);
    } else g += br(0, 12, t, top - t) + box(0, 12, top - 0.2, 0.35, GR) + X.rear[5].map(a => openEl(a, x, Y(t), S, st)).join("");
    // pisos
    const A = X[side];
    for (let l = N - 1; l >= 1; l--) {
      const f = F[l - 1], h = F[l] - f, src = l <= 4 ? l : side === "rear" ? 2 : 3;
      g += side === "rear" ? br(a0, len, f, h) : box(a0, len, f, h, STN);
      (A[src] || []).forEach(a => g += openEl(a, x, Y(f), S, st));
      if (side === "rear") g += box(a0, len, f + h - 0.2, 0.35, GR, 0.18);
      else { if (l > 1) g += br(B0, B1, f, h); g += l > 1 ? eave(E0, E1, f + h - 0.22) : eave(a0, E1, f + h - 0.22); }
    }
    if (side === "front") g += openEl([5.4, 7, 0, 2.3, "vp"], x, gy, S, st) + openEl([1, 2.6, 0, 2.3, "vp"], x, gy, S, st) + text(x(9.3), Y(2.6), "CASA TARDEO CAFÉ", 0.34 * S, "middle", { b: 1 });
    if (side === "side") g += openEl([3.12, 4.08, 0, 2.2, "p"], x, gy, S, { door: "#c9cdcb" }) + text(x(7.2), Y(2.05), "CASA TARDEO", 0.36 * S, "start", { b: 1 }) + text(x(7.2), Y(1.62), "CAFÉ", 0.36 * S, "start", { b: 1 });
    if (side === "rear") {
      g += [[5.2, "p"]].map(d => openEl([d[0] - 0.45, d[0] + 0.45, 0, 2.1, "p"], x, gy, S, { door: "#8c9690" })).join("") + box(6, 12, 0, top, "#eef0ee") + [...F.slice(1), top].map(f => box(6, 12, f - 0.2, 0.35, GR, 0.18)).join("") + text(x(9), Y(7.8), "Muro contra el predio de atrás", 2.6, "middle", { b: 1, halo: 1 });
    }
    const e0 = side === "side" ? x(0) + 6.3 * S : ox + W * S; g += line(ox - (side === "front" && !o.bare ? 26 : 6), gy, e0 + (o.bare ? 6 : 14), gy, 0.6);
    if (!o.bare) {
      const xd = e0 + 24, hs = uniq([0, ...F, top, over]).reverse(); g += dimV(gy, S, xd, hs.map(v => -v), xd - 3); F.forEach(f => g += tri(xd + 3.5, Y(f), "N " + (f ? "+" : "±") + n2(f)));
      I.axes[side === "side" ? 1 : 0].forEach((a, i) => { g += line(x(a), gy + 1, x(a), gy + 4.5, 0.12, GRY) + bubble(x(a), gy + 7.2, side === "side" ? String(i + 1) : String.fromCharCode(65 + i)); });
      g += dimH(ox, S, gy + 14, side === "side" ? [0, H, H + 6.3] : [0, W], gy + 11, 2.6);
    }
    return g;
  }
  function elev(side, ox, gy, S, o = {}) {
    if (key === "edif") return elevEdif(side, ox, gy, S, o);   // ox = borde izquierdo, gy = y del andén
    const mir = side === "rear", x = m => ox + (mir ? W - m : m) * S, Y = m => gy - m * S, A = side === "rear" ? X.rear : X.front, F = X.floors, top = X.top; let g = "";
    const tops = l => l < F.length ? F[l] : top;
    if (!o.bare) { g += rect(ox - 26, Y(key === "fund" ? 3.2 : 6.6), 26, (key === "fund" ? 3.2 : 6.6) * S, "#eceeec", "#c4ccc6", 0.15) + text(ox - 13, Y(1.4), "Vecino", 2.3, "middle", { c: GRY }) + rect(ox + W * S, Y(key === "fund" ? 3.2 : 6.6), 20, (key === "fund" ? 3.2 : 6.6) * S, "#eceeec", "#c4ccc6", 0.15) + text(ox + W * S + 10, Y(1.4), "Vecino", 2.3, "middle", { c: GRY }); }
    if (key === "res") {
      const st = { lit: "#f6ecd2", gate: "#7a4b32", slats: 1 };
      g += rect(x(mir ? 4.3 : 0), Y(X.over), 4.3 * S, (X.over - F[3]) * S, "#d5d8d4", INK, 0.2);
      if (mir) for (let l = 4; l >= 1; l--) g += brick(ox, Y(tops(l)), W * S, (tops(l) - F[l - 1]) * S, "#777d7b", "#5f6563") + rect(ox, Y(tops(l) + 0.12), W * S, 0.32 * S, "#d5d2c8", INK, 0.18);
      else {
        g += rect(x(0), Y(top), 7.3 * S, (top - F[3]) * S, "#eae7de", INK, 0.15); X.inner[4].forEach(a => g += openEl(a, x, Y(F[3]), S, st));
        g += brick(x(7.3), Y(top), 4.7 * S, (top - F[3]) * S, "#777d7b", "#5f6563") + rect(x(7.3), Y(top), 4.7 * S, (top - F[3]) * S, "none", INK, 0.2);
        g += rect(x(6.9), Y(top + 0.2), 5.1 * S, 0.28 * S, "#4c4844", INK, 0.2) + rect(x(1.5), Y(top + 0.1), 5.4 * S, 0.14 * S, "#4c4844", INK, 0.2); for (let i = 0; i < 16; i++) g += line(x(1.6 + i * 0.34), Y(top + 0.1), x(1.6 + i * 0.34), Y(top - 0.18), 0.35, "#4c4844"); g += line(x(1.6), Y(F[3]), x(1.6), Y(top), 0.6, "#4c4844");
        g += rect(x(0), Y(F[3] + 1.1), 7.3 * S, 1.1 * S, "#cfe3e8", GLASS, 0.2).replace('fill="#cfe3e8"', 'fill="#cfe3e8" fill-opacity="0.5"');
        g += rect(ox, Y(F[1]), W * S, F[1] * S, "#cfccc3", INK, 0.2);
        [3, 2].forEach(l => g += brick(ox, Y(tops(l)), W * S, (tops(l) - F[l - 1]) * S, "#777d7b", "#5f6563"));
        [F[1], F[2], F[3]].forEach(f => g += rect(ox, Y(f + 0.12), W * S, 0.4 * S, "#d5d2c8", INK, 0.2));
        [[3.35, 4.0], [5.68, 6.35], [8.1, 8.75]].forEach(c => { for (let i = 0; i < (c[1] - c[0]) * S / 0.9; i++) g += line(x(c[0]) + i * 0.9 + 0.4, Y(F[2] + 0.28), x(c[0]) + i * 0.9 + 0.4, Y(F[2] + 2.5), 0.5, "#8a5a3c"); });
      }
      lvls.forEach(l => (A[l] || []).forEach(a => g += openEl(a, x, Y(F[l - 1]), S, st)));
      if (!mir) { g += `<path d="M${x(0.1)} ${Y(3.15)} H${x(3.45)} L${x(3.6)} ${Y(2.75)} H${x(-0.05)} Z" fill="#24292a"/>` + text(x(1.66), Y(3.64), "CASA TARDEO CAFÉ", Math.min(2.9, 0.215 * S), "middle", { b: 1, c: "#7d4f12" }); [[0.2, 2.1], [10, 11.9]].forEach(b => { for (let i = 0; i < 14; i++) g += `<circle cx="${x(b[0] + 0.1 + i * (b[1] - b[0] - 0.2) / 13)}" cy="${Y(F[1] + 0.32)}" r="1.3" fill="#5d8264"/>`; }); }
    }
    if (key === "fund") {
      const st = { lit: "#dfeaea", gate: "#1f5a43" };
      g += rect(ox, Y(X.over), W * S, X.over * S, "#f5f3ee", INK, 0.22);
      if (!mir) { [[0, 0.6], [5.1, 0.55], [8.72, 0.55], [11.73, 0.55], [15.33, 0.58], [17.42, 0.58]].forEach(m => g += brick(x(m[0]), Y(3.0), m[1] * S, 3.0 * S, "#c98566", "#a9674b")); g += rect(ox - 1, Y(3.45), W * S + 2, 0.45 * S, "#ffffff", INK, 0.22); }
      else { g += rect(ox, Y(3.1), W * S, 0.25 * S, "#ffffff", INK, 0.2); }
      g += rect(ox, Y(X.over), W * S, 0.2 * S, "#c98566", INK, 0.18);
      (A[1] || []).forEach(a => g += openEl(a, x, gy, S, st));
      if (!mir) g += text(x(10.5), Y(3.17), "FUNDACIÓN PASOS FUTUROS", 2.7, "middle", { b: 1, c: GRN });
    }
    if (key === "rop") {
      g += rect(ox, Y(6.6), W * S, 3.2 * S, "#eceeec", "#9aa39d", 0.2, "1.6 1") + text(ox + W * S / 2, Y(5), "Pisos de arriba del edificio existente (no se tocan)", 2.4, "middle", { c: GRY });
      g += rect(ox, Y(3.4), W * S, 3.4 * S, "#eae5db", INK, 0.25) + rect(ox, Y(0.12), W * S, 0.12 * S, "#b9b4aa", "none", 0);
      A[1].forEach(a => g += openEl(a, x, gy, S, { lit: "#f4f6f5", clean: 1, pane: 2 }));
      g += rect(x(2.4), Y(2.7), 3.2 * S, 2.7 * S, "#f4f6f5", INK, 0.35) + rect(x(2.4), Y(2.7), 3.2 * S, 0.3 * S, "#9aa09d", INK, 0.2) + line(x(2.4), Y(2.6), x(5.6), Y(2.6), 0.12) + line(x(2.4), Y(2.5), x(5.6), Y(2.5), 0.12);   // cortina metálica recogida
      g += rect(x(0.3), Y(3.3), 7.4 * S, 0.5 * S, "#24282a", "none", 0) + text(x(4), Y(2.94), "URBAN STYLE", 4.1, "middle", { b: 1, c: "#fff" });
    }
    if (key === "bar") {
      const st = { lit: "#f3dfb8", gate: "#39403c", door: "#4a4e51" };
      g += rect(ox, Y(7.4), W * S, 3.8 * S, "#eceeec", "#9aa39d", 0.2, "1.6 1") + text(ox + W * S / 2, Y(5.6), "Pisos de arriba del edificio existente (no se tocan)", 2.4, "middle", { c: GRY });
      g += brick(ox, Y(3.6), W * S, 3.6 * S, "#bd7256", "#9a5640");
      [[1.25, 1.5], [3.4, 4], [6, 6.6], [8.5, 8.75]].forEach(p => { for (let r = 0; r < 11; r++) for (let c = 0; c < (p[1] - p[0]) / 0.2 - 0.3; c++) g += rect(x(p[0] + 0.04 + c * 0.2 + (r % 2) * 0.05), Y(3.0 - r * 0.25), 0.1 * S, 0.09 * S, "#d99a7c", "none", 0); });   // ladrillo con relieve
      g += rect(ox, Y(0.14), W * S, 0.14 * S, "#ddd8cd", INK, 0.12) + rect(ox, Y(3.6), W * S, 3.6 * S, "none", INK, 0.25);
      A[1].forEach(a => g += openEl(a, x, gy, S, st));
      g += rect(ox, Y(3.42), W * S, 0.06 * S, "#c79a68", "none", 0) + rect(ox, Y(3.62), W * S, 0.2 * S, "#d8dad8", INK, 0.22) + text(x(5), Y(3.76), "CASA TARDEO", 4.2, "middle", { b: 1 });
      [0.6, 9.4].forEach(m => g += rect(x(m) - 2, Y(2.62), 4, 1.7, GRN, "none", 0) + text(x(m), Y(2.62) + 1.35, "SALIDA", 1.2, "middle", { c: "#fff", b: 1 }));
    }
    if (!mir) rec(1).forEach(r => g += `<rect x="${x(r[0])}" y="${Y(2.7)}" width="${(r[1] - r[0]) * S}" height="${0.3 * S}" fill="#18201c" fill-opacity="0.38"/>` + line(x(r[0]), Y(2.7), x(r[0]), gy, 0.35) + line(x(r[1]), Y(2.7), x(r[1]), gy, 0.35));
    g += line(ox - 26, gy, ox + W * S + 20, gy, 0.6);
    if (!o.bare) {
      const hs = uniq([0, ...F, top, ...(X.over > top && key !== "fund" && !LOC ? [X.over] : [])]).reverse(), xd = ox + W * S + 24;
      g += dimV(gy, S, xd, hs.map(v => -v), xd - 3);
      F.forEach(f => g += tri(xd + 3.5, Y(f), "N " + (f ? "+" : "±") + n2(f)));
      I.axes[0].forEach((a, i) => { g += line(x(a), gy + 1, x(a), gy + 4.5, 0.12, GRY) + bubble(x(a), gy + 7.2, String.fromCharCode(65 + i)); });
      g += dimH(ox, S, gy + 14, mir ? [0, W] : [0, W], gy + 11, 2.6);
    }
    return g;
  }

  /* ---------- cortes ---------- */
  function covered(l, axis, at) { if (key === "edif") { const r = at > X.wing.x0 ? -X.wing.d : 0; return axis === "x" ? [r, l === 5 && at > 2.6 ? 6.9 : H] : l === 5 && at > 6.9 ? [0, 2.6] : [0, W]; } if (key === "res" && l === 4) return axis === "x" ? (at < 7.3 ? [0, 10.6] : [0, H]) : at < 10.6 ? [0, W] : [7.3, W]; return axis === "x" ? [0, H] : [0, W]; }
  const seg5 = (P, Y, S, f, at) => rect(P(-5.3) - 0.06 * S, Y(X.top - 0.28), 0.12 * S, 0.12 * S, INK, "none", 0) + line(P(-5.3), Y(f), P(-5.3), Y(X.top - 0.4), 0.3, GLASS)
    + rect(P(-6.15), Y(X.top) - 0.2, 0.79 * S, 0.28 * S + 0.4, "#fff", "none", 0) + rect(P(-6.15), Y(X.top), 0.79 * S, 0.1 * S, "#dfeef1", GLASS, 0.25) + line(P(6.9), Y(f), P(6.9), Y(X.top - 0.28), 0.3, GLASS);
  function section(axis, at, ox, gy, S) {
    const len = axis === "x" ? H : W, F = X.floors, Y = m => gy - m * S, P = m => ox + m * S; let g = "";
    const ext0 = axis === "x" ? -X.lot.rear : -1.6, ext1 = axis === "x" ? H + X.lot.front + (X.lot.front > 2 ? 1.5 : 3) : W + 1.6;
    g += rect(P(ext0), gy, (ext1 - ext0) * S, 1.6, "#d9ddd9", "none", 0) + line(P(ext0), gy, P(ext1), gy, 0.55);
    F.forEach((f, i) => {
      const l = i + 1, L = D.levels[l], nxt = i + 1 < F.length ? F[i + 1] : X.top, cov = covered(l, axis, at);
      const b0 = cov && axis === "x" ? Math.min(0, cov[0]) : 0;
      g += rect(P(b0), Y(f), (len - b0) * S, 0.28 * S, INK, "none", 0);
      if (cov) {
        if (l === F.length) g += rect(P(cov[0]), Y(nxt), (cov[1] - cov[0]) * S, 0.28 * S, INK, "none", 0);
        const ceil = nxt - 0.28;
        const seg = (p, th, ops) => {   // muro cortado con sus vanos [desde, hasta]
          let r = [[0, ceil - f]]; ops.forEach(o => { r = r.flatMap(a => [[a[0], Math.min(a[1], o[0])], [Math.max(a[0], o[1]), a[1]]].filter(b => b[1] - b[0] > 0.01)); });
          return r.map(a => rect(P(p) - th * S / 2, Y(f + a[1]), th * S, (a[1] - a[0]) * S, INK, "none", 0)).join("") + ops.map(o => line(P(p), Y(f + o[0]), P(p), Y(f + o[1]), 0.2, GLASS)).join("");
        };
        const wallsOn = L.walls.filter(w => axis === "x" ? w[1] === w[3] && Math.min(w[0], w[2]) <= at && Math.max(w[0], w[2]) >= at : w[0] === w[2] && Math.min(w[1], w[3]) <= at && Math.max(w[1], w[3]) >= at);
        wallsOn.forEach(w => {
          const p = axis === "x" ? w[1] : w[0], d = L.doors.find(d => axis === "x" ? d[2] === "h" && Math.abs(d[1] - p) < 0.07 && Math.abs(d[0] - at) < window.planDoor(key, l, d)[1] / 2 : d[2] === "v" && Math.abs(d[0] - p) < 0.01 && Math.abs(d[1] - at) < window.planDoor(key, l, d)[1] / 2);
          const inn = axis === "x" && ((X.inner || {})[l] || []).find(a => Math.abs(p - 10.6) < 0.01 && at > a[0] && at < a[1]);
          const gl = axis === "x" && ((X.glass || {})[l] || []).some(a => Math.abs(p - a[1]) < 0.01 && at > a[0] && at < a[2]);
          g += seg(p, 0.12, gl ? [[0, 2.6]] : d ? [[0, 2.1]] : inn ? [[inn[2], inn[3]]] : []);
        });
        if (axis === "x") {
          const fo = ((X.front || {})[l] || []).filter(a => at >= a[0] && at <= a[1]).map(a => [a[2], a[3]]), re = ((X.rear || {})[l] || []).filter(a => at >= a[0] && at <= a[1]).map(a => [a[2], a[3]]);
          g += seg(b0 + 0.075, 0.15, b0 ? [] : re); if (key === "rop" && at > 2.4 && at < 5.6) fo.push([0, 2.7]);   // cortina de la entrada
          if (cov[1] === H) g += seg(H - inRec(l, at) - 0.075, 0.15, fo);
        } else g += (cov[0] === 0 ? seg(0.075, 0.15, []) : "") + (key === "edif" && cov[1] < W ? "" : seg(W - 0.075, 0.15, cov[1] === W ? ((X.side || {})[l] || []).filter(a => at >= a[0] && at <= a[1]).map(a => [a[2], a[3]]) : [])); if (axis === "y" && cov[1] < W) g += seg(cov[1], 0.12, [[1.05, 2.6]]);
      }
      if (key === "edif" && l === 5 && axis === "x" && at > X.wing.x0) g += seg5(P, Y, S, f, at);   // vidrio del salón, techo de vidrio del jardín y vidrio hacia la terraza
      if (key === "edif" && l === 5 && axis === "y" && at > 6.9) g += rect(P(W - 0.75), Y(f + 0.9), 0.7 * S, 0.9 * S, "#d9dcd9", INK, 0.2) + line(P(W - 0.02), Y(f), P(W - 0.02), Y(f + 1.8), 0.45, GLASS) + line(P(2.7), Y(f + 2.7), P(7.4), Y(f + 2.7), 0.6) + [5, 7.3].map(m => line(P(m), Y(f), P(m), Y(f + 2.7), 0.4)).join("");
      if (key === "edif" && l === 5 && axis === "x" && at > 2.6) g += rect(P(H - 1.05), Y(f + 0.9), 1.0 * S, 0.9 * S, "#d9dcd9", INK, 0.2) + line(P(H - 0.02), Y(f), P(H - 0.02), Y(f + 1.8), 0.45, GLASS) + (at < 7.4 ? line(P(7), Y(f + 2.7), P(H - 1.1), Y(f + 2.7), 0.6) + line(P(H - 1.2), Y(f), P(H - 1.2), Y(f + 2.7), 0.4) : "");
      if (key === "res" && l === 4 && axis === "x" && at < 7.3) g += line(P(H - 0.06), Y(f), P(H - 0.06), Y(f + 1.1), 0.35, GLASS) + line(P(10.7), Y(X.top), P(H), Y(X.top), 0.6, "#4c4844");
      // escalera
      const core = L.zones.find(z => /-core$/.test(z.id));
      if (core && axis === "x" && at < core.x + 2.5 && at > core.x && l < F.length) {
        const n = Math.round((nxt - f) / 0.178) + ((nxt - f) / Math.round((nxt - f) / 0.178) > 0.18 ? 1 : 0), corner = key === "res" && l === 1 ? 2 : 0, half = Math.round((n - corner) / 2), tr = half - 1, c = (nxt - f) / n, run = 0.28, y0 = 0.15 + (core.h - 0.21 - tr * run) / 2, yb = y0 + tr * run, mid = half + corner;
        let a = `M${P(yb)} ${Y(f)}`; for (let k = 0; k < half; k++) a += ` V${Y(f + (k + 1) * c)}` + (k < tr ? ` H${P(yb - (k + 1) * run)}` : ` H${P(0.15)}`);
        let b = `M${P(0.15)} ${Y(f + mid * c)} H${P(y0)}`; for (let k = 0; k < n - mid; k++) b += ` V${Y(f + (mid + k + 1) * c)}` + (k < n - mid - 1 ? ` H${P(y0 + (k + 1) * run)}` : "");
        g += `<path d="${a}" fill="none" stroke="${INK}" stroke-width="0.4"/><path d="${b}" fill="none" stroke="${GRY}" stroke-width="0.22"/>` + text(P(2.3), Y(f + 0.25), `${n} de ${n1(c * 100)} cm`, 1.8, "start", { halo: 1 });
      }
      // nombres
      L.zones.filter(z => axis === "x" ? at > z.x && at < z.x + z.w : at > z.y && at < z.y + z.h).forEach(z => {
        const a = axis === "x" ? z.y : z.x, w = axis === "x" ? z.h : z.w, nm = (I.names || {})[z.id] || z.short || z.name; if (/-core$/.test(z.id) || (key === "res" && z.id === "r1-garaje")) return;
        const sz = Math.min(2.6, (w * S - 1.5) / (nm.length * 0.55)); g += sz > 1.35 ? text(P(a + w / 2), Y(f + 1.25), nm, sz, "middle", { b: 1, halo: 1 }) : text(P(a + w / 2) + 0.8, Y(f + 0.4), nm, 1.9, "start", { b: 1, r: -90, halo: 1 });
      });
    });
    // cubierta, remate del ascensor, foso, cimientos
    const Ft = F[F.length - 1];
    if (key === "edif" || key === "res") { if (axis === "x") g += rect(P(0), Y(X.over), (key === "edif" ? 4.85 : 4.6) * S, (X.over - X.top) * S, "#e9ece9", INK, 0.22) + text(P(2.3), Y(X.top + 0.35), "Remate de escalera y ascensor", 1.8); else { const cc = D.levels[1].zones.find(z => /-core$/.test(z.id)); g += rect(P(cc.x), Y(X.over), cc.w * S, (X.over - X.top) * S, "none", GRY, 0.2, "1.2 0.8"); } }
    if (key === "fund") { const c = X.domes.filter(d => Math.abs((axis === "x" ? d[0] : d[1]) - at) < 1.2); uniq(c.map(d => axis === "x" ? d[1] : d[0])).forEach(m => { g += rect(P(m) - 0.35 * S, Y(3.6), 0.7 * S, 0.3 * S, "#fff", INK, 0.18) + `<path d="M${P(m) - 0.4 * S} ${Y(3.6)} a${0.4 * S} ${0.22 * S} 0 0 1 ${0.8 * S} 0" fill="#dfeef1" stroke="${INK}" stroke-width="0.2"/>`; }); [0, len].forEach(m => g += rect(P(m) - (m ? 0.15 * S : 0), Y(4.2), 0.15 * S, 0.6 * S, INK, "none", 0)); }
    if (LOC) g += rect(P(0), Y(X.over) - 6, len * S, 6, "none", "#9aa39d", 0.2, "1.6 1") + text(P(len / 2), Y(X.over) - 2, "Edificio existente", 2.2, "middle", { c: GRY });
    if (key === "res" && axis === "y") g += rect(P(6.65), gy, 5.2 * S, 2.0 * S, "#fff", INK, 0.9) + text(P(9.25), gy + 1.2 * S, "Foso de las plataformas, 2,00 m", 2.2) + [6.8, 9.4].map(m => rect(P(m + 0.3), Y(0.05) - 1.55 * S, 1.85 * S, 1.45 * S, "#e4e7e4", GRY, 0.2) + rect(P(m + 0.3), gy + 0.35 * S, 1.85 * S, 1.45 * S, "none", GRY, 0.2, "1 0.7")).join("");
    if (!LOC) { const zs = axis === "x" ? I.axes[1] : I.axes[0]; (X.wing && axis === "x" && at > X.wing.x0 ? [-X.wing.d, ...zs] : zs).forEach(a => { if (key === "res" && axis === "y" && a > 6.6 && a < 11.9) return; g += rect(P(Math.min(len - 0.6, Math.max(a < 0 ? a : 0, a - 0.3))), gy + 1.2 * S, 0.6 * S, 0.35 * S, "none", GRY, 0.2, "1 0.7"); }); g += text(P(ext0), gy + 1.85 * S + (key === "res" && axis === "y" ? 5 : 0), "Cimentación según el estudio de suelos y el diseño estructural", 2, "start", { c: GRY }); }
    if (axis === "x") {
      if (X.lot.rear) g += dimH(ox, S, gy + 2.4 * S + 3, [-X.lot.rear, 0, H, ...(X.lot.front ? [H + X.lot.front] : [])], gy + 2.0 * S) + (X.wing ? "" : text(P(-X.lot.rear / 2), Y(0.5), "Patio", 2.4)) + (X.lot.front > 2 ? text(P(H + X.lot.front / 2), Y(0.5), "Antejardín", 2.2) : "") + line(P(-X.lot.rear), gy, P(-X.lot.rear), Y(3), 0.6);
      else g += dimH(ox, S, gy + 8, [0, H], gy + 4);
      g += text(P(H + X.lot.front + (X.lot.front > 2 ? 0.8 : 1.5)), Y(0.35), "Andén", 2.2);
    } else g += dimH(ox, S, gy + (LOC ? 8 : 2.4 * S + 3), I.axes[0], gy + (LOC ? 4 : 2.0 * S));
    const xd = P(ext1) + 3, hs = uniq([0, ...F, X.top, ...(key === "edif" || key === "res" ? [X.over] : [])]).reverse(); g += dimV(gy, S, xd, hs.map(v => -v), xd - 2.5);
    return g;
  }

  /* ---------- cubierta ---------- */
  function roof(ox, oy, S) {
    let g = rect(ox, oy, W * S, H * S, "#f7f8f7", INK, 0.6); const arrow = (x, y, dx, dy, t) => { const a = Math.atan2(dy, dx), X2 = x + dx, Y2 = y + dy; return line(x, y, X2, Y2, 0.25, GRN) + `<path d="M${X2} ${Y2} L${X2 - 2.4 * Math.cos(a - 0.35)} ${Y2 - 2.4 * Math.sin(a - 0.35)} L${X2 - 2.4 * Math.cos(a + 0.35)} ${Y2 - 2.4 * Math.sin(a + 0.35)} Z" fill="${GRN}"/>` + text(x + dx / 2 + (dy ? 1.2 : 0), y + dy / 2 - (dx ? 1 : 0), t, 2.3, dy ? "start" : "middle", { c: GRN, halo: 1 }); };
    const bj = (mx, my) => `<circle cx="${ox + mx * S}" cy="${oy + my * S}" r="1.1" fill="#fff" stroke="${INK}" stroke-width="0.25"/><circle cx="${ox + mx * S}" cy="${oy + my * S}" r="0.35" fill="${INK}"/>`;
    g += rect(ox + 0.2 * S, oy + 0.2 * S, (W - 0.4) * S, (H - 0.4) * S, "none", GRY, 0.15);
    if (key === "edif") {
      const w = X.wing, gx = ox + w.x0 * S, gy = oy - w.d * S; g += rect(ox, gy, w.x0 * S, w.d * S, "#eef3ee", INK, 0.25) + text(ox + 3 * S, oy - 3.1 * S, "Patio", 2.8, "middle", { b: 1 }) + text(ox + 3 * S, oy - 3.1 * S + 3.6, "N ±0,00", 2.2) + rect(gx, gy, 6 * S, w.d * S, "#eef1ee", INK, 0.4) + text(gx + 3 * S, oy - 3.4 * S, "Placa de atrás", 2.6, "middle", { b: 1 }) + text(gx + 3 * S, oy - 3.4 * S + 3.6, "N +" + n2(X.top), 2.2) + text(gx + 3 * S, oy - 3.4 * S + 7.4, "Espacio para paneles solares", 2.1) + rect(gx + 0.15 * S, gy + 0.15 * S, 5.7 * S, 0.85 * S, "#dfeef1", GLASS, 0.3) + text(gx + 3 * S, gy + 0.68 * S, "Techo de vidrio del jardín", 2.1) + arrow(gx + 1 * S, oy - 4.9 * S, 0, 2.6 * S, "2%") + bj(11.65, -0.4);
      g += rect(ox, oy, W * S, 6.9 * S, "#eef1ee", INK, 0.4) + rect(ox, oy + 6.9 * S, 2.6 * S, 4.3 * S, "#eef1ee", INK, 0.4) + text(ox + 1.3 * S, oy + 9.2 * S, "Techo de la barra", 2, "middle", { b: 1 }) + rect(ox, oy, 4.3 * S, 4.85 * S, "#dde1dd", INK, 0.3) + text(ox + 2.15 * S, oy + 2.4 * S, "Escalera y ascensor", 2.4, "middle", { b: 1 }) + text(ox + 2.15 * S, oy + 2.4 * S + 3.4, "N +" + n2(X.over), 2.2);
      for (let i = 0; i < 11; i++) g += line(ox + 2.75 * S, oy + (7.1 + i * 0.36) * S, ox + 7.3 * S, oy + (7.1 + i * 0.36) * S, 0.35, "#8a8f8b"); g += rect(ox + 2.7 * S, oy + 7 * S, 4.65 * S, 3.95 * S, "none", INK, 0.35) + text(ox + 5 * S, oy + 9.1 * S, "Pérgola desmontable", 2.5, "middle", { b: 1, halo: 1 }) + text(ox + 9.6 * S, oy + 9 * S, "Terraza descubierta", 2.5, "middle", { b: 1 }) + text(ox + 9.6 * S, oy + 9 * S + 3.6, "N +12,80", 2.2) + rect(ox + 7.35 * S, oy + 10.6 * S, 5.15 * S, 1.1 * S, "#e3e6e4", INK, 0.3) + rect(ox + 11.4 * S, oy + 6.9 * S, 1.1 * S, 3.7 * S, "#e3e6e4", INK, 0.3) + text(ox + 9.4 * S, oy + 11.28 * S, "Marco de la terraza", 2.1, "middle", { b: 1 });
      g += rect(ox + 5.2 * S, oy + 0.7 * S, 3.4 * S, 1.6 * S, "#fff", GRY, 0.2, "1.2 0.8") + text(ox + 6.9 * S, oy + 1.6 * S, "Tanque de agua y equipos", 2.1) + rect(ox + 9.25 * S, oy + 0.1 * S, 2.65 * S, 4.75 * S, "none", GRN, 0.5, "2 1.2") + text(ox + 10.6 * S, oy + 1.5 * S, "Espacio de la", 2, "middle", { c: GRN }) + text(ox + 10.6 * S, oy + 1.5 * S + 3, "segunda escalera", 2, "middle", { c: GRN }) + arrow(ox + 8.9 * S, oy + 3 * S, 0, 2.8 * S, "2%") + arrow(ox + 3.4 * S, oy + 5.2 * S, 0, 1.3 * S, "2%") + arrow(ox + 8.2 * S, oy + 10.2 * S, 2.6 * S, 0, "1,5%") + bj(0.35, 6.4) + bj(11.65, 6.4) + bj(11.65, 10.5) + bj(2.9, 10.8);
    }
    if (key === "res") {
      g += rect(ox, oy + 10.6 * S, 7.3 * S, 2.4 * S, "#e6ede7", INK, 0.35); for (let i = 0; i < 22; i++) g += line(ox + (1.6 + i * 0.26) * S, oy + 10.7 * S, ox + (1.6 + i * 0.26) * S, oy + 12.9 * S, 0.3, "#8a8f8b"); g += text(ox + 3.6 * S, oy + 11.9 * S, "Terraza con pérgola", 2.5, "middle", { b: 1, halo: 1 });
      g += rect(ox, oy, 4.3 * S, 4.6 * S, "#dde1dd", INK, 0.3) + text(ox + 2.15 * S, oy + 2.2 * S, "Escalera y ascensor", 2.4, "middle", { b: 1 }) + text(ox + 2.15 * S, oy + 2.2 * S + 3.2, "N +" + n2(X.over), 2.2) + rect(ox + 5.2 * S, oy + 0.8 * S, 3 * S, 1.6 * S, "#fff", GRY, 0.2, "1.2 0.8") + text(ox + 6.7 * S, oy + 1.7 * S, "Tanque de agua", 2.1);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) g += rect(ox + (7.6 + c * 1.05) * S, oy + (5.2 + r * 1.8) * S, 1 * S, 1.65 * S, "#dfe7ec", GRY, 0.2); g += text(ox + 9.7 * S, oy + 9.2 * S, "Espacio para paneles solares", 2.1) + arrow(ox + 5.8 * S, oy + 3.4 * S, 0, 5 * S, "2%") + arrow(ox + 1.8 * S, oy + 5.4 * S, 0, 4 * S, "2%") + bj(0.35, 10.2) + bj(11.65, 12.6) + bj(7, 10.2);
    }
    if (key === "fund") {
      g += line(ox + 9 * S, oy + 0.2 * S, ox + 9 * S, oy + (H - 0.2) * S, 0.3) + text(ox + 9 * S + 1.4, oy + 1.7 * S, "Caballete", 2.1, "start"); [5.6, 10.7, 17.6].forEach(m => { g += arrow(ox + 7.6 * S, oy + m * S, -4.2 * S, 0, "8%") + arrow(ox + 10.4 * S, oy + m * S, 4.2 * S, 0, "8%"); });
      X.domes.forEach(d => g += `<circle cx="${ox + d[0] * S}" cy="${oy + d[1] * S}" r="${0.4 * S}" fill="#dfeef1" stroke="${INK}" stroke-width="0.25"/><circle cx="${ox + d[0] * S}" cy="${oy + d[1] * S}" r="${0.28 * S}" fill="none" stroke="${GLASS}" stroke-width="0.2"/>`);
      [0.35, 17.65].forEach(a => [0.6, 8, 16, 23].forEach(b => g += bj(a, b))); g += rect(ox - 0.15 * S, oy + H * S, (W + 0.3) * S, 0.9 * S, "#fff", INK, 0.3) + text(ox + 9 * S, oy + (H + 0.55) * S, "Alero, 0,90 m", 2.2);
    }
    const wd = X.wing ? X.wing.d : 0, yt = oy - wd * S; g += dimH(ox, S, yt - 5, wd ? [0, X.wing.x0, W] : [0, W], yt - 1, 2.6) + dimV(oy, S, ox - 5, wd ? [-wd, 0, H] : [0, H], ox - 1, 2.6); I.axes[0].forEach((a, i) => g += bubble(ox + a * S, yt - 11, String.fromCharCode(65 + i))); I.axes[1].forEach((a, i) => g += bubble(ox - 12, oy + a * S, String(i + 1)));
    return g;
  }

  /* ---------- implantación ---------- */
  function site(ox, oy, S) {   // oy = lindero de atrás
    const L = X.lot, dep = L.rear + H + L.front, x1 = ox + W * S, fy = oy + L.rear * S, by = fy + H * S, ly = oy + dep * S; let g = "";
    const nb = (x, y, w, h, t) => rect(x, y, w, h, "#eef0ee", "#b9c2bc", 0.15) + text(x + w / 2, y + h / 2, t, 2.3, "middle", { c: GRY, r: w < 24 ? -90 : 0 });
    g += nb(ox - 16, oy, 16, (L.rear + H) * S, "Predio vecino") + (X.wing ? rect(x1, oy - 9, 1.6 * S, dep * S + 9 + 1.6 * S, "#f4f1ea", "#b9c2bc", 0.15) + text(x1 + 0.8 * S, oy + 1.6 * S, "Andén", 2.3, "middle", { c: GRY, r: -90 }) + rect(x1 + 1.6 * S, oy - 9, 1.6 * S, dep * S + 9 + 3 * S, "#e2e4e2", "#b9c2bc", 0.15) + text(x1 + 2.5 * S, oy + 9 * S, "Carrera", 2.6, "middle", { b: 1, r: -90 }) : nb(x1, oy, 16, (L.rear + H) * S, "Predio vecino"));
    if (L.rear) g += nb(ox - 16, oy - 9, W * S + (X.wing ? 16 : 32), 9, "Predio vecino de atrás") + rect(ox, oy, W * S, L.rear * S, "#e6ede7", INK, 0.2) + text(ox + W * S / 2, oy + L.rear * S / 2, X.wing ? "" : `Patio de atrás, ${n2(W * L.rear)} m²`, 2.7, "middle", { b: 1 });
    if (X.wing) { const w = X.wing; g += text(ox + w.x0 / 2 * S, oy + w.d * S / 2, `Patio, ${n2(w.x0 * w.d)} m²`, 2.7, "middle", { b: 1 }) + rect(ox + w.x0 * S, oy, (w.x1 - w.x0) * S, w.d * S, "#dfe3df", INK, 0.5) + text(ox + (w.x0 + 3) * S, oy + w.d * S / 2 - 1, "Sube los 5 pisos", 2.6, "middle", { b: 1 }) + text(ox + (w.x0 + 3) * S, oy + w.d * S / 2 + 2.8, "Garaje abajo", 2.2); (I.entries2 || []).forEach(e => { const y = oy + (L.rear + e[0]) * S; g += `<path d="M${x1 + 0.2 * S} ${y} l3 -1.7 v3.4 Z" fill="${RED}"/>` + text(x1 + 0.95 * S, y + 4.4, e[1], 2.1, "middle", { c: RED, halo: 1 }); }); }
    if (L.front) g += rect(ox, by, W * S, L.front * S, "#e6ede7", INK, 0.2) + text(ox + W * S * 0.32, by + L.front * S / 2 + 1, `Antejardín, ${n2(W * L.front)} m²`, 2.5, "middle", { b: 1 });
    g += rect(ox, fy, W * S, H * S, "#dfe3df", INK, 0.5) + (X.wing ? line(ox + (X.wing.x0 + 0.1) * S, fy, x1 - 0.1 * S, fy, 1, "#dfe3df") : "");
    if (key === "edif") g += rect(ox + 2.6 * S, fy + 6.9 * S, 9.4 * S, 4.3 * S, "#eef1ee", INK, 0.2) + text(ox + 7.3 * S, fy + 9.1 * S, "Terraza en el piso 5", 2.3);
    if (key === "res") g += rect(ox, fy + 10.6 * S, 7.3 * S, 2.4 * S, "#eef1ee", INK, 0.2) + text(ox + 3.65 * S, fy + 11.9 * S, "Terraza del piso 4", 2.2);
    g += text(ox + W * S / 2, fy + H * S * 0.33, I.foot[0], 3.2, "middle", { b: 1 }) + text(ox + W * S / 2, fy + H * S * 0.33 + 4, I.foot[1], 2.5) + text(ox + W * S / 2, fy + H * S * 0.33 + 7.6, `Huella ${n2(W * H + (X.wing ? X.wing.d * (X.wing.x1 - X.wing.x0) : 0))} m²`, 2.5);
    g += `<rect x="${ox}" y="${oy}" width="${W * S}" height="${dep * S}" fill="none" stroke="${RED}" stroke-width="0.6" stroke-dasharray="4 1 0.8 1"/>`;
    g += rect(ox - 16, ly, W * S + 16 + (X.wing ? 1.6 * S : 16), 1.6 * S, "#f4f1ea", "#b9c2bc", 0.15) + text(ox - 14, ly + 1 * S, "Andén", 2.3, "start", { c: GRY }) + rect(ox - 16, ly + 1.6 * S, W * S + 16 + (X.wing ? 3.2 * S : 16), 1.4 * S, "#e2e4e2", "#b9c2bc", 0.15) + text(ox - 14, ly + 2.5 * S, "Calle", 2.6, "start", { b: 1 });
    (I.entries || []).forEach(e => { const x = ox + e[0] * S; g += `<path d="M${x} ${ly - 0.2 * S} l-1.7 3 h3.4 Z" fill="${RED}"/>` + text(x, ly + 0.95 * S + (e[2] || 0), e[1], 2.1, "middle", { c: RED, halo: 1 }); });
    const ys = uniq([0, L.rear, L.rear + H, dep]); g += dimV(oy, S, ox - 21, ys, ox - 16.5) + (ys.length > 2 ? dimV(oy, S, ox - 27, [0, dep], ox - 22, 2.6) : "") + dimH(ox, S, oy - (L.rear ? 14 : 5), [0, W], oy - (L.rear ? 10 : 1), 2.6) + (X.wing ? north(ox - 24, oy - 22) : north(x1 + 27, oy + 8));
    return g;
  }

  return { key, D, X, I, W, H, lvls, n1, n2, esc, line, rect, text, dimH, dimV, bubble, north, bar, tri, plan, elev, section, roof, site };
}
