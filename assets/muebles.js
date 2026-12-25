// Oficinas en esquina: cada mueble en metros desde la esquina de atrás a la izquierda del espacio
function mueblesOficinas(id, x, y, w, h, m) {
  const st = 'stroke="#18201c" stroke-opacity="0.50" fill="none" stroke-width="1.1"', fl = 'fill="#18201c" fill-opacity="0.09" stroke="#18201c" stroke-opacity="0.46" stroke-width="1.05"';
  const R = (a, b, c, d, k, r) => `<rect x="${x + a*m}" y="${y + b*m}" width="${c*m}" height="${d*m}" rx="${r === undefined ? 2 : r}" ${k ? fl : st} />`;
  const C = (a, b, r = 0.2, k) => `<circle cx="${x + a*m}" cy="${y + b*m}" r="${r*m}" ${k ? fl : st} />`;
  const T = (a, b, t, c) => `<text x="${x + a*m}" y="${y + b*m}" text-anchor="middle" font-size="6.4" font-family="Archivo, Helvetica, Arial, sans-serif" fill="${c || "#4d5852"}">${t}</text>`;
  const N = (a, b, c, d, col = "#18201c", k = 1.2, da = "") => `<line x1="${x + a*m}" y1="${y + b*m}" x2="${x + c*m}" y2="${y + d*m}" stroke="${col}" stroke-opacity="0.7" stroke-width="${k}"${da ? ` stroke-dasharray="${da}"` : ""} />`;
  const green = (a, b, c, d) => `<rect x="${x + a*m}" y="${y + b*m}" width="${c*m}" height="${d*m}" fill="#1f5a43" fill-opacity="0.16" stroke="#1f5a43" stroke-opacity="0.55" stroke-dasharray="3 2" />`;
  const giro = (a, b) => `<circle cx="${x + a*m}" cy="${y + b*m}" r="${0.75*m}" stroke="#9a3f25" stroke-opacity="0.65" fill="#9a3f25" fill-opacity="0.05" stroke-width="1.2" stroke-dasharray="4 3" />`;
  const wc = (a, b) => R(a, b, 0.42, 0.18, 1) + R(a + 0.03, b + 0.18, 0.36, 0.5, 1, 6), lav = (a, b) => R(a, b, 0.5, 0.4) + C(a + 0.25, b + 0.2, 0.12);
  const bano = (W) => wc(0.35, 0.22) + N(0.13, 0.2, 0.13, 1.0, "#9a3f25", 1.6) + lav(W - 0.58, 0.9) + giro(W / 2, 1.95);        // accesible, 4,85 m de fondo
  const pasillo = (a, b, c, d) => N(a, b, c, d, "#1f5a43", 1.3, "5 4");
  const silla4 = (a, b) => R(a - 0.35, b - 0.35, 0.7, 0.7, 1) + C(a - 0.58, b, 0.19) + C(a + 0.58, b, 0.19);
  // lavamanos clínico de 60 cm con pedal: el triángulo marca el pedal en el piso
  const lavPedal = (a, b, pared) => { const v = pared === "n", w = v ? 0.6 : 0.5, d = v ? 0.5 : 0.6, px = v ? a + 0.3 : pared === "w" ? a + 0.56 : a - 0.06, py = v ? b + 0.56 : b + 0.3; return R(a, b, w, d, 1) + C(a + w / 2, b + d / 2, 0.16) + R(px - 0.05, py - 0.05, 0.1, 0.1, 1, 1); };
  // sillón de examen: rectángulo con el espaldar marcado hacia n, s, e u w
  const sillon = (a, b, c, d, lado) => { const q = { n: [a, b + 0.72, a + c, b + 0.72], s: [a, b + d - 0.72, a + c, b + d - 0.72], w: [a + 0.72, b, a + 0.72, b + d], e: [a + c - 0.72, b, a + c - 0.72, b + d] }[lado]; return R(a, b, c, d, 1, 10) + N(q[0], q[1], q[2], q[3], "#5a625f", 1.2); };
  const oficina = (dx, W, H, up) => { const yb = up ? 1.0 : H - 1.62; return R(dx, yb, 1.6, 0.7, 1) + C(dx + 0.8, up ? yb - 0.27 : yb + 0.97, 0.22) + C(dx + 0.45, up ? yb + 0.95 : yb - 0.25) + C(dx + 1.15, up ? yb + 0.95 : yb - 0.25); };
  switch (id) {
    case "e1-cafe": {      // barra contra el muro de atrás, banca verde y mesas junto a los vidrios
      let g = R(0.9, 0.1, 3.3, 0.55, 1) + R(0.9, 1.55, 3.3, 0.65, 1) + R(1.2, 1.62, 0.8, 0.5) + R(2.6, 1.62, 1.2, 0.5) + T(2.55, 1.25, "Barra");
      g += green(7.75, 1.2, 0.5, 2.8); [1.6, 2.6, 3.55].forEach(b => g += R(6.95, b - 0.3, 0.6, 0.6, 1) + C(6.65, b, 0.19));
      [[5.2, 1.5], [5.2, 2.6]].forEach(q => g += silla4(q[0], q[1]));
      g += R(0.6, 3.4, 0.7, 0.7, 1) + C(1.53, 3.75, 0.19) + C(0.95, 3.17, 0.19) + R(4.75, 3.82, 1.75, 0.3, 1); [5.05, 5.62, 6.19].forEach(a => g += C(a, 3.58, 0.17));
      return g; }
    case "e1-aseo": return R(0.12, 0.15, 0.55, 0.5) + R(0.1, 0.95, 0.28, 0.95, 1) + R(1.05, 0.12, 0.42, 0.9, 1);
    case "e1-bano": return wc(0.25, 0.12) + N(0.13, 0.15, 0.13, 0.95, "#9a3f25", 1.6) + lav(1.95, 0.12) + giro(1.42, 1.12);
    case "e1-rec": { let g = R(0.16, 0.2, 0.08, 3.6, 1) + R(2.2, 1.2, 0.5, 1.72, 1, 10) + C(3.15, 2.0, 0.22); for (let i = 0; i < 3; i++) g += R(0.32 + i * 0.93, 0.45, 0.13, 0.75, 1); return g + T(0.62, 3.1, "Directorio") + pasillo(1.6, 3.9, 1.6, 1.3); }
    case "e1-vest": return pasillo(1.25, 0.9, 1.25, 1.9) + pasillo(3.4, 0.5, 1.8, 1.5);
    case "e1-paso": return pasillo(0.3, 1.05, 3.1, 1.05);
    case "e1-resid": { let g = ""; for (let c = 0; c < 3; c++) g += R(0.15 + c * 0.53, 0.12, 0.45, 0.5); return g + `<rect x="${x + 0.12*m}" y="${y + 0.85*m}" width="${0.75*m}" height="${0.9*m}" fill="#9a3f25" fill-opacity="0.12" stroke="#9a3f25" stroke-opacity="0.6" stroke-dasharray="3 2" />`; }
    case "e1-tec": return R(0.12, 1.75, 1.6, 0.4, 1) + C(0.38, 1.32, 0.25) + C(1.55, 1.32, 0.18);
    case "e1-bici": { let g = ""; for (let i = 0; i < 6; i++) { const b = 0.45 + i * 0.6; g += N(1.85, b, 3.0, b, "#18201c", 2) + C(2.05, b, 0.17) + C(2.75, b, 0.17); } return g + pasillo(0.85, 4.5, 0.85, 0.4); }
    case "e1-moto": { let g = ""; [0.45, 1.5].forEach(b => g += `<rect x="${x + 0.12*m}" y="${y + b*m}" width="${2.5*m}" height="${1.0*m}" fill="none" stroke="#18201c" stroke-opacity="0.5" stroke-dasharray="4 3" />` + R(0.4, b + 0.33, 1.9, 0.34, 1, 6)); return g + pasillo(0.4, 4.3, 2.4, 3.65); }
    case "e1-garaje": {    // entra por la derecha (carrera); el accesible queda junto al edificio
      const car = (a, b) => R(a, b, 4.25, 1.85, 1, 9) + R(a + 0.85, b + 0.15, 2.4, 1.55, 0, 5); let g = car(0.95, 0.42) + car(0.95, 2.82) + T(3.1, 1.42, "Camioneta") + T(3.1, 3.82, "Accesible");
      g += N(0.2, 2.55, 5.8, 2.55, "#9aa3a0", 1.5) + `<rect x="${x + 0.25*m}" y="${y + 4.95*m}" width="${5.4*m}" height="${1.25*m}" fill="#d4933b" fill-opacity="0.14" stroke="#9a3f25" stroke-opacity="0.55" stroke-dasharray="4 3" />`; for (let i = 0; i < 12; i++) g += N(0.35 + i * 0.44, 6.1, 0.6 + i * 0.44, 5.05, "#9a3f25", 1);
      return g; }
    case "e1-patio": return green(0.3, 0.3, 5.0, 0.9) + green(0.3, 1.2, 0.9, 4.2) + C(3.4, 3.2, 0.95) + C(3.4, 3.2, 0.12, 1) + R(1.6, 5.1, 1.6, 0.42, 1);
    case "e2-rec": { let g = R(1.75, 1.22, 2.3, 0.5, 1, 6) + C(2.5, 2.15) + C(3.4, 2.15); [6.68, 7.18, 7.68, 8.18].forEach(a => g += R(a, 2.0, 0.46, 0.46, 0, 4)); [0.45, 1.0, 1.55].forEach(b => g += R(8.78, b, 0.46, 0.46, 0, 4)); return g + pasillo(0.3, 0.72, 8.3, 0.72); }
    // consultorios: sillón eléctrico, lavamanos de pedal, mueble cerrado, carro auxiliar, banco, escritorio y dos poltronas
    case "e2-c1": return sillon(0.8, 1.6, 0.68, 1.85, "s") + lavPedal(0.16, 0.75, "w") + R(0.16, 0.08, 1.6, 0.45, 1) + R(0.17, 1.55, 0.4, 0.45, 0, 3) + C(0.45, 2.4, 0.17, 1) + N(1.92, 1.5, 1.92, 3.62, "#5f9aa8", 2.4) + R(2.2, 1.95, 1.5, 0.65, 1, 14) + C(2.95, 3.05, 0.25) + C(2.55, 1.6, 0.25) + C(3.35, 1.6, 0.25);
    case "e2-c2": return sillon(0.74, 1.6, 0.68, 1.85, "s") + lavPedal(0.08, 0.75, "w") + R(0.08, 0.08, 1.4, 0.45, 1) + R(0.1, 1.55, 0.4, 0.45, 0, 3) + C(0.42, 2.4, 0.17, 1) + N(1.56, 1.2, 1.56, 2.75, "#5f9aa8", 2.4) + R(1.68, 1.95, 1.35, 0.65, 1, 14) + C(2.4, 3.05, 0.25) + C(2, 1.6, 0.25) + C(2.75, 1.6, 0.25);
    case "e2-c3": return sillon(2.62, 1.6, 0.68, 1.85, "s") + lavPedal(2.55, 0.08, "n") + R(3.22, 0.08, 0.72, 0.45, 1) + R(3.54, 0.95, 0.4, 0.45, 0, 3) + C(3.65, 2.4, 0.17, 1) + N(2.45, 1.2, 2.45, 2.75, "#5f9aa8", 2.4) + R(0.78, 1.95, 1.5, 0.65, 1, 14) + C(1.5, 3.05, 0.25) + C(1.15, 1.6, 0.25) + C(1.9, 1.6, 0.25);
    case "e2-c4": return sillon(1.68, 2, 0.68, 1.85, "n") + lavPedal(0.08, 3.3, "w") + R(0.08, 2.6, 0.45, 0.65, 1) + R(2.19, 1.4, 0.4, 0.45, 0, 3) + C(1.35, 3.1, 0.17, 1) + R(0.15, 1.05, 1.5, 0.65, 1, 14) + C(0.9, 0.62, 0.25) + C(0.45, 2.05, 0.25) + C(1.2, 2.05, 0.25);
    case "e2-c5": return sillon(0.35, 0.16, 1.85, 0.68, "w") + lavPedal(2.24, 1.05, "e") + R(2.27, 0.16, 0.45, 0.86, 1) + R(0.16, 1.4, 0.45, 0.4, 0, 3) + C(1.3, 1.25, 0.17, 1) + N(0.12, 2, 1.65, 2, "#5f9aa8", 2.4) + R(0.6, 2.75, 1.5, 0.65, 1, 14) + C(1.35, 2.4, 0.25) + C(0.95, 3.75, 0.25) + C(1.7, 3.75, 0.25);
    case "e2-c6": return sillon(1, 0.16, 1.85, 0.68, "e") + lavPedal(0.08, 1.05, "w") + R(0.08, 0.16, 0.45, 0.86, 1) + R(2.59, 1.4, 0.45, 0.4, 0, 3) + C(1.9, 1.25, 0.17, 1) + N(1.55, 2, 3.08, 2, "#5f9aa8", 2.4) + R(1.1, 2.75, 1.5, 0.65, 1, 14) + C(1.85, 2.4, 0.25) + C(1.5, 3.75, 0.25) + C(2.25, 3.75, 0.25);
    case "e2-aseo": case "e3-aseo": case "e4-aseo": case "e5-aseo": return R(0.16, 0.12, 0.45, 0.45) + R(0.16, 0.75, 0.55, 0.4, 1);
    case "e2-dep": case "e3-dep": case "e4-dep": case "e5-dep": return R(1.0, 0.1, 0.85, 0.35, 1) + R(1.5, 0.55, 0.35, 0.65, 1);
    case "e2-pas": case "e3-pas": case "e4-pas": case "e5-pas": return pasillo(0.68, 4.5, 0.68, 0.3);
    case "e2-pgir_": { let g = R(0.15, 3.0, 0.5, 0.5); for (let i = 0; i < 4; i++) g += R(0.15, 0.25 + i * 0.52, 0.42, 0.42); return g + R(0.78, 0.25, 0.34, 1.6, 1); }
    case "e2-bpmr": case "e2-bh": return bano(1.8);
    case "e3-bpmr": case "e5-bano": return wc(0.25, 0.15) + N(0.13, 0.15, 0.13, 0.95, "#9a3f25", 1.6) + lav(1.15, 0.15) + giro(0.9, 1.27);
    case "e4-bh": return bano(1.8) + R(0.12, 3.0, 1.0, 1.1) + T(0.62, 3.6, "Ducha");
    case "e4-coc":   // abierta al paso
      return R(0.12, 0.15, 1.5, 0.55, 1) + R(0.9, 0.22, 0.5, 0.4) + R(0.12, 0.8, 0.55, 0.6);
    case "e4-bh_": return `<rect x="${x + 0.95*m}" y="${y + 0.2*m}" width="${0.98*m}" height="${1.1*m}" fill="#5d9bab" fill-opacity="0.12" stroke="#5d9bab" stroke-width="1.2" stroke-dasharray="4 3" />` + giro(1.0, 1.55) + T(1.45, 0.8, "Ducha");
    case "e4-bm": return wc(0.25, 0.12) + lav(1.18, 0.12);
    case "e3-bh": case "e5-bh": {   // dos cabinas al fondo y mesón de pared a pared con dos lavamanos
      let g = wc(0.27, 0.14) + wc(1.11, 0.14) + N(0.9, 0.12, 0.9, 1.42) + R(0.06, 2.24, 1.68, 0.45) + C(0.5, 2.46, 0.14) + C(1.3, 2.46, 0.14) + N(0.12, 2.68, 1.68, 2.68, "#5f9aa8", 2.4);
      [[0.06, 0.18], [0.78, 1.02], [1.62, 1.74]].forEach(q => g += N(q[0], 1.42, q[1], 1.42)); return g; }
    case "e3-bm": case "e5-bm": {   // dos cabinas al fondo y mesón de 2,40 m con tres lavamanos
      let g = wc(0.27, 0.16) + wc(1.11, 0.16) + N(0.9, 0.12, 0.9, 1.55) + R(0.06, 2.0, 0.48, 2.4) + [2.4, 3.2, 4.0].map(b => C(0.3, b, 0.14)).join("") + N(0.08, 2.05, 0.08, 4.35, "#5f9aa8", 2.4);
      [[0.06, 0.18], [0.78, 1.02], [1.62, 1.74]].forEach(q => g += N(q[0], 1.55, q[1], 1.55)); return g; }
    case "e2-vest": case "e3-vest": case "e4-vest": case "e5-vest": { const b = h / m; return `<rect x="${x + 0.15*m}" y="${y + (b - 0.95)*m}" width="${1.2*m}" height="${0.8*m}" fill="#1f5a43" fill-opacity="0.08" stroke="#1f5a43" stroke-opacity="0.6" stroke-dasharray="3 2" />` + pasillo(2.4, b - 1.0, 1.3, 0.4); }
    case "e3-open": { let g = ""; [0.95, 4.05, 7.15].forEach(a => { g += R(a + 0.45, 0.35, 1.2, 3.2, 1); for (let i = 0; i < 4; i++) g += C(a + 0.2, 0.75 + i * 0.8, 0.2) + C(a + 1.9, 0.75 + i * 0.8, 0.2); }); return g; }
    case "e3-lob": { let g = R(3.12, 0.1, 0.72, 0.5, 1); [6.78, 7.14, 8.52, 8.88].forEach(a => g += R(a, 0.1, 0.34, 0.45)); return g + pasillo(0.3, 1.25, 8.9, 1.25); }
    case "e3-sala": { let g = R(0.95, 1.1, 0.95, 2.1, 1, 4) + R(0.06, 1.3, 0.06, 1.5, 1) + R(0.95, 0.17, 1.0, 0.08, 1); for (let i = 0; i < 3; i++) g += C(0.68, 1.45 + i * 0.7) + C(2.17, 1.45 + i * 0.7); return g; }
    case "e3-sala2": case "e3-sala3": { const c = id === "e3-sala2" ? 1.4 : 1.7; let g = R(c - 0.5, 1.0, 1.0, 2.2, 1, 4) + R(c - 0.55, 0.17, 1.1, 0.08, 1); for (let i = 0; i < 3; i++) g += C(c - 0.75, 1.4 + i * 0.7) + C(c + 0.75, 1.4 + i * 0.7); return g; }
    case "e3-pods": { let g = ""; for (let i = 0; i < 4; i++) { const b = 0.08 + i * 1.06; if (i) g += N(0, b, 2.14, b, "#18201c", 2.2); g += R(0.2, b + 0.1, 0.5, 0.78, 1) + C(1.0, b + 0.49, 0.2); } return g; }
    case "e4-of1": case "e4-hq": {   // gerencia: un solo escritorio de 2,00 × 0,90 m, su silla y dos al frente
      const a = id === "e4-hq" ? 1.2 : 1.45; return R(a, 1.5, 0.9, 2.0, 1) + C(a - 0.38, 2.5, 0.27) + R(a + 1.25, 1.72, 0.56, 0.56, 0, 5) + R(a + 1.25, 2.72, 0.56, 0.56, 0, 5); }
    case "e4-of3": case "e4-of4": {   // equipo: tres escritorios de 1,20 × 0,60 m contra cada muro
      const b = id === "e4-of3" ? [0.16, 2.23] : [0.07, 2.34]; let g = ""; for (let i = 0; i < 3; i++) g += R(b[0], 0.18 + i * 1.2, 0.6, 1.2, 1) + R(b[1], 0.18 + i * 1.2, 0.6, 1.2, 1) + C(b[0] + 0.78, 0.78 + i * 1.2, 0.22) + C(b[1] - 0.18, 0.78 + i * 1.2, 0.22) + R(b[0] + 0.1, 0.5 + i * 1.2, 0.06, 0.56, 1) + R(b[1] + 0.44, 0.5 + i * 1.2, 0.06, 0.56, 1); return g; }
    case "e4-of2": { let g = R(0.85, 0.7, 1.0, 3.0, 1, 4); for (let i = 0; i < 3; i++) g += C(0.62, 1.2 + i, 0.21) + C(2.08, 1.2 + i, 0.21); return g; }
    case "e4-sala": { let g = R(1.5, 0.95, 1.25, 2.7, 1, 26) + R(0.07, 1.4, 0.08, 1.9, 1); for (let i = 0; i < 4; i++) g += C(1.22, 1.4 + i * 0.6, 0.21) + C(3.03, 1.4 + i * 0.6, 0.21); return g + C(2.12, 0.68, 0.21) + C(2.12, 3.92, 0.21); }
    case "e4-corr": return pasillo(0.3, 1.0, 8.2, 1.0) + R(8.6, 0.3, 0.6, 0.6, 0, 4) + R(8.6, 1.15, 0.6, 0.6, 0, 4);
    case "e4-ante": return pasillo(0.5, 1.8, 0.5, 0.35);
    case "e5-salon": {     // banca bajo el letrero con dos mesas para dos, dos mesas para dos junto al patio y dos mesas de cuatro
      let g = R(5.28, 0.12, 0.55, 1.95, 1, 4); [0.22, 1.28].forEach(b => g += R(4.57, b, 0.68, 0.68, 1) + R(4.1, b + 0.13, 0.42, 0.42, 0, 4));
      [0.6, 2.55].forEach(b => g += R(0.28, b, 0.68, 0.7, 1) + R(0.41, b - 0.46, 0.42, 0.42, 0, 4) + R(0.41, b + 0.74, 0.42, 0.42, 0, 4));
      const mesa = (a, b) => R(a, b, 0.75, 0.75, 1) + R(a - 0.46, b + 0.16, 0.42, 0.42, 0, 4) + R(a + 0.79, b + 0.16, 0.42, 0.42, 0, 4) + R(a + 0.16, b - 0.46, 0.42, 0.42, 0, 4) + R(a + 0.16, b + 0.79, 0.42, 0.42, 0, 4);
      return g + mesa(2.2, 0.7) + mesa(4.57, 2.68); }
    case "e5-jar": { let g = ""; [0.42, 1.3, 2.15, 3.85, 4.7, 5.58].forEach((a, i) => g += `<circle cx="${x + a*m}" cy="${y + 0.52*m}" r="${0.23 * m}" fill="#1f5a43" fill-opacity="0.16" stroke="#1f5a43" stroke-opacity="0.55" />`); return g; }
    case "e5-hall": { let g = pasillo(0.3, 0.75, 6.2, 0.75); [5.75, 8.25].forEach(a => g += silla4(a, 1.5)); return g; }
    case "e5-bar": { let g = R(0.15, 0.15, 0.55, 3.9, 1) + R(1.75, 0.25, 0.65, 3.8, 1); return g; }
    case "e5-perg": { let g = ""; [0, 1, 2, 3, 4].forEach(i => g += C(0.28, 0.4 + i * 0.68, 0.19)); g += R(1.95, 1.0, 1.9, 0.68, 1, 6) + R(1.95, 3.0, 1.9, 0.68, 1, 6) + R(4.05, 1.99, 0.65, 0.7, 1, 6) + R(2.2, 2.06, 1.3, 0.56) + N(1.05, 0.15, 1.05, 3.6, "#1f5a43", 1.3, "5 4") + N(1.05, 0.5, 4.3, 0.5, "#1f5a43", 1.3, "5 4"); g += `<circle cx="${x + 2.85*m}" cy="${y + 2.34*m}" r="${0.22*m}" stroke="#9a3f25" stroke-width="1.3" fill="#9a3f25" fill-opacity="0.12" />`; return g + green(0.05, 3.7, 4.75, 0.45) + N(0, 4.24, 4.8, 4.24, "#5f9aa8", 3) + N(2.7, 0, 4.8, 0, "#5f9aa8", 3); }
    case "e5-mir": {       // banca contra la jardinera con tres mesas para dos y otras dos mesas para dos junto al vidrio
      let g = R(0.12, 3.14, 3.72, 0.52, 1, 4); [0.72, 1.98, 3.24].forEach(a => g += R(a - 0.35, 2.4, 0.7, 0.7, 1) + R(a - 0.21, 1.94, 0.42, 0.42, 0, 4));
      [0.58, 2.66].forEach(a => g += R(a, 0.2, 0.7, 0.7, 1) + R(a - 0.46, 0.34, 0.42, 0.42, 0, 4) + R(a + 0.74, 0.34, 0.42, 0.42, 0, 4));
      return g + green(0, 3.7, 4.45, 0.45) + green(3.95, 0.05, 0.5, 3.65) + N(0, 4.24, 4.54, 4.24, "#5f9aa8", 3) + N(4.54, 0, 4.54, 4.24, "#5f9aa8", 3) + N(0, 0, 4.54, 0, "#5f9aa8", 3); }
    case "e5-bod": return R(0.12, 0.2, 2.45, 0.6, 1) + R(0.35, 0.28, 0.6, 0.42) + R(1.7, 0.25, 0.6, 0.5) + R(0.12, 0.8, 0.6, 1.5, 1) + R(2.05, 1.6, 0.55, 2.2, 1);
  }
  return null;
}

