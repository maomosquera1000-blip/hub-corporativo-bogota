// Dibuja las láminas del anteproyecto a escala (1 unidad del dibujo = 1 mm de papel). Uso: laminas.html?p=edif|fund|bar|res|rop
(function () {
  const key = new URLSearchParams(location.search).get("p") || "edif";
  const LOC = key === "bar" || key === "rop";
  const { D, X, I, W, H, lvls, n1, n2, line, text, bar, plan, elev, section, roof, site } = Plano(key);

  /* ---------- cuadros ---------- */
  const doorName = { d: "Abatible", c: "Corrediza", 2: "Doble hoja", e: "Ascensor", r: "Reja", o: "Vano libre" };
  function openingsTable() {
    const dc = {}, wc = {}; lvls.forEach(l => { D.levels[l].doors.forEach(d => { const [t, w] = window.planDoor(key, l, d); if (t === "x") return; const street = d[1] >= H - 1.03 || d[1] <= 0.01 || (key === "edif" && d[0] >= W), core = /:1\.25,4\.85|:2\.6,[56]\.[59]|:4\.3,5\.9|:1\.25,4\.6/.test(":" + d[0] + "," + d[1]) && (key === "edif" || key === "res"); const m = t === "e" ? "Acero" : t === "r" ? "Metálica" : t === "o" ? "Sin hoja" : core ? "Metálica, resistente al fuego" : street ? (t === "2" ? "Vidrio templado" : "Metálica") : "Madera"; const k = [key === "rop" && t === "o" ? "Cortina metálica" : doorName[t], w, key === "rop" && t === "o" ? "Metálica" : m].join("|"); dc[k] = (dc[k] || 0) + 1; }); [["front", "Calle"], ["rear", "Patio"], ["inner", "Terraza"], ["side", "Carrera"]].forEach(([s, nm]) => ((X[s] || {})[l] || []).forEach(a => { if (a[4] === "p" || a[4] === "r") return; const nmk = { v: "Ventana", vp: "Vidrio de piso a techo", g: "Portón", c: "Celosía con vidrio", a: "Ventana alta" }[a[4]]; const k = [nmk + ({ e: ", esmerilado hasta 2 m", E: ", esmerilado" }[a[5]] || ""), n2(a[1] - a[0]), n2(a[3] - a[2]), n2(a[2]), nm].join("|"); wc[k] = (wc[k] || 0) + 1; })); });
    const d = Object.entries(dc).sort((a, b) => b[1] - a[1]).map(([k, c], i) => { const p = k.split("|"); return `<tr><td>P${i + 1}</td><td>${p[0]}</td><td class="n">${p[0] === "Vano libre" ? n2(+p[1]) : n2(+p[1]) + (p[0] === "Cortina metálica" ? " × 2,70" : " × 2,10")}</td><td>${p[2]}</td><td class="n">${c}</td></tr>`; }).join("");
    const w = Object.entries(wc).map(([k, c], i) => { const p = k.split("|"); return `<tr><td>V${i + 1}</td><td>${p[0]}</td><td class="n">${p[1]} × ${p[2]}</td><td class="n">${p[3]}</td><td>${p[4]}</td><td class="n">${c}</td></tr>`; }).join("");
    return [`<h3>Puertas</h3><table><tr><th>Tipo</th><th>Clase</th><th class="n">Medida (m)</th><th>Material</th><th class="n">Cantidad</th></tr>${d}</table>`, `<h3>Ventanas y vidrios de fachada</h3><table><tr><th>Tipo</th><th>Clase</th><th class="n">Ancho × alto (m)</th><th class="n">Antepecho</th><th>Da a</th><th class="n">Cantidad</th></tr>${w}</table>`];
  }
  const areaTable = () => `<h3>Cuadro de áreas</h3><table><tr><th>Concepto</th><th class="n">m²</th></tr>${I.areas.map(r => `<tr${r[2] ? ' class="sum"' : ""}><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join("")}</table>`;
  const normTable = () => `<h3>Revisión de la norma</h3><table><tr><th>Tema</th><th>Qué pide</th><th>El proyecto</th><th>Estado</th></tr>${I.norm.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="${{ Cumple: "ok", Ajustar: "fix", Confirmar: "ask" }[r[3]]}">${r[3]}</td></tr>`).join("")}</table>`;

  /* ---------- hojas ---------- */
  const sheets = [];
  const add = (title, scale, draw, panels = "", note = "") => sheets.push({ title, scale, draw, panels, note });
  const panel = (x, y, w, html) => `<div class="panel" style="left:${x}mm;top:${y}mm;width:${w}mm">${html}</div>`;
  const roomTable = l => `<h3>Espacios</h3><table${D.levels[l].zones.length > 20 ? ' class="dense"' : ""}>${D.levels[l].zones.filter(z => !z.out).map(z => `<tr><td>${(I.names || {})[z.id] || z.short || z.name}</td><td class="n">${z.area}</td></tr>`).join("")}${(I.niche || []).map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]} m²</td></tr>`).join("")}<tr class="sum"><td>Total del piso</td><td class="n">${n1(W * H + (X.wing ? X.wing.d * (X.wing.x1 - X.wing.x0) : 0))} m²</td></tr></table>`;
  const topOf = S => Math.max(28, (293 - H * S) / 2 - 4);
  const cxOf = (w, S) => 12 + (326 - w * S) / 2;

  { const sc = key === "fund" ? 125 : 100, S = 1000 / sc, L = X.lot, dep = (L.rear + H + L.front) * S, px = 46 + W * S + 40; add("Implantación, áreas y norma", "1:" + sc, site(46, Math.max(30, (297 - dep) / 2 - 6), S) + bar(px, 278, S, 5), panel(px, 14, 334 - px, `<h3>Localización</h3><p>${I.where}</p>${areaTable()}<div style="height:3mm"></div>${normTable()}`)); }
  const garaje = X.wing ? X.wing.d : 0;
  lvls.forEach(l => { const sc = (I.scaleOf || {})[l] || I.scale, S = 1000 / sc, wd = garaje; add(I.levels ? I.levels[l] : "Planta del piso " + l, "1:" + sc, plan(l, sc === 100 ? 90 : cxOf(W, S) + 4, wd ? 34 + wd * S : topOf(S), S) + (X.reserve ? line(20, 276.5, 27, 276.5, 0.5, "#1f5a43", "2 1.2") + text(29, 277.3, "Espacio guardado para la segunda escalera", 2.3, "start", { c: "#1f5a43" }) : "") + bar(20, 283, S, 5), "", roomTable(l)); });
  if (!LOC) { const sc = X.wing ? 75 : I.scale, S = 1000 / sc; add("Planta de cubiertas", "1:" + sc, roof(cxOf(W, S) + 4, X.wing ? 34 + X.wing.d * S : topOf(S), S) + bar(20, 283, S, 5), "", `<h3>Cubierta</h3>${I.roof.map(t => `<p>${t}</p>`).join("")}`); }
  if (key === "fund") { const S = 10; add("Cortes", "1:100", section("x", I.cut.x, 66, 96, S) + text(20, 26, "Corte A, a lo largo", 4, "start", { b: 1 }) + section("y", I.cut.y, 90, 210, S) + text(20, 150, "Corte B, a lo ancho", 4, "start", { b: 1 }) + bar(20, 283, S, 5), "", `<h3>Alturas</h3>${I.heights.map(t => `<p>${t}</p>`).join("")}`); }
  else if (LOC) { const S = 1000 / 75; add("Cortes", "1:75", section("x", I.cut.x, 66, 110, S) + text(20, 32, "Corte A, a lo largo", 4, "start", { b: 1 }) + section("y", I.cut.y, 92, 232, S) + text(20, 152, "Corte B, a lo ancho", 4, "start", { b: 1 }) + bar(20, 283, S, 5), "", `<h3>Alturas</h3>${I.heights.map(t => `<p>${t}</p>`).join("")}`); }
  else {
    const S = 1000 / 75, h = `<h3>Alturas</h3>${I.heights.map(t => `<p>${t}</p>`).join("")}`, gy = key === "edif" ? 246 : 236;
    add("Corte A, de la calle al patio", "1:75", section("x", I.cut.x, 18 + X.lot.rear * S, gy, S) + bar(20, 283, S, 5), "", h);
    add("Corte B, de lado a lado", "1:75", section("y", I.cut.y, 88, gy, S) + bar(20, 283, S, 5), "", h);
    if (I.cut.x2) add("Corte C, por el garaje", "1:75", section("x", I.cut.x2, 18 + X.lot.rear * S, gy, S) + bar(20, 283, S, 5), "", h);
  }
  if (key === "fund" || LOC) { const S = LOC ? 1000 / 75 : 10, ox = LOC ? 100 : 74; add("Fachadas", LOC ? "1:75" : "1:100", elev("front", ox, LOC ? 160 : 104, S) + text(20, 28, "Fachada a la calle", 4, "start", { b: 1 }) + (key === "fund" ? elev("rear", ox, 218, S) + text(20, 146, "Fachada al patio", 4, "start", { b: 1 }) : "") + bar(20, 283, S, 5), "", `<h3>Materiales</h3>${I.materials.map(t => `<p>${t}</p>`).join("")}`); }
  else { const S = 1000 / 75, m = `<h3>Materiales</h3>${I.materials.map(t => `<p>${t}</p>`).join("")}`; add("Fachada a la calle", "1:75", elev("front", 86, 250, S) + bar(20, 283, S, 5), "", m); if (X.side) add("Fachada a la carrera", "1:75", elev("side", 44, 250, S) + bar(20, 283, S, 5), "", m); add("Fachada al patio", "1:75", elev("rear", 86, 250, S) + bar(20, 283, S, 5), "", m); }
  if (I.grow) { const S = 6.6, gy = 250, d = (n, x) => elev("front", x, gy, S, { bare: 1, grow: n }); add("Cómo crece después", "Sin escala", d(0, 30) + d(3, 134) + text(30 + 6 * S, gy + 8, "Hoy, cinco niveles", 3.6, "middle", { b: 1 }) + text(134 + 6 * S, gy + 8, "Después, hasta ocho", 3.6, "middle", { b: 1 }), panel(240, 20, 92, `<h3>Paso a paso</h3>${I.grow.map(r => `<p><b>${r[0]}.</b> ${r[1]}</p>`).join("")}<div style="height:4mm"></div><h3>Lo que se deja listo ahora</h3><ul>${I.ready.map(r => `<li>${r}</li>`).join("")}</ul><p>La altura máxima la define la norma de cada predio. Hay que revisarla antes de comprar.</p>`)); }
  { const t = openingsTable(); add("Puertas, ventanas y lista para radicar", "Sin escala", "", panel(14, 14, 152, t[0] + '<div style="height:4mm"></div>' + t[1]) + panel(176, 14, 156, `<h3>Qué se entrega en la curaduría</h3><ol>${window.RADICAR.map(r => `<li>${r}</li>`).join("")}</ol><h3>Qué debe cerrar el arquitecto</h3><ul>${I.todo.map(r => `<li>${r}</li>`).join("")}</ul><p>Base de esta lista: artículos 1 y 5 de la Resolución 462 de 2017, modificada por la Resolución 1025 de 2021.</p>`)); }

  const total = sheets.length;
  document.body.insertAdjacentHTML("beforeend", sheets.map((s, i) => `
    <section class="sheet"><div class="frame"></div><svg class="draw" viewBox="0 0 420 297" font-family="Archivo, Helvetica, Arial, sans-serif">${s.draw}</svg>${s.panels}
      <aside class="strip"><div><h1>${I.name}</h1><p>${I.use}</p><span class="lab">Predio</span>${I.lotText}</div>
      <div class="grow">${s.note || (s.panels ? `<h3>Cómo leer estas láminas</h3><p>Medidas en metros. En las plantas van a eje de muro y en los bordes al paramento.</p><p>Las cifras en rojo son las cotas. Las líneas verdes marcan por dónde pasan los cortes.</p><p>Imprimir en papel A3 al 100% para que la escala sea exacta.</p>` : "")}</div>
      <div><b>Anteproyecto</b><p>Sirve para presentar el proyecto y como base del arquitecto. No reemplaza los planos firmados que pide la curaduría.</p></div>
      <div class="sign"><span class="lab">Arquitecto, matrícula y firma</span></div><div class="sign"><span class="lab">Ingeniero estructural, matrícula y firma</span></div><div class="sign"><span class="lab">Propietario</span></div>
      <div><h2>${s.title}</h2><span class="lab">${/Sin/.test(s.scale) ? s.scale : "Escala " + s.scale} en A3. Diciembre de 2026</span></div><div class="num"><span>Lámina</span><b>${i + 1}/${total}</b></div></aside></section>`).join(""));
  document.title = "Planos: " + I.name;
  if (new URLSearchParams(location.search).get("guia")) { const S = 12 * (key === "fund" ? 1.4 : 1.6), hh = (X.over + 1.6) * S, ww = W * S + 60; document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ww} ${hh}" style="width:1280px;display:block;background:#fff">${elev("front", 30, hh - 0.7 * S, S, { bare: 1 })}</svg>`; }
})();
