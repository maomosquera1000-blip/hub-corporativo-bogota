// Muebles y aparatos de cada espacio, a escala. Lo usan la página y las láminas.
function drawRoomFurniture(id, x, y, w, h, wM, hM) {
  const st = 'stroke="#18201c" stroke-opacity="0.50" fill="none" stroke-width="1.1"';
  const fl = 'fill="#18201c" fill-opacity="0.09" stroke="#18201c" stroke-opacity="0.46" stroke-width="1.05"';

  if (/^r3-a-(coc|sala|alc1|alc2|bano)$/.test(id)) {
    let g = "";
    const pm = w / wM, R = (rx, ry, rw, rh, kind, r) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="${r || 2}" ${kind === "f" ? fl : st} />`;
    const C = (cx, cy, r) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${st} />`;
    const T = (tx, ty, t) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${t}</text>`;
    if (id === "r3-a-coc") {            // 3,20 × 2,20 m: cocina en L + península-barra hacia la sala
      g += R(0, 0, 1.9, 0.6, "f") + R(0, 0.6, 0.6, 1.6, "f") + R(0.6, 1.65, 1.3, 0.5, "f");
      g += R(0.1, 0.65, 0.4, 0.55) + T(1.0, 0.4, "Cocina") + T(1.25, 1.55, "Barra");
    } else if (id === "r3-a-sala") {    // 3,20 × 4,40 m: butacos de barra, comedor redondo, sala; corrediza de vidrio al estudio
      g += C(0.9, 0.3, 0.17) + C(1.5, 0.3, 0.17);
      g += C(2.1, 1.25, 0.5) + C(1.45, 1.25, 0.15) + C(2.75, 1.25, 0.15) + C(2.1, 0.62, 0.15) + C(2.1, 1.88, 0.15);
      g += R(0.1, 2.3, 0.85, 1.95, "f", 4) + R(1.35, 2.95, 0.7, 0.8, "s", 3) + C(2.65, 3.85, 0.3);
      g += `<line x1="${x + w - 1.5}" y1="${y + 1.0*pm}" x2="${x + w - 1.5}" y2="${y + 3.4*pm}" stroke="#5f9aa8" stroke-width="3.2" stroke-dasharray="7 3" />`;
    } else if (id === "r3-a-alc1") {    // 2,90 × 4,60 m: estudio / huéspedes
      g += R(1.95, 0.05, 0.9, 0.6, "f") + R(2.0, 1.25, 0.8, 2.0, "f", 4) + R(0.55, 4.0, 1.7, 0.5, "f") + C(1.4, 3.6, 0.22);
      g += `<line x1="${x + 1.5}" y1="${y + 1.2*pm}" x2="${x + 1.5}" y2="${y + 3.6*pm}" stroke="#5f9aa8" stroke-width="3.2" stroke-dasharray="7 3" />`;
      g += T(2.4, 3.45, "Sofá cama");
    } else if (id === "r3-a-alc2") {    // 2,90 × 4,60 m: cabecero contra el muro izquierdo, clóset de nogal a la derecha de la puerta, butaca junto a la ventana
      g += R(2.3, 0.1, 0.6, 1.6, "f") + R(0, 1.8, 2.0, 1.6, "s", 4) + R(0, 1.75, 0.12, 1.7, "f", 2);
      g += R(0.05, 1.3, 0.4, 0.4, "s") + R(0.05, 3.5, 0.4, 0.4, "s") + C(2.45, 4.1, 0.3) + T(1.1, 2.7, "Cama") + T(2.6, 1.0, "Clóset");
    } else if (id === "r3-a-bano") {    // 2,00 × 2,00 m: mueble flotante y sanitario suspendido al norte, ducha a ras al fondo con vidrio fijo
      g += R(0.15, 0.03, 0.85, 0.48, "f") + R(1.1, 0.03, 0.4, 0.55, "s", 6);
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
      g += R(2.7, 1.3, 2.0, 1.8, "f", 4);                       // cama king (cabecera contra el muro derecho)
      g += R(4.2, 1.45, 0.4, 0.6, "s", 3) + R(4.2, 2.25, 0.4, 0.6, "s", 3);   // almohadas
      g += R(4.2, 0.75, 0.45, 0.45, "s") + R(4.2, 3.2, 0.45, 0.45, "s");      // mesas de noche
      g += R(0.35, 0.35, 0.8, 0.8, "s", 8);                      // sillón de lectura junto al ventanal
      g += R(0.1, 1.6, 0.4, 1.7, "f");                           // mueble de TV
      g += T(3.7, 3.95, "Cama king");
    } else if (id === "r4-vest") {
      g += R(0.05, 0.1, 0.6, 1.8, "f") + R(2.85, 0.1, 0.6, 1.8, "f");          // clósets a los dos lados
      for (let i = 0; i < 6; i++) { g += `<line x1="${x + 0.12*pm}" y1="${y + (0.25 + i*0.28)*pm}" x2="${x + 0.58*pm}" y2="${y + (0.25 + i*0.28)*pm}" stroke="#18201c" stroke-opacity="0.3" />`; g += `<line x1="${x + 2.92*pm}" y1="${y + (0.25 + i*0.28)*pm}" x2="${x + 3.38*pm}" y2="${y + (0.25 + i*0.28)*pm}" stroke="#18201c" stroke-opacity="0.3" />`; }
      g += C(1.75, 1.0, 0.22);                                     // puf central
    } else if (id === "r4-bano") {
      g += R(0.08, 1.45, 1.4, 0.5, "f") + C(0.45, 1.7, 0.15) + C(1.1, 1.7, 0.15);   // doble lavamanos
      g += R(0.1, 0.1, 0.42, 0.65, "s", 6);                       // sanitario
      g += R(2.45, 0.08, 0.98, 1.84, "f");                         // ducha 1,20 m con vidrio
      g += `<line x1="${x + 2.45*pm}" y1="${y + 0.08*pm}" x2="${x + 3.43*pm}" y2="${y + 1.92*pm}" stroke="#18201c" stroke-opacity="0.3" />`;
      g += T(2.95, 1.05, "Ducha");
    } else if (id === "r4-bano2") {
      g += R(1.0, 0.06, 0.6, 0.45, "s", 4) + R(1.85, 0.08, 0.42, 0.62, "s", 6);
      g += R(2.5, 0.08, 0.92, 1.44, "f");
      g += `<line x1="${x + 2.5*pm}" y1="${y + 0.08*pm}" x2="${x + 3.42*pm}" y2="${y + 1.52*pm}" stroke="#18201c" stroke-opacity="0.3" />`;
    } else if (id === "r4-alc2") {
      g += R(2.6, 0.65, 2.0, 1.6, "f", 4) + R(4.15, 0.78, 0.38, 0.6, "s", 3) + R(4.15, 1.52, 0.38, 0.6, "s", 3);   // cama queen
      g += R(1.3, 0.05, 1.2, 0.55, "f");                           // clóset
      g += R(0.1, 1.55, 0.55, 1.1, "s");                           // escritorio
    } else if (id === "r4-alc3") {
      g += R(0.05, 0.75, 1.9, 1.4, "f", 4) + R(0.12, 0.85, 0.38, 0.55, "s", 3) + R(0.12, 1.5, 0.38, 0.55, "s", 3);   // cama doble
      g += R(2.35, 2.3, 0.6, 2.2, "f");                            // clóset
      g += R(2.0, 0.08, 0.9, 0.55, "s");                           // escritorio a la ventana
    } else if (id === "r4-coc") {
      g += R(0.05, 0.1, 0.7, 0.7, "s") + T(0.4, 0.5, "Nevera");       // nevera
      g += R(0.05, 0.85, 0.6, 3.0, "f");                           // mesón lateral (horno, inducción, lavaplatos)
      g += R(0.05, 3.85, 2.0, 0.5, "f");                           // mesón hacia la terraza
      g += R(0.15, 1.3, 0.4, 0.5, "s", 3);                          // lavaplatos
      for (let i = 0; i < 4; i++) g += C(0.25 + (i % 2) * 0.25, 2.35 + Math.floor(i / 2) * 0.27, 0.09);   // inducción
      g += R(1.35, 1.1, 0.9, 2.0, "f") + T(1.8, 2.15, "Isla");     // isla
      for (let i = 0; i < 3; i++) g += C(2.55, 1.45 + i * 0.65, 0.18);   // butacos
    } else if (id === "r4-sala") {
      g += R(0.35, 0.45, 1.8, 0.9, "f", 3);                        // comedor 6 puestos
      [[0.65, 0.25], [1.25, 0.25], [1.85, 0.25], [0.65, 1.55], [1.25, 1.55], [1.85, 1.55]].forEach(([cx, cy]) => g += C(cx, cy, 0.17));
      g += R(1.9, 2.0, 2.2, 0.85, "s", 6);                         // sofá mirando a la terraza
      g += R(2.5, 3.1, 1.0, 0.5, "f", 3);                          // mesa de centro
      g += C(3.9, 1.3, 0.35);                                      // poltrona
    }
    return g;
  }
  const pm = (wM && wM > 0) ? (w / wM) : Math.min(w, h) / 3;
  let g = "";

  if (id.endsWith("-core")) {

    const sx = x + 3, sw = 2.5 * pm - 4;
    const fw = (sw - 0.1 * pm) / 2;
    const land = 1.2 * pm;
    const landF = 1.2 * pm;
    g += `<rect x="${sx}" y="${y+3}" width="${sw}" height="${land - 3}" ${st} />`;
    g += `<line x1="${sx + fw + 0.05*pm}" y1="${y + land}" x2="${sx + fw + 0.05*pm}" y2="${y + h - landF}" stroke="#18201c" stroke-opacity="0.5" stroke-width="1.2" />`;
    g += `<line x1="${sx}" y1="${y + h - landF}" x2="${sx + sw}" y2="${y + h - landF}" stroke="#18201c" stroke-opacity="0.5" stroke-width="1.2" />`;
    const steps = 8, run = (h - land - landF) / steps;
    for (let i = 0; i <= steps; i++) {
      const sy = y + land + i * run;
      g += `<line x1="${sx}" y1="${sy}" x2="${sx + fw}" y2="${sy}" stroke="#18201c" stroke-opacity="0.34" />`;
      g += `<line x1="${sx + fw + 0.1*pm}" y1="${sy}" x2="${sx + sw}" y2="${sy}" stroke="#18201c" stroke-opacity="0.34" />`;
    }
    g += `<text x="${sx + sw/2}" y="${y + land - 6}" text-anchor="middle" font-size="7.2" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Escalera</text>`;
    const ex = x + 2.5 * pm + 3, ew = 1.8 * pm - 6, eh = Math.min(h - 22, 2.6 * pm);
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
  if (id === "e1-cafe" || id === "r1-cafe") {
    g += `<rect x="${x+8}" y="${y+18}" width="18" height="${h-58}" ${fl} />`;
    for (let i = 0; i < 4; i++) {
      const cy = y + 38 + i * ((h - 86) / 3);
      g += `<circle cx="${x+44}" cy="${cy}" r="10" ${st} /><circle cx="${x+61}" cy="${cy}" r="4.5" ${st} />`;
    }
    g += `<rect x="${x+w-50}" y="${y+38}" width="36" height="${h-92}" rx="4" ${fl} />`;
    g += `<rect x="${x+w-44}" y="${y+50}" width="22" height="24" ${st} />`;
    g += `<rect x="${x+w-44}" y="${y+h-92}" width="22" height="30" ${st} />`;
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
    g += `<path d="M${x+w*0.24} ${y+h-4} A22 22 0 0 1 ${x+w*0.24+22} ${y+h-26}" stroke="#18201c" stroke-opacity="0.35" fill="none" stroke-dasharray="3 2" />`;
    return g;
  }
  if (id === "e1-garaje") {

    const car1W = 1.95 * pm, car1H = 4.25 * pm, car1X = x + 0.18 * pm, carY = y + 0.35 * pm;
    const laneX = x + 2.40 * pm, laneW = 1.20 * pm;
    const car2W = 1.95 * pm, car2X = x + 3.95 * pm;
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
  if (id === "r4-bano" || /^r[23]-[abc]-bano$/.test(id)) {
    // Baño de apartamento: ducha 0,90 × 1,20 m, sanitario y lavamanos (sin círculo PMR: es privado)
    const shW = Math.min(0.9*pm, w*0.45), shH = Math.min(1.2*pm, h - 8);
    g += `<rect x="${x + w - shW - 4}" y="${y + 4}" width="${shW}" height="${shH}" ${fl} />`;
    g += `<line x1="${x + w - shW - 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + 4 + shH}" stroke="#18201c" stroke-opacity="0.35" stroke-width="0.9" />`;
    g += `<rect x="${x + 5}" y="${y + 5}" width="${0.4*pm}" height="${0.55*pm}" rx="6" ${st} />`;
    g += `<rect x="${x + 5}" y="${y + h - 0.5*pm - 5}" width="${0.55*pm}" height="${0.45*pm}" rx="4" ${st} />`;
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
    g += `<rect x="${x+6}" y="${y+5}" width="${wcW}" height="${wcH*0.28}" rx="1.5" ${fl} />`;
    g += `<rect x="${x+6 + wcW*0.08}" y="${y+5 + wcH*0.28}" width="${wcW*0.84}" height="${wcH*0.72}" rx="${wcW*0.35}" ${fl} />`;
    g += `<line x1="${x+4}" y1="${y+5}" x2="${x+4}" y2="${y+5+wcH+6}" stroke="#9a3f25" stroke-width="1.4" />`;
    g += `<line x1="${x+8+wcW}" y1="${y+5}" x2="${x+8+wcW}" y2="${y+5+wcH+6}" stroke="#9a3f25" stroke-width="1.4" stroke-dasharray="3 2" />`;
    if (id === "e4-bh") g += `<rect x="${x+w-0.95*pm}" y="${y+1.15*pm}" width="${0.85*pm}" height="${1.1*pm}" fill="#5d9bab" fill-opacity="0.12" stroke="#5d9bab" stroke-width="1.2" stroke-dasharray="4 3" /><text x="${x+w-0.52*pm}" y="${y+1.75*pm}" text-anchor="middle" font-size="6.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Ducha</text>`;
    // Accessible washbasin
    g += `<rect x="${x+w-sinkW-5}" y="${y+6}" width="${sinkW}" height="${sinkH}" rx="3" ${st} />`;
    g += `<ellipse cx="${x+w-sinkW/2-5}" cy="${y+6+sinkH/2}" rx="${sinkW*0.3}" ry="${sinkH*0.3}" ${st} />`;
    return g;
  }
  if (id.includes("-bh") || id.includes("-bm") || id === "f2-banos") {
    // Multi-fixture Men's / Women's restrooms to scale
    const wcW = Math.max(11, 0.40 * pm), wcH = Math.max(15, 0.66 * pm);
    if (id === "e3-bm" || id === "e5-bm" || id === "f2-banos" || id === "b-bm") {
      // 2 stalls + washbasin
      g += `<rect x="${x+5}" y="${y+5}" width="${w*0.56}" height="${h*0.36}" ${st} />`;
      g += `<rect x="${x+8}" y="${y+8}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      g += `<rect x="${x+5}" y="${y+5+h*0.38}" width="${w*0.56}" height="${h*0.36}" ${st} />`;
      g += `<rect x="${x+8}" y="${y+8+h*0.38}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      g += `<rect x="${x+w-16}" y="${y+h-26}" width="12" height="20" rx="3" ${st} />`;
    } else {
      // Men's: 1 WC stall + urinals
      g += `<rect x="${x+5}" y="${y+5}" width="${w-10}" height="${h*0.42}" ${st} />`;
      g += `<rect x="${x+w/2-wcW/2}" y="${y+8}" width="${wcW}" height="${wcH}" rx="4" ${fl} />`;
      if (id !== "e4-bm") g += `<circle cx="${x+12}" cy="${y+h*0.64}" r="5.5" ${fl} />`;
      if (id !== "e4-bm") g += `<circle cx="${x+12}" cy="${y+h*0.82}" r="5.5" ${fl} />`;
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
  if (id === "f1-c2") {   // mesa redonda baja con tres sillas y espejo
    const pm = w / wM, c = (a, b, r, k) => `<circle cx="${x + a*pm}" cy="${y + b*pm}" r="${r*pm}" ${k ? fl : st} />`;
    return c(1.5, 1.25, 0.5, 1) + c(0.72, 1.25, 0.2) + c(1.9, 0.55, 0.2) + c(1.9, 1.95, 0.2) + `<line x1="${x + 0.5*pm}" y1="${y + 0.14*pm}" x2="${x + 2.6*pm}" y2="${y + 0.14*pm}" stroke="#5d9bab" stroke-width="2.4" />`;
  }
  if (id === "e2-c2" || id === "e2-c3" || id === "e2-c4" || id === "f1-c1" || id === "f1-c2") {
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
  if (id.startsWith("e4-of") || id === "f2-coord") {
    g += `<rect x="${x+16}" y="${y+h-56}" width="${w-32}" height="24" ${fl} />`;
    g += `<circle cx="${x+w/2}" cy="${y+h-22}" r="6" ${st} />`;
    g += `<circle cx="${x+w/2-14}" cy="${y+h-68}" r="5" ${st} /><circle cx="${x+w/2+14}" cy="${y+h-68}" r="5" ${st} />`;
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
  if (id === "e4-mini" || id === "f2-psico") {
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
      g += R(0.3, 1.0, 2.0, 1.4, true) + R(0.3, 2.6, 2.0, 1.4, true);
      g += bar(3.1, 1.0, 3.1, 3.8) + bar(3.7, 1.0, 3.7, 3.8);
      g += R(4.4, 1.0, 0.8, 1.6, false) + C(4.6, 4.5, 0.35) + C(3.6, 4.7, 0.25);
      g += T(1.3, 4.8, "Espejo ▸") + T(2.75, 0.55, "▲ Patio", "#9a3f25");
    } else if (id === "f1-rehab-adult") { // 5,50 × 5,30 m: barras paralelas 3 m, 2 camillas, bici, mesa TO
      g += bar(0.5, 0.5, 0.5, 3.5) + bar(1.2, 0.5, 1.2, 3.5);
      g += R(2.0, 0.4, 0.7, 1.9, true) + R(3.0, 0.4, 0.7, 1.9, true);
      g += R(4.3, 0.4, 0.6, 1.2, false) + R(2.0, 3.4, 1.8, 0.9, true) + T(2.9, 3.95, "Terapia");
    } else if (id === "f1-cafe") {      // 4,50 × 2,50 m: barra de 2,40 m, copias, 4 butacos; abierta solo a la espera
      g += R(0.2, 0.15, 2.4, 0.6, true) + R(3.5, 0.15, 0.8, 0.8, false) + T(3.9, 1.25, "Copias");
      for (let k = 0; k < 4; k++) g += C(0.5 + k*0.6, 1.1, 0.18);
    } else if (id === "f1-acceso") {    // 5,50 × 2,50 m: 2 torniquetes con puerta PMR y lector (izq. terapias, der. formación)
      [0.75, 4.75].forEach(tx => { g += R(tx - 0.55, 0.05, 0.12, 0.6, true) + R(tx + 0.43, 0.05, 0.12, 0.6, true) + `<line x1="${x + (tx-0.43)*pm}" y1="${y + 0.35*pm}" x2="${x + (tx+0.1)*pm}" y2="${y + 0.35*pm}" stroke="#9a3f25" stroke-width="2" />`; });
      g += T(0.9, 1.1, "▲ Terapias", "#9a3f25") + T(4.6, 1.1, "▲ Formación", "#9a3f25") + T(2.75, 1.1, "Archivo", "#9aa3a0");
    } else if (id === "f1-espera") {    // 10,00 × 3,00 m: puerta en x 5,0; recepción a la derecha; 10 sillas + rincón infantil
      g += R(6.2, 0.35, 1.9, 0.55, true) + C(7.15, 1.2, 0.22) + T(7.15, 1.75, "Recepción");
      for (let k = 0; k < 7; k++) g += R(0.3 + k*0.55, 2.0, 0.45, 0.45, false);
      for (let k = 0; k < 3; k++) g += R(8.4 + k*0.52, 2.0, 0.45, 0.45, false);
      g += R(0.2, 0.3, 1.4, 1.0, false) + T(0.9, 0.9, "Niños");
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
    } else if (id === "f2-tall") {      // 7,00 × 5,00 m: 10 mesas de 2 (20 puestos) mirando al tablero del muro derecho
      g += ln(6.8, 0.5, 6.8, 4.5, "#9a3f25");
      for (let c = 0; c < 5; c++) for (let r = 0; r < 2; r++) g += R(1.0 + c*1.1, 0.6 + r*2.2, 0.5, 1.4, true);
    } else if (id === "f2-lab") {       // 7,00 × 4,50 m: 12 PCs contra muros + mesa central
      for (let k = 0; k < 6; k++) { g += R(0.4 + k*1.05, 0.1, 0.7, 0.55, true) + R(0.4 + k*1.05, 3.85, 0.7, 0.55, true); }
      g += R(1.5, 1.5, 4.0, 1.5, false);
    } else if (id === "f2-bib") {       // 7,00 × 3,30 m: estantería, 2 mesas de 4 y barra con 4 puestos
      g += R(6.5, 0.1, 0.4, 3.1, true);
      g += R(1.0, 0.4, 1.4, 0.9, false) + R(3.4, 0.4, 1.4, 0.9, false);
      g += R(0.8, 2.75, 4.8, 0.45, true);
      for (let k = 0; k < 4; k++) g += C(1.4 + k*1.2, 2.4, 0.18);
    } else if (id === "f1-aseo") {      // 5,50 × 1,30 m: poceta + estante + carro
      g += R(0.15, 0.1, 0.55, 0.5, false) + R(1.0, 0.1, 1.6, 0.35, true) + R(2.9, 0.15, 0.55, 0.8, false);
    } else if (id === "f1-res") {       // 5,50 × 1,30 m: canecas por color + guardián; sale al garaje
      for (let k = 0; k < 4; k++) g += R(0.3 + k*0.55, 0.1, 0.45, 0.45, false);
      g += C(2.75, 0.35, 0.12) + T(4.2, 0.75, "▼ Garaje", "#9a3f25");
    } else if (id === "f2-wcm" || id === "f2-wch") { // 2,50 × 1,80 m: cabina a la izquierda, lavamanos junto a la puerta (derecha)
      g += ln(1.1, 0.05, 1.1, 1.75) + R(0.33, 0.95, 0.45, 0.65, true) + R(1.6, 0.08, 0.5, 0.42, false);
      if (id === "f2-wch") g += R(1.65, 1.45, 0.35, 0.3, false);
    } else if (id === "f2-aseo") {      // 2,50 × 1,50 m: poceta y estantes
      g += R(0.1, 0.1, 0.6, 0.5, false) + R(0.1, 0.95, 1.5, 0.4, true);
    } else if (id === "f1-arch") {      // 2,50 × 2,40 m: archivadores con llave + rack
      g += R(0.1, 0.1, 0.5, 1.8, true) + R(1.9, 0.1, 0.5, 0.6, false) + T(2.15, 0.95, "Internet");
    }
    return g;
  }

  if (/^b-(barra|fut|bancas|dj|acc|lounge-izq|lounge-der|coc|paso|bod)$/.test(id)) {
    const pm = w / wM, R = (rx, ry, rw, rh, kind, r) => `<rect x="${x + rx*pm}" y="${y + ry*pm}" width="${rw*pm}" height="${rh*pm}" rx="${r || 2}" ${kind === "f" ? fl : kind === "v" ? 'fill="#1f5a43" fill-opacity="0.30" stroke="#1f5a43" stroke-opacity="0.8" stroke-width="1.05"' : kind === "d" ? 'fill="#9a3f25" fill-opacity="0.16" stroke="#9a3f25" stroke-width="1.2"' : st} />`;
    const C = (cx, cy, r, kind) => `<circle cx="${x + cx*pm}" cy="${y + cy*pm}" r="${r*pm}" ${kind === "f" ? fl : st} />`;
    const T = (tx, ty, t) => `<text x="${x + tx*pm}" y="${y + ty*pm}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#6d7872">${t}</text>`;
    const chair = (cx, cy) => R(cx - 0.22, cy - 0.22, 0.44, 0.44, "s", 4);
    if (id === "b-barra") {            // 3,20 × 6,80 m: contrabarra, paso del bartender 1,0 m, barra de 6,0 m a 1,05 m, 8 butacos a 0,80 m
      g += R(0, 0.5, 0.5, 6.3, "f") + R(1.5, 0.8, 0.7, 6.0, "f");
      for (let i = 0; i < 8; i++) { const cy = 1.1 + i * 0.8; g += C(2.55, cy, 0.21) + `<path d="M ${x + 2.78*pm} ${y + (cy - 0.17)*pm} Q ${x + 2.9*pm} ${y + cy*pm} ${x + 2.78*pm} ${y + (cy + 0.17)*pm}" stroke="#18201c" stroke-opacity="0.6" stroke-width="1.6" fill="none" />`; }
      g += T(1.0, 5.4, "Barra 6,0 m");
    } else if (id === "b-coc") {        // 2,20 × 1,90 m: mesón inox en L, nevera bajo mesón, hornito, lavaplatos 2 pozos, lavamanos
      g += R(0, 0, 0.6, 1.9, "f") + R(0.6, 1.3, 1.6, 0.6, "f") + R(0.08, 0.15, 0.44, 0.5) + R(1.5, 1.38, 0.62, 0.44) + C(0.3, 1.25, 0.12);
      g += T(1.25, 0.75, "Tapas frías");
    } else if (id === "b-paso") {       // 1,00 × 1,90 m: paso libre a la salida de emergencia izquierda
      g += T(0.5, 1.0, "1,00") + T(0.5, 1.4, "▼");
    } else if (id === "b-bod") {        // 3,20 × 2,50 m: barriles, CO₂ y clóset de mobiliario del modo rumba
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) g += C(0.4 + c * 0.55, 0.4 + r * 0.55, 0.22, "f");
      g += R(2.0, 0.1, 1.2, 0.6, "s", 2) + T(2.6, 0.48, "Clóset");
    } else if (id === "b-fut") {        // 6,80 × 5,70 m: 3 reservados con banca al muro derecho + 2 mesas de 4; pasillo 1,70 m junto a la barra
      g += R(6.25, 1.5, 0.55, 4.2, "v", 3);
      [2.2, 3.6, 5.0].forEach(cy => { g += R(5.5, cy - 0.35, 0.7, 0.7, "f", 3) + chair(5.1, cy - 0.25) + chair(5.1, cy + 0.25); });
      [2.05, 4.15].forEach(cy => { g += R(2.25, cy - 0.4, 0.8, 0.8, "f", 3) + chair(1.95, cy) + chair(3.35, cy) + chair(2.65, cy - 0.7) + chair(2.65, cy + 0.7); });
      g += `<rect x="${x + 1.75*pm}" y="${y + 1.15*pm}" width="${3.05*pm}" height="${3.95*pm}" rx="6" fill="#9a3f25" fill-opacity="0.04" stroke="#9a3f25" stroke-opacity="0.75" stroke-width="1.2" stroke-dasharray="6 4" />`;
      g += T(3.3, 5.0, "Pista, jue a sáb 9 p.m.") + T(0.85, 3.2, "Pasillo") + T(0.85, 3.55, "1,70 m") + T(2.65, 0.6, "1,00 m libre");
    } else if (id === "b-bancas") {     // 4,80 × 3,00 m: reservado en U para 7 contra la esclusa; pasillo de 1,40 m al frente
      g += R(1.4, 2.45, 3.0, 0.55, "v", 3) + R(1.4, 1.4, 0.55, 1.05, "v", 3) + R(3.85, 1.4, 0.55, 1.05, "v", 3) + R(2.0, 1.6, 1.8, 0.75, "f", 3);
      g += T(0.75, 2.3, "Entrada ▲");
    } else if (id === "b-dj") {         // 2,00 × 3,00 m: consola contra el muro derecho, antepecho, paso de 1,00 m al costado
      g += R(1.4, 0.4, 0.6, 2.2, "d", 2) + R(0.6, 0.4, 0.08, 2.2, "f", 1) + C(1.1, 1.5, 0.2);
      g += T(0.3, 2.9, "1,00");
    } else if (id === "b-acc") {        // esclusa: puerta de la calle al centro, interior corrida a la izquierda
      g += R(2.55, 0.15, 0.3, 0.3, "s", 6) + T(1.5, 1.5, "Doble puerta");
    } else {                            // bancas del ventanal: banca de 2,20 m + 2 mesas de 75 cm + 2 sillas; paso de 1,30 m a la salida de emergencia
      const bx = id === "b-lounge-izq" ? 1.3 : 0;
      g += R(bx, 2.25, 2.2, 0.55, "v", 3);
      [bx + 0.55, bx + 1.65].forEach(cx => { g += R(cx - 0.3, 1.6, 0.6, 0.6, "f", 3) + chair(cx, 1.2); });
    }
    return g;
  }
  if (id === "r1-calle") {

    g += `<rect x="${x+w-14}" y="${y+22}" width="8" height="16" rx="2" fill="#5f9aa8" fill-opacity="0.45" stroke="#18201c" stroke-width="0.8" />`;
    for (let r = 0; r < 5; r++) g += `<rect x="${x+4}" y="${y+8+r*13}" width="11" height="13" ${st} />`;
    return g;
  }
  if (id === "r1-cafe-t") {
    g += `<rect x="${x+6}" y="${y+6}" width="${w-12}" height="12" ${fl} />`;
    g += `<rect x="${x+6}" y="${y+h-26}" width="20" height="20" ${st} />`;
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
    g += `<text x="${(X0 + X1)/2}" y="${cy + dep/2 + 2}" text-anchor="middle" font-size="5.8" font-family="Archivo, Helvetica, Arial, sans-serif" fill="#4d5852">Nevera y lavadora</text>`;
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
  if (id === "r1-dep") {
    for (let i = 0; i < 5; i++) g += `<rect x="${x + 3}" y="${y + 3 + i*((h-6)/5)}" width="${w - 6}" height="${(h-6)/5 - 4}" ${st} />`;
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
  if (id === "r1-vest" || id === "r2-hall" || id === "r3-hall" || id === "r4-hall" || id === "r3-pas" || id === "r4-pas" || id === "r4-pasi" || id === "r2-a-pas" || id === "r2-b-pas" || id === "r3-a-pas" || id === "r3-b-pas" || id === "r1-paso") {
    g += `<line x1="${x+10}" y1="${y+h/2}" x2="${x+w-10}" y2="${y+h/2}" stroke="#1f5a43" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="5 4" />`;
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
    if (id === "r3-b-alc1") g += R(0.1, 0.95, 2.0, 1.6, 0, 4) + R(0.16, 1.05, 0.4, 0.62, 1) + R(0.16, 1.83, 0.4, 0.62, 1) + R(0.1, 0.45, 0.42, 0.42) + R(0.1, 2.63, 0.42, 0.42) + R(2.34, 1.9, 0.58, 2.5, 1);
    else g += R(0.88, 3.0, 2.0, 1.6, 0, 4) + R(2.42, 3.1, 0.4, 0.62, 1) + R(2.42, 3.88, 0.4, 0.62, 1) + R(2.46, 2.5, 0.42, 0.42) + R(2.46, 4.68, 0.42, 0.42) + R(2.3, 0.25, 0.58, 2.1, 1) + R(0.1, 5.0, 0.55, 1.3, 1) + R(1.6, 5.5, 0.7, 0.7, 0, 8);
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
    const jh = Math.min(20, h * 0.2);
    g += `<rect x="${x+4}" y="${y+h-jh-6}" width="${w-8}" height="${jh}" fill="#1f5a43" fill-opacity="0.18" stroke="#1f5a43" stroke-dasharray="3 2" />`;
    g += `<line x1="${x+3}" y1="${y+h-3}" x2="${x+w-3}" y2="${y+h-3}" stroke="#9a3f25" stroke-width="3" />`;
    const ih = Math.max(8, h - jh - 30);
    g += `<rect x="${x+14}" y="${y+12}" width="${w*0.42}" height="${ih}" rx="5" ${st} />`;
    g += `<rect x="${x+w*0.55}" y="${y+12}" width="${w*0.22}" height="${ih}" rx="${ih/2}" ${st} />`;
    g += `<rect x="${x+w-30}" y="${y+12}" width="22" height="${Math.min(22, ih)}" ${fl} />`;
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