// Muebles y aparatos de cada espacio, a escala. Lo usan la página y las láminas.
function drawRoomFurniture(id, x, y, w, h, wM, hM) {
  const st = 'stroke="#18201c" stroke-opacity="0.50" fill="none" stroke-width="1.1"';
  const fl = 'fill="#18201c" fill-opacity="0.09" stroke="#18201c" stroke-opacity="0.46" stroke-width="1.05"';

  const ofi = id[0] === "e" && mueblesOficinas(id, x, y, w, h, w / wM);
  if (ofi) return ofi;

  if (/^r3-a-(coc|sala|alc1|alc2|bano)$/.test(id)) {
    let g = "";
    const pm = w / wM, R = (rx, ry, rw, rh, kind, r) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="${r || 2}" ${kind === "f" ? fl : st} />`;
    const C = (cx, cy, r) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${st} />`;
    const T = (tx, ty, t) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${t}</text>`;
    if (id === "r3-a-coc") {            // 3,20 × 2,20 m: cocina en L + península-barra hacia la sala
      g += R(0.15, 0.06, 1.75, 0.6, "f") + R(0.15, 0.66, 0.6, 1.5, "f") + R(0.75, 1.65, 1.15, 0.5, "f");
      g += R(0.25, 0.75, 0.4, 0.55) + T(1.0, 0.42, "Cocina") + T(1.25, 1.55, "Barra");
    } else if (id === "r3-a-sala") {    // 3,20 × 4,40 m: butacos de barra, comedor redondo, sala; corrediza de vidrio al estudio
      g += C(0.9, 0.3, 0.17) + C(1.5, 0.3, 0.17);
      g += C(2.1, 1.25, 0.5) + C(1.45, 1.25, 0.15) + C(2.75, 1.25, 0.15) + C(2.1, 0.62, 0.15) + C(2.1, 1.88, 0.15);
      g += R(0.16, 2.3, 0.85, 1.95, "f", 4) + R(1.35, 2.95, 0.7, 0.8, "s", 3) + C(2.65, 3.85, 0.3);
      g += `<line x1="${x + w - 1.5}" y1="${y + 1.0*pm}" x2="${x + w - 1.5}" y2="${y + 3.4*pm}" stroke="#5f9aa8" stroke-width="3.2" stroke-dasharray="7 3" />`;
    } else if (id === "r3-a-alc1") {    // 2,90 × 4,60 m: estudio / huéspedes
      g += R(1.95, 0.05, 0.9, 0.6, "f") + R(2.0, 1.25, 0.8, 2.0, "f", 4) + R(0.55, 3.94, 1.7, 0.5, "f") + C(1.4, 3.54, 0.22);
      g += `<line x1="${x + 1.5}" y1="${y + 1.2*pm}" x2="${x + 1.5}" y2="${y + 3.6*pm}" stroke="#5f9aa8" stroke-width="3.2" stroke-dasharray="7 3" />`;
      g += T(2.4, 3.45, "Sofá cama");
    } else if (id === "r3-a-alc2") {    // 2,90 × 4,60 m: cabecero contra el muro izquierdo, clóset de nogal a la derecha de la puerta, butaca junto a la ventana
      g += R(2.24, 0.1, 0.6, 1.6, "f") + R(0.06, 1.8, 2.0, 1.6, "s", 4) + R(0.06, 1.75, 0.12, 1.7, "f", 2);
      g += R(0.07, 1.3, 0.4, 0.4, "s") + R(0.07, 3.5, 0.4, 0.4, "s") + C(2.45, 4.1, 0.3) + T(1.1, 2.7, "Cama") + T(2.6, 1.0, "Clóset");
    } else if (id === "r3-a-bano") {    // 2,00 × 2,00 m: mueble flotante y sanitario suspendido al norte, ducha a ras al fondo con vidrio fijo
      g += R(0.15, 0.07, 0.85, 0.48, "f") + R(1.1, 0.07, 0.4, 0.55, "s", 6);
      g += `<line x1="${x + 1.1*pm}" y1="${y + 0.7*pm}" x2="${x + 1.1*pm}" y2="${y + 1.65*pm}" stroke="#5f9aa8" stroke-width="2.6" />`;
      g += `<line x1="${x + 1.85*pm}" y1="${y + 0.95*pm}" x2="${x + 1.85*pm}" y2="${y + 1.75*pm}" stroke="#18201c" stroke-opacity="0.45" stroke-width="1.5" />`;
      g += T(1.5, 1.95, "Ducha a ras");
    }
    return g;
  }

  if (/^r4-(ppal|vest|bano|bano2|alc2|alc3|coc|sala)$/.test(id)) {
    let g = "";
    const pm = w / wM, R = (rx, ry, rw, rh, kind, r) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="${r || 2}" ${kind === "f" ? fl : st} />`;
    const C = (cx, cy, r) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${st} />`;
    const T = (tx, ty, t) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${t}</text>`;
    if (id === "r4-ppal") {
      g += R(2.55, 1.3, 2.0, 1.8, "f", 4);                       // cama king (cabecera contra el muro derecho)
      g += R(4.08, 1.45, 0.4, 0.6, "s", 3) + R(4.08, 2.25, 0.4, 0.6, "s", 3);   // almohadas
      g += R(4.09, 0.75, 0.45, 0.45, "s") + R(4.09, 3.2, 0.45, 0.45, "s");      // mesas de noche
      g += R(0.35, 0.35, 0.8, 0.8, "s", 8);                      // sillón de lectura junto al ventanal
      g += R(0.1, 1.6, 0.4, 1.7, "f");                           // mueble de TV
      g += T(3.7, 3.95, "Cama king");
    } else if (id === "r4-vest") {
      g += R(0.05, 0.1, 0.6, 1.8, "f") + R(2.74, 0.1, 0.6, 1.8, "f");          // clósets a los dos lados
      for (let i = 0; i < 6; i++) { g += `<line x1="${x + 0.12*pm}" y1="${y + (0.25 + i*0.28)*pm}" x2="${x + 0.58*pm}" y2="${y + (0.25 + i*0.28)*pm}" stroke="#18201c" stroke-opacity="0.3" />`; g += `<line x1="${x + 2.81*pm}" y1="${y + (0.25 + i*0.28)*pm}" x2="${x + 3.27*pm}" y2="${y + (0.25 + i*0.28)*pm}" stroke="#18201c" stroke-opacity="0.3" />`; }
      g += C(1.75, 0.8, 0.22);                                     // puf central
    } else if (id === "r4-bano") {
      g += R(0.08, 1.45, 1.4, 0.5, "f") + C(0.45, 1.7, 0.15) + C(1.1, 1.7, 0.15);   // doble lavamanos
      g += R(0.1, 0.1, 0.42, 0.65, "s", 6);                       // sanitario
      g += R(2.36, 0.08, 0.98, 1.84, "f");                         // ducha 1,20 m con vidrio
      g += `<line x1="${x + 2.36*pm}" y1="${y + 0.08*pm}" x2="${x + 3.34*pm}" y2="${y + 1.92*pm}" stroke="#18201c" stroke-opacity="0.3" />`;
      g += T(2.85, 1.05, "Ducha");
    } else if (id === "r4-bano2") {
      g += R(1.0, 0.06, 0.6, 0.45, "s", 4) + R(1.85, 0.08, 0.42, 0.62, "s", 6);
      g += R(2.42, 0.08, 0.92, 1.44, "f");
      g += `<line x1="${x + 2.42*pm}" y1="${y + 0.08*pm}" x2="${x + 3.34*pm}" y2="${y + 1.52*pm}" stroke="#18201c" stroke-opacity="0.3" />`;
    } else if (id === "r4-alc2") {
      g += R(2.54, 0.65, 2.0, 1.6, "f", 4) + R(4.09, 0.78, 0.38, 0.6, "s", 3) + R(4.09, 1.52, 0.38, 0.6, "s", 3);   // cama queen
      g += R(1.3, 0.05, 1.2, 0.55, "f");                           // clóset
      g += R(0.1, 1.55, 0.55, 1.1, "s");                           // escritorio
    } else if (id === "r4-alc3") {
      g += R(0.07, 0.75, 1.9, 1.4, "f", 4) + R(0.12, 0.85, 0.38, 0.55, "s", 3) + R(0.12, 1.5, 0.38, 0.55, "s", 3);   // cama doble
      g += R(2.33, 2.3, 0.6, 2.2, "f");                            // clóset
      g += R(2.0, 0.16, 0.9, 0.55, "s");                           // escritorio a la ventana
    } else if (id === "r4-coc") {
      g += R(0.16, 0.1, 0.7, 0.7, "s") + T(0.51, 0.5, "Nevera");       // nevera
      g += R(0.16, 0.85, 0.6, 2.98, "f");                           // mesón lateral (horno, inducción, lavaplatos)
      g += R(0.16, 3.83, 1.9, 0.5, "f");                           // mesón hacia la terraza
      g += R(0.26, 1.3, 0.4, 0.5, "s", 3);                          // lavaplatos
      for (let i = 0; i < 4; i++) g += C(0.34 + (i % 2) * 0.25, 2.35 + Math.floor(i / 2) * 0.27, 0.09);   // inducción
      g += R(1.66, 1.1, 0.9, 2.0, "f") + T(2.11, 2.15, "Isla");     // isla
      for (let i = 0; i < 3; i++) g += C(2.78, 1.45 + i * 0.65, 0.18);   // butacos
    } else if (id === "r4-sala") {
      g += R(0.95, 0.7, 1.8, 0.9, "f", 3);                        // comedor 6 puestos
      [[1.25, 0.48], [1.85, 0.48], [2.45, 0.48], [1.25, 1.82], [1.85, 1.82], [2.45, 1.82]].forEach(([cx, cy]) => g += C(cx, cy, 0.17));
      g += R(1.9, 2.25, 2.2, 0.85, "s", 6);                         // sofá mirando a la terraza
      g += R(2.5, 3.35, 1.0, 0.45, "f", 3);                          // mesa de centro
      g += C(3.85, 1.3, 0.35);                                      // poltrona
    }
    return g;
  }
  const pm = (wM && wM > 0) ? (w / wM) : Math.min(w, h) / 3;
  let g = "";

  if (id.endsWith("-core")) {

    // Tramos y descansos libres: oficinas 1,20 m; casa y renta 0,93 m (en el piso 1 da la vuelta con un escalón al fondo).
    const off = id[0] === "e", fw = (off ? 1.2 : 0.93) * pm, r1 = id === "r1-core", tr = r1 ? 9 : 8, y0c = y + 0.15 * pm, y1c = y + h - 0.06 * pm;
    const sx = x + (off ? 0.06 : 0.15) * pm, sw = (off ? 2.45 : 2.35) * pm, run = 0.28 * pm, land = (y1c - y0c - tr * run) / 2, ya = y0c + land, yb = ya + tr * run;
    const L = (x1, y1, x2, y2, o, k) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#18201c" stroke-opacity="${o || 0.42}" stroke-width="${k || 1}" />`;
    for (let i = 0; i <= tr; i++) g += L(sx, ya + i * run, sx + fw, ya + i * run) + L(sx + sw - fw, ya + i * run, sx + sw, ya + i * run);
    g += L(sx + fw, ya, sx + fw, yb, 0.6, 1.2) + L(sx + sw - fw, ya, sx + sw - fw, yb, 0.6, 1.2);
    if (r1) g += L(sx + fw + 0.1 * pm, y0c, sx + fw + 0.1 * pm, ya) + L(sx + fw + 0.38 * pm, y0c, sx + fw + 0.38 * pm, ya) + L(sx + fw, ya, sx + sw - fw, ya, 0.6, 1.2);
    g += `<text x="${sx + (r1 ? fw / 2 : sw / 2)}" y="${y0c + land / 2 + 3}" text-anchor="middle" font-size="7.2" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Escalera</text>`;
    const baja = id === "e5-core" || id === "r4-core", ax = baja ? sx + sw - fw / 2 : sx + fw / 2;   // en el último piso solo se baja
    g += `<path d="M${ax} ${yb} V${ya + 6}" stroke="#1f5a43" stroke-opacity="0.8" stroke-width="1.2" fill="none" /><polygon points="${ax},${ya + 2} ${ax - 3.5},${ya + 9} ${ax + 3.5},${ya + 9}" fill="#1f5a43" fill-opacity="0.8" /><text x="${ax + 5}" y="${yb - 4}" font-size="6.4" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#1f5a43">${baja ? "Baja" : "Sube"}</text>`;
    const ex = x + 2.58 * pm, ew = 1.66 * pm, eh = Math.min(h - 22, 2.6 * pm);
    const ey = y + h - eh - 4;
    g += `<rect x="${ex}" y="${y+5}" width="${ew}" height="${ey - y - 9}" stroke="#18201c" stroke-opacity="0.22" fill="none" stroke-dasharray="2 3" />`;
    g += `<text x="${ex+ew/2}" y="${y + (ey - y) / 2 + 3}" text-anchor="middle" font-size="6.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Ductos</text>`;
    g += `<rect x="${ex}" y="${ey}" width="${ew}" height="${eh}" ${fl} />`;
    g += `<line x1="${ex}" y1="${ey}" x2="${ex+ew}" y2="${ey+eh}" stroke="#18201c" stroke-opacity="0.26" />`;
    g += `<line x1="${ex+ew}" y1="${ey}" x2="${ex}" y2="${ey+eh}" stroke="#18201c" stroke-opacity="0.26" />`;
    g += `<text x="${ex+ew/2}" y="${ey + eh/2 + 3}" text-anchor="middle" font-size="8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Ascensor</text>`;
    return g;
  }
  if (id === "f1-esc" || id === "f2-esc") {
    const mid = x + w / 2;
    g += `<line x1="${mid}" y1="${y+8}" x2="${mid}" y2="${y+h-8}" stroke="#18201c" stroke-opacity="0.45" stroke-width="1.2" />`;
    for (let i = 0; i < 9; i++) {
      const sy = y + 10 + i * ((h - 20) / 8);
      g += `<line x1="${x+6}" y1="${sy}" x2="${x+w-6}" y2="${sy}" stroke="#18201c" stroke-opacity="0.35" />`;
    }
    return g;
  }
  if (id.includes("-corr") || id === "e5-hall") {
    if (w >= h) {
      g += `<line x1="${x+10}" y1="${y+h/2}" x2="${x+w-10}" y2="${y+h/2}" stroke="#1f5a43" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="5 4" />`;
    } else {
      g += `<line x1="${x+w/2}" y1="${y+10}" x2="${x+w/2}" y2="${y+h-10}" stroke="#1f5a43" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="5 4" />`;
    }
    return g;
  }
  if (id === "r1-cafe") {              // 3,50 × 4,60 m: repisa con cuatro butacos a la izquierda, barra a la derecha, paso libre en el centro
    const pm = w / wM;
    g += `<rect x="${x+0.16*pm}" y="${y+1.0*pm}" width="${0.28*pm}" height="${2.7*pm}" ${fl} />`;
    for (let i = 0; i < 4; i++) g += `<circle cx="${x+0.62*pm}" cy="${y+(1.35+i*0.67)*pm}" r="${0.17*pm}" ${st} />`;
    const R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
    g += R(1.8, 1.0, 0.55, 2.7, fl, 3) + R(1.85, 1.25, 0.45, 0.75, st) + R(1.85, 2.5, 0.45, 0.9, st);   // barra de 2,70 m: máquina y vitrina; atrás 0,80 m para trabajar
    g += R(3.15, 0.95, 0.29, 2.9, fl);
    return g;
  }
  if (id === "r1-lobby") {

    g += `<rect x="${x+5}" y="${y+h*0.30}" width="10" height="${h*0.36}" rx="2" ${fl} />`;
    g += `<line x1="${x+w-5}" y1="${y+h*0.25}" x2="${x+w-5}" y2="${y+h*0.60}" stroke="#5f9aa8" stroke-width="2.4" stroke-opacity="0.7" />`;
    return g;
  }
  if (id === "e1-rec") {

    g += `<rect x="${x+5}" y="${y+h*0.36}" width="7" height="${h*0.40}" fill="#9a3f25" fill-opacity="0.32" stroke="#9a3f25" stroke-width="0.9" />`;
    g += `<rect x="${x+w-26}" y="${y+h*0.40}" width="20" height="${h*0.34}" rx="6" ${fl} />`;
    for (let i = 0; i < 3; i++) g += `<rect x="${x+16 + i*((w-38)/2)}" y="${y+16}" width="6" height="28" rx="2" fill="#18201c" fill-opacity="0.42" />`;
    return g;
  }
  if (id === "e1-garaje") {

    const car1W = 1.95 * pm, car1H = 4.25 * pm, car1X = x + 0.28 * pm, carY = y + 0.35 * pm;
    const laneX = x + 2.46 * pm, laneW = 1.30 * pm;
    const car2W = 1.95 * pm, car2X = x + 3.98 * pm;
    // PMR Vehicle bay (left)
    g += `<rect x="${car1X}" y="${carY}" width="${car1W}" height="${car1H}" rx="10" ${fl} />`;
    g += `<rect x="${car1X+5}" y="${carY+car1H*0.20}" width="${car1W-10}" height="${car1H*0.56}" rx="5" ${st} />`;
    g += `<text x="${car1X+car1W/2}" y="${carY+car1H*0.52}" text-anchor="middle" font-size="7.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Accesible</text>`;
    // 1,20 m Striped Transfer + Bicycle/Motorcycle Lane (center-left)
    g += `<rect x="${laneX}" y="${y+5}" width="${laneW}" height="${h-10}" fill="#d4933b" fill-opacity="0.14" stroke="#9a3f25" stroke-opacity="0.55" stroke-dasharray="4 3" />`;
    for (let s = 0; s < 7; s++) {
      const sy = y + 14 + s * ((h - 28) / 6);
      g += `<line x1="${laneX+4}" y1="${sy+10}" x2="${laneX+laneW-4}" y2="${sy}" stroke="#9a3f25" stroke-opacity="0.35" stroke-width="1" />`;
    }
    g += `<line x1="${laneX+laneW/2}" y1="${y+h-14}" x2="${laneX+laneW/2}" y2="${y+12}" stroke="#1f5a43" stroke-opacity="0.65" stroke-width="1.4" stroke-dasharray="4 3" />`;
    g += `<polygon points="${laneX+laneW/2},${y+8} ${laneX+laneW/2-4},${y+16} ${laneX+laneW/2+4},${y+16}" fill="#1f5a43" fill-opacity="0.7" />`;
    // SUV Vehicle bay (right)
    g += `<rect x="${car2X}" y="${carY}" width="${car2W}" height="${car1H}" rx="10" ${fl} />`;
    g += `<rect x="${car2X+5}" y="${carY+car1H*0.18}" width="${car2W-10}" height="${car1H*0.60}" rx="5" ${st} />`;
    g += `<text x="${car2X+car2W/2}" y="${carY+car1H*0.52}" text-anchor="middle" font-size="7.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Camioneta</text>`;
    // Street perforated steel gate line
    g += `<line x1="${x+6}" y1="${y+h-3}" x2="${x+w-6}" y2="${y+h-3}" stroke="#18201c" stroke-width="3.2" stroke-dasharray="6 3" />`;
    return g;
  }
  if (id === "e1-vest-gar") {
    // Paso de servicio entre Garaje 5,90 m, motos, bicis, basuras del edificio y puerta RFID al Ascensor
    g += `<line x1="${x+10}" y1="${y+h/2}" x2="${x+w-10}" y2="${y+h/2}" stroke="#1f5a43" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="5 4" />`;
    return g;
  }
  if (id === "r1-bici") {
    // 6,60 × 2,60 m: la puerta del paso entra por la izquierda (0,10–1,00 m); 8 bicis colgadas en el muro del patio (salen 1,1 m);
    // pasillo de 1,40 m por delante; 2 motos de 1,0 × 2,0 m al fondo derecho
    const pm = w / wM;
    for (let b = 0; b < 8; b++) {
      const bx = x + 1.35*pm + b * (2.6*pm / 7);
      g += `<line x1="${bx}" y1="${y + 4}" x2="${bx}" y2="${y + 1.1*pm}" stroke="#18201c" stroke-opacity="0.52" stroke-width="2" />`;
    }
    g += `<text x="${x + 2.65*pm}" y="${y + 1.1*pm + 9}" text-anchor="middle" font-size="6.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">8 bicis</text>`;
    [4.35, 5.5].forEach((mx) => {
      g += `<rect x="${x + mx*pm}" y="${y + 0.12*pm}" width="${1.0*pm}" height="${2.0*pm}" fill="none" stroke="#18201c" stroke-opacity="0.5" stroke-dasharray="4 3" />`;
      g += `<rect x="${x + (mx+0.32)*pm}" y="${y + 0.3*pm}" width="${0.36*pm}" height="${1.64*pm}" rx="6" ${fl} />`;
    });
    g += `<text x="${x + 5.4*pm}" y="${y + h - 4}" text-anchor="middle" font-size="6.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">2 motos</text>`;
    return g;
  }
  if (id === "e1-p2") {
    // 4,70 × 2,40 m: 8 bicis colgadas contra el muro del patio (salen 1,20 m) + pasillo libre de 1,20 m; puerta al patio técnico a la derecha
    const pm = w / wM;
    for (let b = 0; b < 8; b++) {
      const bx = x + 0.35*pm + b * (3.2*pm / 7);
      g += `<line x1="${bx}" y1="${y + 4}" x2="${bx}" y2="${y + 1.2*pm}" stroke="#18201c" stroke-opacity="0.52" stroke-width="2" />`;
      g += `<circle cx="${bx}" cy="${y + 0.3*pm}" r="${0.2*pm}" fill="none" stroke="#18201c" stroke-opacity="0.28" />`;
    }
    g += `<text x="${x + 4.15*pm}" y="${y + 0.75*pm}" text-anchor="middle" font-size="6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#9a3f25">Al patio ▲</text>`;
    return g;
  }
  if (id === "e1-moto") {
    // 3,00 × 2,20 m abierto al paso: 2 motos de 0,80 × 2,00 m de frente + franja libre de 1,10 m hacia las bicis
    const pm = w / wM;
    [0.05, 1.05].forEach((mx) => {
      g += `<rect x="${x + mx*pm}" y="${y + 0.06*pm}" width="${1.0*pm}" height="${2.5*pm}" fill="none" stroke="#18201c" stroke-opacity="0.5" stroke-dasharray="4 3" />`;
      g += `<rect x="${x + (mx+0.25)*pm}" y="${y + 0.3*pm}" width="${0.3*pm}" height="${1.6*pm}" rx="5" ${fl} />`;
    });
    g += `<text x="${x + 0.95*pm}" y="${y + h - 5}" text-anchor="middle" font-size="6.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">2 motos</text>`;
    const cx = x + 2.45*pm;
    g += `<line x1="${cx}" y1="${y + h - 6}" x2="${cx}" y2="${y + 14}" stroke="#1f5a43" stroke-opacity="0.65" stroke-width="1.3" stroke-dasharray="4 3" />`;
    g += `<polygon points="${cx},${y + 6} ${cx - 4},${y + 14} ${cx + 4},${y + 14}" fill="#1f5a43" fill-opacity="0.7" />`;
    return g;
  }
  if (id === "e1-resid") {
    // 1,70 × 2,20 m: canecas de reciclables/ordinarios + jaula con llave para biosanitarios de la clínica
    const pm = w / wM;
    for (let c = 0; c < 3; c++) g += `<rect x="${x + (0.12 + c*0.5)*pm}" y="${y + 0.12*pm}" width="${0.42*pm}" height="${0.5*pm}" rx="3" ${st} />`;
    g += `<rect x="${x + 0.12*pm}" y="${y + 0.85*pm}" width="${1.46*pm}" height="${0.55*pm}" fill="#9a3f25" fill-opacity="0.12" stroke="#9a3f25" stroke-opacity="0.6" stroke-dasharray="3 2" />`;
    g += `<text x="${x + w/2}" y="${y + 1.2*pm}" text-anchor="middle" font-size="5.5" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#9a3f25">Consultorios</text>`;
    return g;
  }
  if (id === "f1-lift" || id === "f2-lift") {
    g += `<rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" ${fl} />`;
    g += `<line x1="${x+6}" y1="${y+6}" x2="${x+w-6}" y2="${y+h-6}" stroke="#18201c" stroke-opacity="0.3" /><line x1="${x+w-6}" y1="${y+6}" x2="${x+6}" y2="${y+h-6}" stroke="#18201c" stroke-opacity="0.3" />`;
    return g;
  }
  if (id === "r2-c-bano" || id === "r3-b-bano") {
    // 2,00 × 1,80 m. 203: puerta arriba, ducha abajo a la derecha. 302: puerta a la izquierda, ducha al fondo.
    const pm = w / wM; const R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
    const c = id === "r2-c-bano", sx = 0.94, sy = c ? 0.8 : 0.09;
    g += R(sx, sy, 0.9, c ? 0.92 : 1.62, fl) + `<line x1="${x + sx*pm}" y1="${y + sy*pm}" x2="${x + (sx + 0.9)*pm}" y2="${y + (sy + (c ? 0.92 : 1.62))*pm}" stroke="#18201c" stroke-opacity="0.35" stroke-width="0.9" />`;
    g += c ? R(0.1, 1.12, 0.62, 0.4, st, 6) + R(0.09, 0.12, 0.42, 0.55, st, 4) : R(0.52, 0.09, 0.4, 0.55, st, 6) + R(0.4, 1.3, 0.5, 0.4, st, 4);
    return g;
  }
  if (id === "r4-bano" || /^r[23]-[abc]-bano$/.test(id)) {
    // Baño de apartamento: ducha 0,90 × 1,20 m, sanitario y lavamanos (sin círculo PMR: es privado)
    const shW = Math.min(0.9*pm, w*0.45), shH = Math.min(1.05*pm, h - 8);
    if (id === "r2-b-bano") {   // espejo del 201: la ducha queda del lado de la puerta y el lavamanos al frente, libre del giro
      g += `<rect x="${x + 4}" y="${y + 4}" width="${shW}" height="${shH}" ${fl} /><line x1="${x + 4 + shW}" y1="${y + 4}" x2="${x + 4}" y2="${y + 4 + shH}" stroke="#18201c" stroke-opacity="0.35" stroke-width="0.9" />`;
      g += `<rect x="${x + w - 7 - 0.4*pm}" y="${y + 5}" width="${0.4*pm}" height="${0.55*pm}" rx="6" ${st} /><rect x="${x + w - 7 - 0.55*pm}" y="${y + h - 0.5*pm - 5}" width="${0.55*pm}" height="${0.45*pm}" rx="4" ${st} />`;
      return g;
    }
    g += `<rect x="${x + w - shW - 4}" y="${y + 4}" width="${shW}" height="${shH}" ${fl} />`;
    g += `<line x1="${x + w - shW - 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + 4 + shH}" stroke="#18201c" stroke-opacity="0.35" stroke-width="0.9" />`;
    g += `<rect x="${x + 7}" y="${y + 5}" width="${0.4*pm}" height="${0.55*pm}" rx="6" ${st} />`;
    g += `<rect x="${x + 7}" y="${y + h - 0.5*pm - 5}" width="${0.55*pm}" height="${0.45*pm}" rx="4" ${st} />`;
    return g;
  }
  if (id === "e1-bano" || id === "e2-bpmr" || id === "e2-bh" || id === "e3-bpmr" || id === "e4-bh" || id === "e5-bano" || id === "f1-bpmr" || id === "f1-bano-h" || id === "f2-bpmr" || id === "b-bpmr" || id === "r1-cafe-b" || id === "r1-bano1" || id === "r1-bano2") {
    // True-to-scale NTC 6047 PMR restroom: Ø 1,50 m turning circle + scaled WC (0,42×0,70 m) + grab bars + vanity (0,52×0,42 m)
    const rTurn = Math.min(0.75 * pm, Math.min(w, h) * 0.44);
    const wcW = Math.max(12, 0.42 * pm), wcH = Math.max(16, 0.70 * pm);
    const sinkW = Math.max(14, 0.52 * pm), sinkH = Math.max(11, 0.40 * pm);
    const cx = x + w * 0.52, cy = y + h * 0.62;
    g += `<circle cx="${cx}" cy="${cy}" r="${rTurn}" stroke="#9a3f25" stroke-opacity="0.65" fill="#9a3f25" fill-opacity="0.05" stroke-width="1.2" stroke-dasharray="4 3" />`;
    if (rTurn >= 18) g += `<text x="${cx}" y="${cy + rTurn - 4}" text-anchor="middle" font-size="6.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#9a3f25">Giro 1,50 m</text>`;
    // Toilet + tank + side grab bars
    g += `<rect x="${x+8.5}" y="${y+7}" width="${wcW}" height="${wcH*0.28}" rx="1.5" ${fl} />`;
    g += `<rect x="${x+8.5 + wcW*0.08}" y="${y+7 + wcH*0.28}" width="${wcW*0.84}" height="${wcH*0.72}" rx="${wcW*0.35}" ${fl} />`;
    g += `<line x1="${x+7}" y1="${y+7}" x2="${x+7}" y2="${y+7+wcH+4}" stroke="#9a3f25" stroke-width="1.4" />`;
    g += `<line x1="${x+10.5+wcW}" y1="${y+7}" x2="${x+10.5+wcW}" y2="${y+7+wcH+4}" stroke="#9a3f25" stroke-width="1.4" stroke-dasharray="3 2" />`;
    if (id === "e4-bh") g += `<rect x="${x+w-0.95*pm}" y="${y+1.15*pm}" width="${0.85*pm}" height="${1.1*pm}" fill="#5d9bab" fill-opacity="0.12" stroke="#5d9bab" stroke-width="1.2" stroke-dasharray="4 3" /><text x="${x+w-0.52*pm}" y="${y+1.75*pm}" text-anchor="middle" font-size="6.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Ducha</text>`;
    if (id === "f1-bpmr") g += `<rect x="${x+w-0.22*pm}" y="${y+0.75*pm}" width="${0.14*pm}" height="${1.3*pm}" rx="1.5" ${fl} /><text transform="translate(${x+w-0.27*pm} ${y+1.4*pm}) rotate(-90)" text-anchor="middle" font-size="5.6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Cambiador</text>`;
    if (id === "e1-bano") g += `<rect x="${x+0.07*pm}" y="${y+1.12*pm}" width="${0.14*pm}" height="${0.75*pm}" rx="1.5" ${fl} /><text x="${x+0.27*pm}" y="${y+1.92*pm}" font-size="5.6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Cambiador</text>`;
    // Accessible washbasin
    g += `<rect x="${x+w-sinkW-7}" y="${y+7}" width="${sinkW}" height="${sinkH}" rx="3" ${st} />`;
    g += `<ellipse cx="${x+w-sinkW/2-7}" cy="${y+7+sinkH/2}" rx="${sinkW*0.3}" ry="${sinkH*0.3}" ${st} />`;
    return g;
  }
  if (id.includes("-bh") || id.includes("-bm") || id === "f2-banos") {
    // Multi-fixture Men's / Women's restrooms to scale
    const wcW = Math.max(11, 0.40 * pm), wcH = Math.max(15, 0.66 * pm);
    if (id === "b-bm") {                // 2,90 × 2,50 m: dos cabinas al fondo, mesón con dos lavamanos a la derecha, espejo a la izquierda
      const pm = w / wM, R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
      [0.08, 1.06].forEach(cx => { g += R(cx, 0.16, 0.98, 1.3, st) + R(cx + 0.29, 0.2, 0.4, 0.66, fl, 4); });
      g += R(2.36, 1.12, 0.48, 1.3, fl) + R(2.42, 1.22, 0.34, 0.46, st, 4) + R(2.42, 1.86, 0.34, 0.46, st, 4);
      g += `<line x1="${x + 0.09*pm}" y1="${y + 1.55*pm}" x2="${x + 0.09*pm}" y2="${y + 2.3*pm}" stroke="#5f9aa8" stroke-width="2.4" />`;
    } else if (id === "e3-bm" || id === "e5-bm" || id === "f2-banos") {
      // 2 stalls + washbasin
      g += `<rect x="${x+5}" y="${y+5}" width="${w*0.56}" height="${h*0.36}" ${st} />`;
      g += `<rect x="${x+8}" y="${y+8}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      g += `<rect x="${x+5}" y="${y+5+h*0.38}" width="${w*0.56}" height="${h*0.36}" ${st} />`;
      g += `<rect x="${x+8}" y="${y+8+h*0.38}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      g += `<rect x="${x+w-16}" y="${y+h-26}" width="12" height="20" rx="3" ${st} />`;
    } else {
      // Men's: 1 WC stall + urinals
      g += `<rect x="${x+5}" y="${y+7}" width="${w-10}" height="${h*0.42}" ${st} />`;
      g += `<rect x="${x+w/2-wcW/2}" y="${y+10}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      if (id !== "e4-bm") g += `<circle cx="${x+12}" cy="${y+h*0.64}" r="5.5" ${fl} />`;
      if (id !== "e4-bm") g += `<circle cx="${x+12}" cy="${y+h*0.82}" r="5.5" ${fl} />`;
      if (id === "b-bh") g += `<rect x="${x+w-15}" y="${y+h*0.50}" width="12" height="18" rx="3" ${st} />`;
    }
    return g;
  }
  if (id === "e2-rec") {
    // 12,00 × 2,40 m: sillas contra el muro de los consultorios (entre puertas) y recepción frente al ascensor; pasillo libre ≥ 1,20 m
    const pm = w / wM;
    g += `<path d="M${x + 6.7*pm} ${y + 1.25*pm} H${x + 9.3*pm} V${y + 1.8*pm} H${x + 6.7*pm} Z" ${fl} />`;
    g += `<circle cx="${x + 8.0*pm}" cy="${y + 2.1*pm}" r="${0.2*pm}" ${st} />`;
    [2.65, 3.2, 3.75, 4.3, 4.85, 10.65, 11.2].forEach((cx) => {
      g += `<rect x="${x + cx*pm}" y="${y + 1.85*pm}" width="${0.45*pm}" height="${0.45*pm}" rx="3" ${st} />`;
    });
    g += `<line x1="${x + 0.3*pm}" y1="${y + 0.75*pm}" x2="${x + w - 0.3*pm}" y2="${y + 0.75*pm}" stroke="#1f5a43" stroke-opacity="0.35" stroke-dasharray="5 4" />`;
    return g;
  }
  if (id === "e2-c1") {
    g += `<rect x="${x+12}" y="${y+12}" width="54" height="28" ${fl} />`;
    g += `<rect x="${x+w-56}" y="${y+10}" width="44" height="16" ${st} /><circle cx="${x+w-34}" cy="${y+18}" r="4.5" ${st} />`;
    g += `<rect x="${x+20}" y="${y+82}" width="54" height="84" rx="6" ${fl} />`;
    g += `<rect x="${x+108}" y="${y+88}" width="42" height="74" rx="6" ${fl} /><circle cx="${x+158}" cy="${y+104}" r="5" ${st} />`;
    return g;
  }
  if (id === "f1-c1") {   // 5,50 × 2,40 m: escritorio con dos sillas de visita, camilla, lavamanos y báscula
    const pm = w / wM, R = (a, b, c, d, k) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="3" ${k ? fl : st} />`, C = (a, b, r) => `<circle cx="${x + a*pm}" cy="${y + b*pm}" r="${r*pm}" ${st} />`;
    return R(0.95, 0.55, 0.65, 1.3, 1) + C(0.6, 1.2, 0.22) + C(1.88, 0.88, 0.2) + C(1.88, 1.52, 0.2) + R(2.5, 1.6, 1.85, 0.7, 1) + R(3.6, 0.1, 0.5, 0.4) + C(3.85, 0.3, 0.12) + R(2.75, 0.1, 0.4, 0.4);
  }
  if (id === "f1-c2") {   // mesa redonda baja con tres sillas y espejo
    const pm = w / wM, c = (a, b, r, k) => `<circle cx="${x + a*pm}" cy="${y + b*pm}" r="${r*pm}" ${k ? fl : st} />`;
    return c(1.5, 1.25, 0.5, 1) + c(0.72, 1.25, 0.2) + c(1.9, 0.55, 0.2) + c(1.9, 1.95, 0.2) + `<line x1="${x + 0.5*pm}" y1="${y + 0.14*pm}" x2="${x + 2.6*pm}" y2="${y + 0.14*pm}" stroke="#5d9bab" stroke-width="2.4" />`;
  }
  if (id === "e2-c2" || id === "e2-c3" || id === "e2-c4") {
    g += `<rect x="${x+10}" y="${y+12}" width="${Math.min(54, w-24)}" height="22" ${fl} />`;
    // la camilla queda siempre fuera del giro de la puerta
    g += id === "e2-c4" ? `<rect x="${x+w-42}" y="${y+58}" width="34" height="82" rx="4" ${fl} />` : /^f1/.test(id) ? `<rect x="${x+100}" y="${y+h-40}" width="82" height="32" rx="4" ${fl} />` : `<rect x="${x+w-Math.min(72, w-18)}" y="${y+h-56}" width="${Math.min(60, w-20)}" height="38" rx="4" ${fl} />`;
    g += `<circle cx="${x+w-18}" cy="${y+16}" r="4.5" ${st} />`;
    return g;
  }
  if (id === "e3-open") {
    for (let col = 0; col < 2; col++) for (let row = 0; row < 2; row++) {
      const tx = x + 28 + col * (w/2 - 10), ty = y + 34 + row * (h/2 - 10), tw = w/2 - 54, th = 44;
      g += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" ${fl} />`;
      for (let s = 0; s < 3; s++) {
        const cx = tx + 26 + s * ((tw - 52)/2);
        g += `<circle cx="${cx}" cy="${ty-9}" r="5.5" ${st} /><circle cx="${cx}" cy="${ty+th+9}" r="5.5" ${st} />`;
      }
    }
    return g;
  }
  if (id === "e3-pods" || id === "e3-pc") {

    const nB = 2, ph = (h - 6 * (nB + 1)) / nB;
    for (let i = 0; i < nB; i++) {
      const py0 = y + 6 + i * (ph + 6);
      g += `<rect x="${x+8}" y="${py0}" width="${w-16}" height="${ph}" ${st} />`;
      g += `<rect x="${x+w-26}" y="${py0+8}" width="14" height="${ph-16}" ${fl} />`;
      g += `<circle cx="${x+w*0.42}" cy="${py0+ph/2}" r="6.5" ${st} />`;
    }
    return g;
  }
  if (id === "e3-hall") {
    g += `<rect x="${x+10}" y="${y+10}" width="${w-20}" height="18" ${fl} />`;
    g += `<rect x="${x+10}" y="${y+36}" width="16" height="${Math.max(24, h-50)}" ${st} />`;
    return g;
  }
  if (id.startsWith("e4-of")) {
    g += `<rect x="${x+16}" y="${y+h-56}" width="${w-32}" height="24" ${fl} />`;
    g += `<circle cx="${x+w/2}" cy="${y+h-22}" r="6" ${st} />`;
    g += `<circle cx="${x+w/2-14}" cy="${y+h-68}" r="5" ${st} /><circle cx="${x+w/2+14}" cy="${y+h-68}" r="5" ${st} />`;
    return g;
  }
  if (id === "f2-coord" || id === "f2-psico") {   // 7,00 × 2,60 m: la puerta entra por la izquierda
    const R = (a, b, c, d, k) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="3" ${k ? fl : st} />`, C = (a, b, r) => `<circle cx="${x + a*pm}" cy="${y + b*pm}" r="${(r || 0.2)*pm}" ${st} />`;
    if (id === "f2-coord") {   // dirección: mesa para cuatro y escritorio con dos sillas de visita
      g += `<circle cx="${x + 2.55*pm}" cy="${y + 1.3*pm}" r="${0.5*pm}" ${fl} />` + C(1.85, 1.3) + C(3.25, 1.3) + C(2.55, 0.6) + C(2.55, 2.0);
      g += R(5.2, 0.55, 0.7, 1.5, 1) + C(6.3, 1.3, 0.22) + C(4.8, 0.95) + C(4.8, 1.65) + R(6.48, 0.2, 0.36, 0.5, 1);
    } else {   // coordinación: dos puestos y archivo con llave
      [2.1, 4.3].forEach(a => { g += R(a, 0.95, 1.5, 0.7, 1) + C(a + 0.75, 0.62, 0.22) + C(a + 0.4, 1.95) + C(a + 1.1, 1.95); });
      g += R(6.34, 0.4, 0.5, 1.8, 1);
    }
    return g;
  }
  if (id === "e3-sala") {
    // 3,00 × 4,60 m: televisor junto a la ventana, mesa a lo largo con 3 + 3 sillas, tablero a la izquierda y mesón con 2 sillas a la derecha
    const R = (a, b, c, d, k, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 2}" ${k ? fl : st} />`;
    g += R(0.25, 0.12, 1.05, 0.1, 1) + R(0.08, 1.5, 0.06, 1.6, 1);
    g += R(0.85, 1.05, 0.95, 2.3, 1, 4) + R(2.42, 1.3, 0.5, 1.9, 1);
    for (let i = 0; i < 3; i++) g += `<circle cx="${x + 0.58*pm}" cy="${y + (1.45 + i*0.75)*pm}" r="${0.19*pm}" ${st} /><circle cx="${x + 2.05*pm}" cy="${y + (1.45 + i*0.75)*pm}" r="${0.17*pm}" ${st} />`;
    return g;
  }
  if (id === "e4-sala") {
    // 4,70 × 4,60 m: pantalla en el muro izquierdo, mesa ovalada a lo largo para 10 y mueble bajo a la derecha
    const R = (a, b, c, d, k, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 2}" ${k ? fl : st} />`;
    g += R(0.08, 1.3, 0.1, 1.9, 1) + R(1.55, 0.95, 1.3, 2.7, 1, 0.6*pm) + R(4.1, 1.1, 0.5, 2.3, 1);
    for (let i = 0; i < 4; i++) g += `<circle cx="${x + 1.22*pm}" cy="${y + (1.4 + i*0.6)*pm}" r="${0.21*pm}" ${st} /><circle cx="${x + 3.18*pm}" cy="${y + (1.4 + i*0.6)*pm}" r="${0.21*pm}" ${st} />`;
    g += `<circle cx="${x + 2.2*pm}" cy="${y + 0.65*pm}" r="${0.21*pm}" ${st} /><circle cx="${x + 2.2*pm}" cy="${y + 3.93*pm}" r="${0.21*pm}" ${st} />`;
    return g;
  }
  if (id === "e4-mini") {
    g += `<rect x="${x+22}" y="${y+28}" width="${w-44}" height="30" ${fl} />`;
    for (let i = 0; i < 3; i++) g += `<circle cx="${x+36+i*36}" cy="${y+18}" r="5" ${st} /><circle cx="${x+36+i*36}" cy="${y+68}" r="5" ${st} />`;
    return g;
  }
  if (id === "e4-hq") {
    // 3,00 × 4,40 m: escritorio a lo largo, dos butacas hacia la medianera, biblioteca y mueble bajo contra el muro de la 403
    const R = (a, b, c, d, k, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 2}" ${k ? fl : st} />`;
    g += R(0.06, 1.2, 0.45, 3.0, 1) + R(1.2, 1.9, 0.75, 1.7, 1) + R(0.6, 2.45, 0.5, 0.55, 0, 4);
    g += R(2.1, 2.0, 0.6, 0.6, 0, 4) + R(2.1, 2.85, 0.6, 0.6, 0, 4) + `<circle cx="${x + 2.65*pm}" cy="${y + 4.05*pm}" r="${0.2*pm}" ${st} />`;
    return g;
  }
  if (id === "e5-bar") {
    g += `<rect x="${x+10}" y="${y+8}" width="${w-20}" height="18" ${fl} />`;
    g += `<rect x="${x+14}" y="${y+h-30}" width="${w-28}" height="16" ${fl} />`;
    for (let i = 0; i < 5; i++) g += `<circle cx="${x+28+i*((w-56)/4)}" cy="${y+h-8}" r="5" ${st} />`;
    return g;
  }
  if (id === "e5-perg" || id === "e5-mir") {
    g += `<rect x="${x+4}" y="${y+h-34}" width="${w-8}" height="28" fill="#1f5a43" fill-opacity="0.16" stroke="#1f5a43" stroke-opacity="0.55" stroke-dasharray="3 2" />`;
    if (id === "e5-mir") {
      g += `<rect x="${x+w-34}" y="${y+4}" width="28" height="${h-8}" fill="#1f5a43" fill-opacity="0.16" stroke="#1f5a43" stroke-opacity="0.55" stroke-dasharray="3 2" />`;
      g += `<line x1="${x+w-3}" y1="${y+3}" x2="${x+w-3}" y2="${y+h-3}" stroke="#9a3f25" stroke-width="3" />`;
    }
    g += `<line x1="${x+3}" y1="${y+h-3}" x2="${x+w-3}" y2="${y+h-3}" stroke="#9a3f25" stroke-width="3" />`;
    const pm = w / wM, R = (a, b, c, d, k) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="3" ${k ? fl : st} />`;
    if (id === "e5-perg") {   // dos salas bajas alrededor de la fogata y una mesa de cuatro
      [0.35, 3.15].forEach(a => { g += R(a, 0.35, 2.4, 0.75, 1) + R(a, 2.75, 2.4, 0.75, 1) + R(a + 0.65, 1.6, 1.1, 0.65); });
      g += `<circle cx="${x + 2.95*pm}" cy="${y + 1.92*pm}" r="${0.32*pm}" stroke="#9a3f25" stroke-width="1.3" fill="#9a3f25" fill-opacity="0.1" />`;
    } else [[0.75, 0.6], [2.95, 0.6], [0.75, 2.45], [2.95, 2.45]].forEach(p => { g += R(p[0], p[1], 0.8, 0.8, 1) + R(p[0] - 0.5, p[1] + 0.18, 0.42, 0.44) + R(p[0] + 0.88, p[1] + 0.18, 0.42, 0.44) + R(p[0] + 0.18, p[1] - 0.5, 0.44, 0.42) + R(p[0] + 0.18, p[1] + 0.88, 0.44, 0.42); });
    return g;
  }
  if (/^f[12]-(rehab|rehab-adult|cafe|espera|acceso|moto|gar|dep|tall|lab|bib|aseo|res|wcm|wch|arch)$/.test(id)) {

    const pm = w / wM;
    const R = (rx, ry, rw, rh, f) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="3" ${f ? fl : st} />`;
    const C = (cx, cy, r) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${st} />`;
    const T = (tx, ty, t, c) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="${c || "#4d5852"}">${t}</text>`;
    const bar = (x1, y1, x2, y2) => `<line x1="${x + x1*pm}" y1="${y + y1*pm}" x2="${x + x2*pm}" y2="${y + y2*pm}" stroke="#18201c" stroke-width="2" stroke-opacity="0.55" />`;
    const ln = (x1, y1, x2, y2, c, d) => `<line x1="${x + x1*pm}" y1="${y + y1*pm}" x2="${x + x2*pm}" y2="${y + y2*pm}" stroke="${c || "#18201c"}" stroke-opacity="0.6" stroke-width="2" ${d ? `stroke-dasharray="${d}"` : ""} />`;
    if (id === "f1-rehab") {            // 5,50 × 5,30 m: colchonetas, barras paralelas bajas, escalera de marcha, pelotas; puerta al patio
      g += R(3.6, 0.35, 1.8, 0.7, true, 3) + R(1.0, 0.4, 0.55, 1.2, false, 3) + R(0.16, 1.0, 0.45, 0.5, false, 3);
      g += R(0.16, 2.3, 0.5, 1.9, true) + R(0.16, 4.35, 0.45, 0.8, false);
      g += R(2.2, 1.55, 2.2, 1.5, true) + C(4.55, 1.35, 0.2) + C(4.75, 1.75, 0.22);
      g += bar(2.6, 3.5, 4.6, 3.5) + bar(2.6, 4.1, 4.6, 4.1);
      g += ln(5.42, 1.2, 5.42, 2.0, "#5f9aa8") + T(5.0, 2.12, "Espejo") + T(2.75, 0.55, "▲ Patio", "#9a3f25");
    } else if (id === "f1-rehab-adult") { // 5,50 × 5,30 m: barras paralelas 3 m, 2 camillas, bici, mesa TO
      g += bar(0.5, 0.5, 0.5, 3.5) + bar(1.2, 0.5, 1.2, 3.5);
      g += R(2.0, 0.4, 0.7, 1.9, true) + R(3.0, 0.4, 0.7, 1.9, true);
      g += R(4.3, 0.4, 0.6, 1.2, false) + R(2.0, 3.4, 1.8, 0.9, true) + T(2.9, 3.95, "Terapia") + C(2.45, 3.15, 0.18) + C(3.35, 3.15, 0.18) + C(2.45, 4.55, 0.18) + C(3.35, 4.55, 0.18);
    } else if (id === "f1-cafe") {      // 4,50 × 2,50 m: barra de 2,40 m, copias, 4 butacos; abierta solo a la espera
      g += R(0.2, 0.1, 3.1, 0.5, false) + R(0.2, 1.42, 2.4, 0.45, true) + R(3.5, 0.15, 0.8, 0.8, false) + T(3.9, 1.25, "Copias");
      for (let k = 0; k < 4; k++) g += C(0.5 + k*0.6, 2.1, 0.18);
    } else if (id === "f1-acceso") {    // 5,50 × 2,50 m: 2 torniquetes con puerta PMR y lector (izq. terapias, der. formación)
      [0.75, 4.75].forEach(tx => { g += R(tx - 0.55, 0.05, 0.12, 0.6, true) + R(tx + 0.43, 0.05, 0.12, 0.6, true) + `<line x1="${x + (tx-0.43)*pm}" y1="${y + 0.35*pm}" x2="${x + (tx+0.1)*pm}" y2="${y + 0.35*pm}" stroke="#9a3f25" stroke-width="2" />`; });
      g += T(0.9, 1.1, "▲ Terapias", "#9a3f25") + T(4.6, 1.1, "▲ Formación", "#9a3f25") + T(2.75, 1.1, "Archivo", "#9aa3a0");
    } else if (id === "f1-espera") {    // 10,00 × 3,00 m: puerta en x 5,0; recepción a la derecha; 10 sillas + rincón infantil
      g += R(6.25, 0.7, 0.55, 0.8, true) + R(6.25, 1.5, 0.55, 0.45, false) + R(6.8, 0.7, 0.9, 0.4, true) + C(7.2, 1.55, 0.22) + T(7.2, 0.95, "Recepción");
      for (let k = 0; k < 4; k++) g += R(0.08, 0.05 + k*0.47, 0.45, 0.45, false);
      for (let k = 0; k < 2; k++) g += R(1.8 + k*0.5, 2.39, 0.45, 0.45, false);
      for (let k = 0; k < 4; k++) g += R(7.8 + k*0.53, 2.0, 0.45, 0.45, false);
      g += R(0.25, 1.95, 1.3, 0.75, false) + T(0.9, 2.38, "Niños");
      g += `<line x1="${x + 0.1*pm}" y1="${y + h - 2}" x2="${x + 4.4*pm}" y2="${y + h - 2}" stroke="#9aa3a0" stroke-width="3" />` + `<line x1="${x + 5.6*pm}" y1="${y + h - 2}" x2="${x + 9.9*pm}" y2="${y + h - 2}" stroke="#9aa3a0" stroke-width="3" />`;
    } else if (id === "f1-moto") {      // 2,50 × 5,50 m: 2 motos al fondo, 4 bicis en muros laterales, paso central
      [0.3, 1.4].forEach(mx => { g += `<rect x="${x + mx*pm}" y="${y + 0.1*pm}" width="${0.8*pm}" height="${2.0*pm}" fill="none" stroke="#18201c" stroke-opacity="0.5" stroke-dasharray="4 3" />` + R(mx + 0.25, 0.3, 0.3, 1.6, true); });
      [0.1, 2.4].forEach(bx => { g += ln(bx, 2.6, bx, 4.8) + ln(bx + (bx < 1 ? 0.12 : -0.12), 2.6, bx + (bx < 1 ? 0.12 : -0.12), 4.8); });
      g += T(1.25, 3.7, "Motos") + T(1.25, 4.1, "y bicis");
    } else if (id === "f1-gar") {       // 5,50 × 5,50 m: 2 carros lado a lado, pasillo de 0,70 m entre ellos
      [0.9, 3.4].forEach(cx => { g += R(cx, 0.4, 1.8, 4.5, true) + R(cx + 0.15, 1.3, 1.5, 2.6, false); });
      g += ln(3.05, 0.2, 3.05, 5.2, "#9a3f25", "3 3") + T(3.05, 0.25, "0,70") + T(0.45, 2.8, "0,90");
      g += `<line x1="${x + 4}" y1="${y + h - 3}" x2="${x + w - 4}" y2="${y + h - 3}" stroke="#18201c" stroke-width="3.2" stroke-dasharray="6 3" />`;
    } else if (id === "f1-dep") {       // 2,50 × 3,00 m: estantería y sillas de ruedas (puerta a la izquierda)
      g += R(1.85, 0.15, 0.5, 2.7, false) + R(0.95, 0.25, 0.75, 0.75, false) + R(0.95, 1.15, 0.75, 0.75, false) + R(0.95, 2.05, 0.75, 0.75, false);
    } else if (id === "f2-tall") {      // 7,00 × 5,00 m: 10 mesas de 2 (20 puestos) mirando al tablero del muro izquierdo
      g += ln(0.2, 1.4, 0.2, 4.5, "#9a3f25");
      for (let c = 0; c < 5; c++) for (let r = 0; r < 2; r++) g += R(1.45 + c*1.1, 0.6 + r*2.2, 0.5, 1.4, true) + C(2.17 + c*1.1, 0.95 + r*2.2, 0.18) + C(2.17 + c*1.1, 1.65 + r*2.2, 0.18);
    } else if (id === "f2-lab") {       // 7,00 × 4,50 m: 12 PCs contra muros + mesa central
      for (let k = 0; k < 6; k++) { g += R(0.4 + k*1.05, 0.1, 1.05, 0.55, true) + R(0.4 + k*1.05, 3.85, 1.05, 0.55, true) + C(0.92 + k*1.05, 0.86, 0.19) + C(0.92 + k*1.05, 3.64, 0.19); }
      g += R(1.6, 1.85, 4.0, 0.8, false); for (let k = 0; k < 4; k++) g += C(2.1 + k, 1.72, 0.18) + C(2.1 + k, 2.78, 0.18);
    } else if (id === "f2-bib") {       // 7,00 × 3,30 m: estantería, 2 mesas de 4 y barra con 4 puestos
      g += R(6.44, 0.1, 0.4, 3.1, true);
      [1.0, 3.6].forEach(a => { g += R(a, 0.7, 1.4, 0.8, false); [0.35, 1.05].forEach(b => g += C(a + b, 0.5, 0.18) + C(a + b, 1.7, 0.18)); });
      g += R(0.8, 2.75, 4.8, 0.45, true);
      for (let k = 0; k < 4; k++) g += C(1.4 + k*1.2, 2.4, 0.18);
    } else if (id === "f1-aseo") {      // 5,50 × 1,30 m: poceta + estante + carro
      g += R(0.15, 0.1, 0.55, 0.5, false) + R(1.0, 0.1, 1.6, 0.35, true) + R(2.9, 0.15, 0.55, 0.8, false);
    } else if (id === "f1-res") {       // 5,50 × 1,30 m: canecas por color + guardián; sale al garaje
      for (let k = 0; k < 4; k++) g += R(0.3 + k*0.55, 0.1, 0.45, 0.45, false);
      g += C(2.75, 0.35, 0.12) + T(4.2, 0.75, "▼ Garaje", "#9a3f25");
    } else if (id === "f2-wcm" || id === "f2-wch") { // 2,50 × 1,80 m: cabina a la izquierda, lavamanos junto a la puerta (derecha)
      g += ln(1.1, 0.05, 1.1, 0.12) + ln(1.1, 0.78, 1.1, 1.75) + ln(1.1, 0.78, 0.45, 0.72, "#9a3f25") + R(0.33, 0.95, 0.45, 0.65, true) + R(1.6, 0.06, 0.5, 0.36, false);
      if (id === "f2-wch") g += R(1.65, 1.45, 0.35, 0.3, false);
    } else if (id === "f2-aseo") {      // 2,50 × 1,50 m: poceta y estantes
      g += R(0.1, 0.1, 0.6, 0.5, false) + R(0.1, 0.95, 1.5, 0.4, true);
    } else if (id === "f1-arch") {      // 2,50 × 2,40 m: archivadores con llave + rack
      g += R(0.1, 0.1, 0.5, 1.8, true) + R(1.9, 0.1, 0.5, 0.6, false) + T(2.15, 0.95, "Internet");
    }
    return g;
  }

  if (id[0] === "t") return mueblesTienda(id, x, y, w / wM);
  if (/^b-(barra|fut|bancas|dj|acc|lounge-izq|lounge-der|coc|paso|bod)$/.test(id)) {
    const pm = w / wM, R = (rx, ry, rw, rh, kind, r) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="${r || 2}" ${kind === "f" ? fl : kind === "v" ? 'fill="#1f5a43" fill-opacity="0.30" stroke="#1f5a43" stroke-opacity="0.8" stroke-width="1.05"' : kind === "d" ? 'fill="#9a3f25" fill-opacity="0.16" stroke="#9a3f25" stroke-width="1.2"' : st} />`;
    const C = (cx, cy, r, kind) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${kind === "f" ? fl : st} />`;
    const T = (tx, ty, t) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${t}</text>`;
    const chair = (cx, cy) => R(cx - 0.22, cy - 0.22, 0.44, 0.44, "s", 4);
    if (id === "b-barra") {            // 3,20 × 6,80 m: contrabarra, paso del bartender 1,0 m, barra de 6,0 m a 1,05 m, 8 butacos a 0,75 m
      g += R(0.15, 0.42, 0.5, 6.3, "f") + R(1.6, 0.74, 0.7, 6.0, "f");
      for (let i = 0; i < 8; i++) { const cy = 1.115 + i * 0.75; g += C(2.65, cy, 0.21) + `<path d="M ${x + 2.88*pm} ${y + (cy - 0.17)*pm} Q ${x + 3*pm} ${y + cy*pm} ${x + 2.88*pm} ${y + (cy + 0.17)*pm}" stroke="#18201c" stroke-opacity="0.6" stroke-width="1.6" fill="none" />`; }
      g += T(1.12, 5.4, "Barra 6,0 m");
    } else if (id === "b-coc") {        // 2,20 × 1,90 m: mesón inox en L, nevera bajo mesón, hornito, lavaplatos 2 pozos, lavamanos
      g += R(0.15, 0.06, 0.6, 1.78, "f") + R(0.75, 1.24, 1.39, 0.6, "f") + R(0.23, 0.2, 0.44, 0.5) + R(1.46, 1.32, 0.62, 0.44) + C(0.45, 1.0, 0.12);
      g += T(1.4, 0.8, "Tapas frías");
    } else if (id === "b-paso") {       // 1,00 × 1,90 m: paso libre a la salida de emergencia izquierda
      g += T(0.5, 1.0, "1,00") + T(0.5, 1.4, "▼");
    } else if (id === "b-bod") {        // 3,20 × 2,50 m: barriles, CO₂ y clóset de mobiliario del modo rumba
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) g += C(0.4 + c * 0.55, 0.4 + r * 0.55, 0.22, "f");
      g += R(1.94, 0.16, 1.2, 0.6, "s", 2) + T(2.54, 0.52, "Clóset");
    } else if (id === "b-fut") {        // 6,80 × 5,70 m: 3 reservados con banca al muro derecho + 2 mesas de 4; pasillo 1,70 m junto a la barra
      g += R(6.12, 1.5, 0.52, 4.2, "v", 3);
      [2.2, 3.6, 5.0].forEach(cy => { g += R(5.39, cy - 0.35, 0.7, 0.7, "f", 3) + chair(5.02, cy - 0.25) + chair(5.02, cy + 0.25); });
      [2.05, 4.45].forEach(cy => { g += R(2.25, cy - 0.4, 0.8, 0.8, "f", 3) + chair(1.95, cy) + chair(3.35, cy) + chair(2.65, cy - 0.7) + chair(2.65, cy + 0.7); });
      g += `<rect x="${x + 1.75*pm}" y="${y + 1.15*pm}" width="${3.05*pm}" height="${4.25*pm}" rx="6" fill="#9a3f25" fill-opacity="0.04" stroke="#9a3f25" stroke-opacity="0.75" stroke-width="1.2" stroke-dasharray="6 4" />`;
      g += T(3.72, 3.3, "Pista, jue a sáb 9 p.m.") + T(0.85, 3.2, "Pasillo") + T(0.85, 3.55, "1,70 m") + T(2.65, 0.6, "1,00 m libre");
    } else if (id === "b-bancas") {     // 4,80 × 3,00 m: reservado en U para 7 contra la esclusa; pasillo de 1,40 m al frente
      g += R(1.4, 1.89, 3.0, 0.55, "v", 3) + R(1.4, 0.84, 0.55, 1.05, "v", 3) + R(3.85, 0.84, 0.55, 1.05, "v", 3) + R(2.0, 1.04, 1.8, 0.75, "f", 3);
      g += T(0.75, 1.9, "Entrada ▲");
    } else if (id === "b-dj") {         // 2,00 × 3,00 m: consola contra el muro derecho, antepecho, paso de 1,00 m al costado
      g += R(1.24, 0.4, 0.6, 2.2, "d", 2) + R(0.42, 0.4, 0.08, 2.2, "f", 1) + C(0.92, 1.5, 0.2);
      g += T(0.3, 2.9, "1,00");
    } else if (id === "b-acc") {        // esclusa: puerta de la calle al centro, interior corrida a la izquierda
      g += R(2.55, 0.15, 0.3, 0.3, "s", 6) + T(1.9, 1.75, "2,10 m entre puertas");
    } else {                            // bancas del ventanal: banca de 2,20 m + 2 mesas de 75 cm + 2 sillas; paso de 1,30 m a la salida de emergencia
      const bx = id === "b-lounge-izq" ? 1.4 : 0.06;
      g += R(bx, 2.1, 2.02, 0.55, "v", 3);
      [bx + 0.5, bx + 1.52].forEach(cx => { g += R(cx - 0.3, 1.45, 0.6, 0.6, "f", 3) + chair(cx, 1.05); });
    }
    return g;
  }
  if (id === "r1-calle") {

    g += `<rect x="${x+w-14}" y="${y+22}" width="8" height="16" rx="2" fill="#5f9aa8" fill-opacity="0.45" stroke="#18201c" stroke-width="0.8" />`;
    for (let r = 0; r < 5; r++) g += `<rect x="${x+4}" y="${y+8+r*13}" width="11" height="13" ${st} />`;
    return g;
  }
  if (id === "r1-cafe-t") {   // 1,70 × 2,40 m: estantería y nevera al fondo, poceta fuera del giro de la puerta
    const pm = w / wM, R = (a, b, c, d, s) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="2" ${s} />`;
    return R(0.1, 0.1, 0.9, 0.4, fl) + R(1.02, 0.1, 0.58, 0.6, st) + R(0.1, 0.85, 0.45, 0.45, st) + `<text x="${x + 1.31*pm}" y="${y + 0.45*pm}" text-anchor="middle" font-size="5.2" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Nevera</text>`;
  }
  if (id === "r1-bas") {   // cuatro canecas en fila contra el muro de la escalera
    const pm = w / wM; for (let i = 0; i < 4; i++) g += `<rect x="${x + 0.1*pm}" y="${y + (0.95 + i*0.62)*pm}" width="${0.55*pm}" height="${0.55*pm}" rx="2" ${st} />`;
    return g;
  }
  if (/^r2-[abc]-coc$/.test(id)) {
    // Cocinetas de apartaestudio: mesón de 0,60 m con lavaplatos, 2 puestos de inducción y nevera bajo mesón.
    // 201: muro del hall, 0,10–2,30 m (la puerta entra a 2,80 m). 202: muro del hall, 1,05–3,95 m (puerta a 0,50 m).
    // 203: muro inferior, 0,95–2,95 m (la puerta del hall barre los primeros 0,90 m).
    const dep = 0.6 * pm;
    const [a0, a1, atTop] = id === "r2-a-coc" ? [0.1, 2.3, true] : (id === "r2-b-coc" ? [1.05, 3.95, true] : [0.95, 2.95, false]);
    const cy = atTop ? y + 3 : y + h - dep - 3, X0 = x + a0*pm, X1 = x + a1*pm;
    g += `<rect x="${X0}" y="${cy}" width="${X1 - X0}" height="${dep}" ${fl} />`;
    g += `<rect x="${X0 + 0.12*pm}" y="${cy + 5}" width="${0.5*pm}" height="${dep - 10}" rx="3" ${st} />`;
    for (let i = 0; i < 2; i++) g += `<circle cx="${X1 - 0.35*pm - i*0.3*pm}" cy="${cy + dep/2}" r="${0.1*pm}" ${st} />`;
    g += `<text x="${(X0 + X1)/2}" y="${atTop ? cy + dep + 8 : cy - 4}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Nevera y lavadora</text>`;
    if (id === "r2-b-coc") g += `<rect x="${X1 - dep}" y="${cy + dep}" width="${dep}" height="${0.5*pm}" ${fl} />`;
    return g;
  }
  if (/^r2-[abc]-estar$/.test(id)) {
    // Estar-dormir de apartaestudio: cama doble 2,00 × 1,50, clóset 0,60 × 2,00, sofá 1,90 × 0,80, mesa Ø 0,80 y escritorio 1,20 × 0,55
    const mir = id === "r2-b-estar";
    const items = id === "r2-c-estar"
      ? [["bed", 0.15, 1.4, 2.0, 1.5], ["clo", 0.15, 3.85, 2.0, 0.6], ["sofa", 5.4, 2.6, 1.9, 0.8], ["mesa", 3.8, 1.2, 0.8, 0.8], ["esc", 6.3, 0.2, 1.2, 0.55]]
      : [["bed", 0.15, 0.3, 2.0, 1.5], ["clo", 5.25, 0.3, 0.6, 2.0], ["sofa", 2.5, 3.45, 1.9, 0.8], ["mesa", 4.4, 2.3, 0.8, 0.8], ["esc", 0.15, 3.7, 1.2, 0.55]];
    items.forEach(([k, ix, iy, iw, ih]) => {
      const X = x + (mir ? (w/pm - ix - iw) : ix) * pm, Y = y + iy * pm, W = iw * pm, H = ih * pm;
      if (k === "mesa") { g += `<circle cx="${X + W/2}" cy="${Y + H/2}" r="${W/2}" ${st} />`; return; }
      g += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="${k === "sofa" ? 5 : 2}" ${k === "clo" || k === "bed" ? fl : st} />`;
      if (k === "bed") {
        const px = mir ? X + W - 0.45*pm : X + 0.08*pm;
        g += `<rect x="${px}" y="${Y + 0.12*pm}" width="${0.37*pm}" height="${0.55*pm}" rx="3" ${st} /><rect x="${px}" y="${Y + 0.82*pm}" width="${0.37*pm}" height="${0.55*pm}" rx="3" ${st} />`;
      }
      if (k === "clo") g += `<line x1="${X}" y1="${Y}" x2="${X + W}" y2="${Y + H}" stroke="#18201c" stroke-opacity="0.25" />`;
    });
    return g;
  }
  if (/^r3-[ab]-coc$/.test(id)) {
    // Cocina de apartamento. 201/301: nevera + mesón en los primeros 2,10 m del muro del hall (la puerta entra a 2,65 m).
    // 202/302: puerta a 0,45 m; mesón y nevera de 1,00 m a 4,70 m contra el recibidor + barra hacia la sala.
    const dep = 0.6 * pm, top = /-a-coc$/.test(id);
    if (!top) {
      // 302: cocina lineal contra el muro del 301: lavadora, lavaplatos, inducción y nevera al final. La isla se dibuja en la sala.
      const R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
      g += R(1.25, 1.14, 2.65, 0.6, fl) + R(3.92, 1.06, 0.7, 0.68, st, 2) + R(1.35, 1.2, 0.55, 0.48, st) + R(2.1, 1.22, 0.55, 0.42, st, 3);
      for (let i = 0; i < 4; i++) g += `<circle cx="${x + (3.25 + (i%2)*0.3)*pm}" cy="${y + (1.44 + (i<2?-1:1)*0.13)*pm}" r="${0.08*pm}" ${st} />`;
      g += `<text x="${x + 4.27*pm}" y="${y + 1.44*pm}" text-anchor="middle" font-size="6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Nevera</text>`;
      return g;
    }
    const cy = top ? y + 3 : y + h - dep - 3;
    const x0 = top ? x + 3 : x + 1.0*pm, x1 = top ? x + 2.1*pm : x + w - 3;
    const fx = top ? x0 : x1 - 0.7*pm;
    g += `<rect x="${fx}" y="${cy}" width="${0.7*pm}" height="${0.7*pm}" rx="2" ${st} />`;
    g += `<text x="${fx + 0.35*pm}" y="${cy + 0.42*pm}" text-anchor="middle" font-size="6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Nevera</text>`;
    const cx0 = top ? x0 + 0.72*pm : x0, cx1 = top ? x1 : x1 - 0.72*pm;
    g += `<rect x="${cx0}" y="${cy}" width="${cx1 - cx0}" height="${dep}" ${fl} />`;
    g += `<rect x="${cx0 + 0.1*pm}" y="${cy + 6}" width="${0.55*pm}" height="${dep - 12}" rx="3" ${st} />`;
    for (let i = 0; i < 4; i++) g += `<circle cx="${cx1 - 0.45*pm + (i%2)*0.28*pm}" cy="${cy + dep/2 + (i<2?-1:1)*0.13*pm}" r="${0.08*pm}" ${st} />`;
    if (top) g += `<rect x="${x + 3}" y="${cy + 0.72*pm}" width="${dep}" height="${h - 0.72*pm - 6}" ${fl} />`;
    if (!top) g += `<rect x="${x + 0.6*pm}" y="${y + 4}" width="${w - 1.2*pm}" height="${0.4*pm}" ${fl} />`;
    return g;
  }
  if (id === "r3-coc") {
    // Cocina en L al patio + zona de ropas (isla en tu casa)
    g += `<rect x="${x+6}" y="${y+6}" width="${w-12}" height="14" ${fl} />`;
    g += `<rect x="${x+6}" y="${y+20}" width="14" height="${h*0.46}" ${fl} />`;
    g += `<rect x="${x+w-30}" y="${y+h-34}" width="22" height="22" rx="3" ${st} />`;
    return g;
  }
  if (id === "r1-garaje") {

    const pm = w / wM, cw = 1.85 * pm, ch = 4.6 * pm;
    [[0.15, "301 arriba", "302 abajo"], [2.75, "Tuyo arriba", "Tuyo abajo"]].forEach(([bx, lab, lab2]) => {
      const X = x + bx * pm, bw = 2.6 * pm;
      g += `<rect x="${X}" y="${y + 0.3*pm}" width="${bw}" height="${5.2*pm}" fill="#18201c" fill-opacity="0.05" stroke="#18201c" stroke-opacity="0.45" stroke-dasharray="5 3" />`;
      g += `<rect x="${X + (bw-cw)/2}" y="${y + 0.6*pm}" width="${cw}" height="${ch}" rx="10" ${fl} />`;
      g += `<rect x="${X + (bw-cw)/2 + 5}" y="${y + 0.6*pm + ch*0.22}" width="${cw-10}" height="${ch*0.5}" rx="5" ${st} />`;
      g += `<text x="${X + bw/2}" y="${y + 0.6*pm + 12}" text-anchor="middle" font-size="7" font-weight="700" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">${lab}</text>`;
      g += `<text x="${X + bw/2}" y="${y + 0.6*pm + 22}" text-anchor="middle" font-size="6.6" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${lab2}</text>`;
      // carro de abajo (en el foso), punteado y corrido para que se lea que está debajo
      g += `<rect x="${X + (bw-cw)/2 + 4}" y="${y + 0.6*pm + 4}" width="${cw}" height="${ch}" rx="10" fill="none" stroke="#18201c" stroke-opacity="0.35" stroke-dasharray="3 3" />`;
    });
    // Entrada de carros desde la calle: puerta enrollable de 5,0 m (línea roja) + flechas de entrada a cada plataforma
    g += `<line x1="${x + 0.35*pm}" y1="${y+h-2}" x2="${x + 5.15*pm}" y2="${y+h-2}" stroke="#9a3f25" stroke-width="4" stroke-dasharray="7 3" />`;
    g += `<rect x="${x + 0.9*pm}" y="${y + h - 0.6*pm}" width="${3.7*pm}" height="15" rx="7" fill="#ffffff" stroke="#9a3f25" stroke-width="1" />`;
    g += `<text x="${x + 2.75*pm}" y="${y + h - 0.6*pm + 10.5}" text-anchor="middle" font-size="7" font-weight="700" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#9a3f25">▲ Entrada de carros, 4,80 m</text>`;
    return g;
  }
  if (id === "r1-parq") {

    const pmy = h / 13.7;
    const cupos = [[0, 2.5, "302"], [2.5, 2.5, "301"], [5.0, 2.5, "202"], [7.5, 2.5, "201"], [10.0, 3.7, "TU CASA · PMR"]];
    cupos.forEach(([y0, ch, lab]) => {
      const Y = y + y0 * pmy, H = ch * pmy;
      g += `<line x1="${x}" y1="${Y + H}" x2="${x + w}" y2="${Y + H}" stroke="#18201c" stroke-opacity="0.55" stroke-width="1.2" />`;
      g += `<rect x="${x + 0.35*pmy}" y="${Y + (H - 1.85*pmy)/2}" width="${4.4*pmy}" height="${1.85*pmy}" rx="7" ${fl} />`;
      g += `<text x="${x + w/2}" y="${Y + 0.5*pmy + 3}" text-anchor="middle" font-size="7.5" font-family="Archivo, Helvetica, Arial, sans-serif" font-weight="700" fill="#4d5852">${lab}</text>`;
      if (ch > 3) g += `<rect x="${x + 0.2*pmy}" y="${Y + H - 1.2*pmy}" width="${w - 0.4*pmy}" height="${1.15*pmy}" fill="none" stroke="#18201c" stroke-opacity="0.4" stroke-dasharray="3 3" />`;
    });
    return g;
  }
  if (id === "r1-via") {
    const cx = x + w / 2;
    for (let yy = y + 30; yy < y + h - 20; yy += 70) g += `<path d="M ${cx} ${yy + 22} L ${cx} ${yy} M ${cx - 6} ${yy + 8} L ${cx} ${yy} L ${cx + 6} ${yy + 8}" stroke="#18201c" stroke-opacity="0.35" fill="none" stroke-width="1.3" />`;
    return g;
  }
  if (id === "r1-dep") {   // seis depósitos en dos filas, pasillo de 1,10 m al centro y cuarto de bombas al fondo
    const N = (a, b, c, d) => `<line x1="${x + a*pm}" y1="${y + b*pm}" x2="${x + c*pm}" y2="${y + d*pm}" stroke="#18201c" stroke-width="1.8" />`, T = (a, b, t) => `<text x="${x + a*pm}" y="${y + b*pm}" text-anchor="middle" font-size="7" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">${t}</text>`;
    const fila = (cortes, y0, y1, frente) => { for (let i = 1; i < cortes.length - 1; i++) g += N(cortes[i], y0, cortes[i], y1); for (let i = 0; i < cortes.length - 1; i++) { const c = (cortes[i] + cortes[i + 1]) / 2; g += N(cortes[i], frente, c - 0.35, frente) + N(c + 0.35, frente, cortes[i + 1], frente) + `<line x1="${x + (c - 0.35)*pm}" y1="${y + frente*pm}" x2="${x + (c + 0.35)*pm}" y2="${y + frente*pm}" stroke="#9a3f25" stroke-width="1.1" stroke-dasharray="3 2" />`; } };
    fila([0.06, 1.82, 3.59, 5.35], 0.06, 1.6, 1.6); fila([0.06, 1.47, 2.88, 4.29, 5.35], 2.7, 4.34, 2.7);
    [[0.94, 0.95], [2.7, 0.95], [4.47, 0.95], [0.76, 3.6], [2.17, 3.6], [3.58, 3.6]].forEach(([a, b], i) => { g += T(a, b, i + 1); });
    g += `<rect x="${x + 4.5*pm}" y="${y + 3.05*pm}" width="${0.55*pm}" height="${0.45*pm}" ${fl} /><rect x="${x + 4.5*pm}" y="${y + 3.65*pm}" width="${0.55*pm}" height="${0.45*pm}" ${fl} />` + T(4.82, 4.25, "Bombas");
    return g;
  }
  if (id === "r1-loc2") {
    g += `<rect x="${x+8}" y="${y+10}" width="12" height="${h-24}" ${fl} />`;
    g += `<rect x="${x+w-20}" y="${y+10}" width="12" height="${h-24}" ${fl} />`;
    g += `<rect x="${x+w*0.26}" y="${y+h*0.42}" width="${w*0.48}" height="18" rx="3" ${st} />`;
    return g;
  }
  if (id === "r1-paso") {
    // Paso vertical de 1,10 m: flecha de entrada desde la reja de la calle hasta el cuarto de motos y bicis
    const cx = x + w*0.32;
    g += `<line x1="${cx}" y1="${y + h - 8}" x2="${cx}" y2="${y + 14}" stroke="#9a3f25" stroke-width="1.6" stroke-dasharray="6 4" />`;
    g += `<path d="M ${cx - 5} ${y + 22} L ${cx} ${y + 12} L ${cx + 5} ${y + 22} Z" fill="#9a3f25" />`;
    g += `<text x="${x + w*0.72}" y="${y + h*0.74}" text-anchor="middle" font-size="6.4" font-weight="700" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#9a3f25" transform="rotate(-90 ${x + w*0.72} ${y + h*0.74})" dy="2">Motos y bicis</text>`;
    return g;
  }
  if (id === "r1-vest" || id === "r2-hall" || id === "r3-hall" || id === "r4-hall" || id === "r3-pas" || id === "r4-pas" || id === "r4-pasi" || id === "r2-a-pas" || id === "r2-b-pas" || id === "r3-a-pas" || id === "r1-paso") {
    g += `<line x1="${x+10}" y1="${y+h/2}" x2="${x+w-10}" y2="${y+h/2}" stroke="#1f5a43" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="5 4" />`;
    if (id === "r3-a-pas" || id === "r4-hall") {   // clóset con lavadora-secadora; en el piso 4, mueble de llaves y clóset de abrigos
      const pm = w / wM; const R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
      g += id === "r3-a-pas" ? R(0.45, 0.07, 2.4, 0.6, fl) + R(0.55, 0.13, 0.55, 0.48, st) : R(0.16, 0.2, 0.35, 1.2, fl);
    }
    return g;
  }
  if (id === "r2-e1") {
    // Loft doble fachada 3,0 × 11,0 m: cama al patio, baño+cocina centro, sala/escritorio a calle
    g += `<rect x="${x+14}" y="${y+16}" width="${w-28}" height="${h*0.22}" rx="4" ${fl} />`;
    g += `<rect x="${x+8}" y="${y+h*0.36}" width="${w*0.42}" height="${h*0.22}" ${st} />`;
    g += `<rect x="${x+w-20}" y="${y+h*0.38}" width="12" height="${h*0.20}" ${fl} />`;
    g += `<rect x="${x+12}" y="${y+h*0.72}" width="${w-24}" height="${h*0.16}" rx="4" ${fl} />`;
    return g;
  }
  if (id === "r2-c" || id === "r3-ppal" || id === "r4-ppal") {
    // Estudio patio 4,7 × 6,0 m o Suite Principal: cama amplia + baño/closet lateral + mesa
    g += `<rect x="${x+14}" y="${y+14}" width="${w*0.48}" height="${h*0.42}" rx="5" ${fl} />`;
    g += `<rect x="${x+w*0.68}" y="${y+10}" width="${w*0.26}" height="${h*0.48}" ${st} />`;
    g += `<rect x="${x+16}" y="${y+h-34}" width="${w*0.52}" height="20" rx="3" ${fl} />`;
    return g;
  }
  if (id === "r3-b-alc1" || id === "r3-b-alc2") {
    // Alcobas del 302: cama contra el muro, clóset y mesas, con el giro de la puerta libre
    const m = w / wM, R = (a, b, c, d, k, r) => `<rect x="${x + a*m}" y="${y + b*m}" width="${c*m}" height="${d*m}" rx="${r || 2}" ${k ? fl : st} />`;
    if (id === "r3-b-alc1") g += R(0.84, 1.2, 2.0, 1.6, 0, 4) + R(2.38, 1.3, 0.4, 0.62, 1) + R(2.38, 2.08, 0.4, 0.62, 1) + R(2.42, 0.7, 0.42, 0.42) + R(2.42, 2.88, 0.42, 0.42) + R(1.04, 3.93, 1.8, 0.58, 1);
    else g += R(0.84, 3.0, 2.0, 1.6, 0, 4) + R(2.38, 3.1, 0.4, 0.62, 1) + R(2.38, 3.88, 0.4, 0.62, 1) + R(2.42, 2.5, 0.42, 0.42) + R(2.42, 4.68, 0.42, 0.42) + R(2.26, 0.25, 0.58, 2.1, 1) + R(0.1, 5.0, 0.55, 1.3, 1) + R(1.6, 5.5, 0.7, 0.7, 0, 8);
    return g;
  }
  if (id === "r4-alc2" || id === "r2-b-alc2" || id === "r3-b-alc2") {
    // Suite 1 alcoba o Apto 401: alcoba izq + sala/cocina derecha
    g += `<line x1="${x+w*0.46}" y1="${y+6}" x2="${x+w*0.46}" y2="${y+h-6}" stroke="#18201c" stroke-opacity="0.32" stroke-dasharray="4 3" />`;
    g += `<rect x="${x+14}" y="${y+18}" width="${w*0.34}" height="${h*0.54}" rx="5" ${fl} />`;
    g += `<rect x="${x+w*0.52}" y="${y+14}" width="${w*0.40}" height="18" ${fl} />`;
    g += `<rect x="${x+w*0.54}" y="${y+h*0.54}" width="${w*0.36}" height="${h*0.30}" rx="4" ${st} />`;
    return g;
  }
  if (id === "r4-a2") {
    // Apto 402 (2 Hab doble fachada 4,7 × 11,0 m): alcoba patio + sala/cocina centro + alcoba calle
    g += `<rect x="${x+16}" y="${y+14}" width="${w-32}" height="${h*0.22}" rx="5" ${fl} />`;
    g += `<rect x="${x+12}" y="${y+h*0.38}" width="${w-24}" height="${h*0.22}" rx="4" ${st} />`;
    g += `<rect x="${x+16}" y="${y+h*0.70}" width="${w-32}" height="${h*0.22}" rx="5" ${fl} />`;
    return g;
  }
  if (id === "r4-lav" || id === "r5-ropas") {
    for (let i = 0; i < 3; i++) g += `<rect x="${x+8 + i*((w-24)/3)}" y="${y+10}" width="${Math.max(14, (w-32)/3)}" height="${Math.min(26, h*0.45)}" rx="3" ${fl} />`;
    return g;
  }
  if (id === "r3-b-pas") return `<line x1="${x + w/2}" y1="${y + 0.35*w/wM}" x2="${x + w/2}" y2="${y + 0.62*w/wM}" stroke="#1f5a43" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="5 4" />`;
  if (id === "r3-b-sala") {              // 4,70 × 4,60 m: isla con tres butacos, comedor redondo para cuatro y sala junto a la ventana
    const pm = w / wM, R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
    const C = (a, b, r, s) => `<circle cx="${x + a*pm}" cy="${y + b*pm}" r="${r*pm}" ${s} />`;
    g += R(1.6, 3.8, 2.2, 0.75, fl, 3) + C(2.05, 3.52, 0.18, st) + C(2.7, 3.52, 0.18, st) + C(3.35, 3.52, 0.18, st);
    g += C(1.15, 1.45, 0.5, fl) + R(3.75, 0.55, 0.85, 2.1, st, 5) + R(4.38, 0.55, 0.22, 2.1, st, 3) + R(2.75, 1.1, 0.5, 1.0, fl, 5);
    [[0.94, 0.47], [0.94, 2.01], [0.12, 1.24], [1.76, 1.24]].forEach(([a, b]) => { g += R(a, b, 0.42, 0.42, st, 4); });
    g += `<circle cx="${x + 4.4*pm}" cy="${y + 0.3*pm}" r="${0.16*pm}" fill="#1f5a43" fill-opacity="0.3" stroke="#1f5a43" />`;
    return g;
  }
  if (id === "r3-sala" || id === "r4-sala" || id === "r2-a-sala" || id === "r2-b-sala" || id === "r3-a-sala" || id === "r3-b-sala") {
    // Gran Sala-Comedor + Cocina con Isla (8,0 × 5,0 m)
    g += `<rect x="${x+16}" y="${y+14}" width="${w*0.34}" height="16" ${fl} />`;
    g += `<rect x="${x+24}" y="${y+48}" width="${w*0.28}" height="22" rx="3" ${fl} />`;
    g += `<rect x="${x+w*0.52}" y="${y+20}" width="${w*0.38}" height="34" rx="5" ${st} />`;
    g += `<rect x="${x+w*0.46}" y="${y+h-62}" width="${w*0.44}" height="44" rx="6" ${fl} />`;
    return g;
  }
  if (id === "r4-terr") {
    // Terraza 7,30 × 2,40 m: jardinera + baranda de vidrio a la calle, sala exterior bajo pérgola y BBQ
    const pm = w / wM; const R = (a, b, c, d, s, r) => `<rect x="${x + a*pm}" y="${y + b*pm}" width="${c*pm}" height="${d*pm}" rx="${r || 0}" ${s} />`;
    g += R(0.08, 1.88, 7.14, 0.42, 'fill="#1f5a43" fill-opacity="0.18" stroke="#1f5a43" stroke-dasharray="3 2"') + `<line x1="${x+3}" y1="${y+h-3}" x2="${x+w-3}" y2="${y+h-3}" stroke="#9a3f25" stroke-width="3" />`;
    g += R(0.25, 0.14, 2.1, 0.8, st, 5) + R(0.25, 0.14, 2.1, 0.22, st, 4) + R(0.85, 1.15, 0.9, 0.45, fl, 3) + R(6.6, 0.12, 0.6, 0.55, fl, 2);
    g += `<circle cx="${x+4.7*pm}" cy="${y+0.98*pm}" r="${0.45*pm}" ${fl} />` + [[4.02, 0.98], [5.38, 0.98], [4.7, 0.32], [4.7, 1.62]].map(c => `<circle cx="${x+c[0]*pm}" cy="${y+c[1]*pm}" r="${0.2*pm}" ${st} />`).join("");
    return g;
  }
  if (id === "r3-alc2" || id === "r3-alc3" || id === "r4-alc3" || id === "r2-a-alc1" || id === "r2-a-alc2" || id === "r2-b-alc1" || id === "r3-a-alc1" || id === "r3-a-alc2" || id === "r3-b-alc1") {
    g += `<rect x="${x+14}" y="${y+16}" width="${w-28}" height="${h*0.46}" rx="4" ${fl} />`;
    g += `<rect x="${x+12}" y="${y+h-36}" width="${w-24}" height="20" rx="2" ${st} />`;
    return g;
  }
  return g;
}

// Crisp Monochrome Enlarged 1:25 Architectural Detail CAD Blueprint for EVERY SINGLE ROOM & BATHROOM

// Tienda de ropa Urban Style, local de 8 × 16 m
function mueblesTienda(id, x, y, m) {
  const st = 'stroke="#18201c" stroke-opacity="0.50" fill="none" stroke-width="1.1"', fl = 'fill="#18201c" fill-opacity="0.09" stroke="#18201c" stroke-opacity="0.46" stroke-width="1.05"';
  const R = (a, b, c, d, f, r) => `<rect x="${x + a*m}" y="${y + b*m}" width="${c*m}" height="${d*m}" rx="${r || 2}" ${f ? fl : st} />`;
  const C = (a, b, r, f) => `<circle cx="${x + a*m}" cy="${y + b*m}" r="${r*m}" ${f ? fl : st} />`;
  const L = (a, b, c, d, w) => `<path d="M${x + a*m} ${y + b*m} L${x + c*m} ${y + d*m}" stroke="#18201c" stroke-opacity="0.5" stroke-width="${w || 0.8}" fill="none" />`;
  // perchero: el mueble y las prendas colgadas
  const P = (a, b, c, d) => { let g = R(a, b, c, d, 1); for (let k = 0.12; k < d - 0.05; k += 0.14) g += L(a + 0.07, b + k, a + c - 0.07, b + k); return g; };
  const isla = (a, b, c, d) => P(a, b, c / 2 - 0.03, d) + P(a + c / 2 + 0.03, b, c / 2 - 0.03, d);
  const mani = xs => xs.map(a => C(a, 0.75, 0.2, 1) + L(a - 0.26, 0.75, a + 0.26, 0.75, 1.6)).join("");
  switch (id) {
    case "t-nue": return P(0.16, 0.1, 0.5, 2.8) + R(1.7, 0.4, 1.3, 0.7, 1) + R(1.7, 1.95, 1.3, 0.7, 1) + [1.85, 2.25, 2.65].map(a => R(a, 0.52, 0.28, 0.44) + R(a, 2.07, 0.28, 0.44)).join("");
    case "t-caja": return R(0.3, 1.0, 0.6, 1.9, 1) + L(0.3, 2.1, 0.9, 2.1) + R(1.89, 0.2, 0.35, 2.6, 1) + C(1.4, 1.7, 0.2);
    case "t-dama": return P(0.16, 0.1, 0.5, 3.3) + isla(1.7, 0.6, 0.85, 2.6);
    case "t-prom": return isla(0.85, 0.4, 0.9, 2.45) + isla(0.85, 2.95, 0.9, 2.55);
    case "t-nin": return P(0.16, 0.25, 0.5, 2.0) + isla(1.7, 0.4, 0.85, 1.6);
    case "t-hom": return P(2.04, 0.12, 0.5, 3.35) + isla(0.15, 0.4, 0.85, 2.7);
    case "t-bol": return R(2.2, 0.1, 0.34, 2.1, 1) + R(0.15, 0.45, 0.85, 1.4, 1) + [[0.38, 0.8], [0.78, 0.8], [0.38, 1.5], [0.78, 1.5]].map(c => C(c[0], c[1], 0.14)).join("");
    case "t-jean": return R(2.54, 0.1, 0.4, 2.4, 1) + R(1.35, 0.1, 1.19, 0.4, 1) + [0.5, 0.9, 1.3, 1.7, 2.1].map(b => L(2.54, b, 2.94, b)).join("") + [1.75, 2.15].map(a => L(a, 0.1, a, 0.5)).join("");
    case "t-prob": { let g = L(1.6, 0.06, 1.6, 1.6, 2.2) + L(0.15, 1.6, 0.5, 1.6, 2.2); [2.6, 3.6, 4.6].forEach(a => g += L(a, 0.06, a, 1.2, 2.2)); g += `<path d="M${x + 0.5*m} ${y + 1.6*m} H${x + 1.6*m} M${x + 1.6*m} ${y + 1.2*m} H${x + 4.6*m}" stroke="#9a3f25" stroke-width="1.4" stroke-dasharray="3 2" fill="none" />`; [1.7, 2.7, 3.7].forEach(a => g += R(a, 0.1, 0.8, 0.3)); return g + R(0.2, 0.1, 0.9, 0.35) + R(1.95, 2.1, 1.4, 0.42, 1, 4); }
    case "t-ent": return `<path d="M${x + 0.1*m} ${y + 1.36*m} H${x + 3.1*m}" stroke="#9a3f25" stroke-width="1.6" stroke-dasharray="6 3" fill="none" />`;
    case "t-vi": case "t-vd": return R(0.2, 0.3, 2.0, 0.95) + mani([0.65, 1.75]);
    case "t-bod": return R(0.16, 0.16, 4.3, 0.5, 1) + R(0.16, 0.66, 0.5, 2.2, 1) + R(1.5, 2.2, 1.3, 0.65) + R(3.1, 2.4, 0.9, 0.45, 1) + [3.4, 3.7].map(a => L(a, 2.4, a, 2.85)).join("") + [1.2, 2.2, 3.2].map(a => L(a, 0.16, a, 0.66)).join("") + C(2.15, 1.95, 0.18);
    case "t-paso": return R(0.3, 0.16, 0.6, 0.15, 1);
    case "t-bano": return R(0.35, 0.16, 0.42, 0.2, 1) + R(0.38, 0.36, 0.36, 0.45, 1, 7) + R(1.25, 0.16, 0.49, 0.45) + R(1.34, 1.0, 0.4, 0.45) + C(1.54, 1.22, 0.12) + `<circle cx="${x + 0.86*m}" cy="${y + 2.05*m}" r="${0.75*m}" fill="#9a3f25" fill-opacity="0.05" stroke="#9a3f25" stroke-opacity="0.7" stroke-width="1" stroke-dasharray="4 3" />`;
  }
  return "";
}
