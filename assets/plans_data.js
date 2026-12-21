// ============================================================================
// ARCHITECTURALLY AUDITED MASTER DATA — V11 (73 SPACES ACROSS ALL 8 FLOORS)
// 100% Buildable Circulation, NTC 6047 PMR & Vertical Core Alignment:
//  - Edificio P1-P5: Fixed vertical wet-wall (x:0..2.5, y:0..3.4) with side-by-side
//    south doors (ZERO U-staircase half-landing conflicts!) + fixed Elevator+Stair
//    core (x:2.5..6.8, y:0..3.4) with ZERO side doors punching the elevator shaft.
//    Dedicated corridors on L2 (1.50m clinical), L3 (1.40m distribution hall),
//    L4 (1.20m executive corridor serving OF. 401-404), L5 (1.80m rooftop hall).
//  - Fundación P1-P2: Dedicated 1.50m central corridor on P1 (zero children
//    crossing kitchen!) + explicit vertically-aligned Staircase f1-esc/f2-esc + P2 corridor.
//  - Bar La Guarida: Keg Room directly behind Bavaria Bar; Men/Women/PMR (1.60m NTC 6047)
//    WCs off guest salon (zero customers walking behind the bar!).
// ============================================================================
window.BIM_DATA = {
  edif: {
    wM: 12.0,
    hM: 11.0,
    topLabel: "PATIO POSTERIOR VERDE (3,5 m aislamiento · ventilación natural cruzada)",
    botLabel: "FACHADA PRINCIPAL BOGOTÁ · 12,00 m FRENTE + 1,5 m ANTEJARDÍN",
    levels: {
      1: {
        title: "Nivel 1 · La Guarida Café, Recepción Alineada al Ascensor y Parqueo 100% Conducible (9 Espacios)",
        sub: "Auditoría aplicada: Marca unificada 'La Guarida Café' · Ascensor alineado recto con Recepción · Basuras independientes del baño · Cero carro bloqueado atrás (solo 2 bahías frontales + 20 bicis/motos/duchas)",
        botSub: "4,60 m LA GUARIDA CAFÉ  |  2,20 m RECEPCIÓN → ASCENSOR  |  5,20 m 2 BAHÍAS CARROS + BICIS/MOTOS",
        walls: [[4.6, 3.4, 4.6, 11.0], [6.8, 0.0, 6.8, 11.0]],
        doors: [
          [2.3, 11.0, "h"], [5.7, 11.0, "h"], [0.8, 3.4, "h"], [2.0, 3.4, "h"], [2.0, 0.0, "h"],
          [3.55, 3.4, "h"], [5.7, 3.4, "h"], [6.8, 4.4, "v"], [8.1, 2.0, "h"], [10.7, 2.0, "h"]
        ],
        zones: [
          {
            id: "e1-cafe", x: 0.0, y: 3.4, w: 4.6, h: 7.6, kind: "cafeto",
            kicker: "NIVEL 1 · MARCA UNIFICADA LA GUARIDA",
            name: "La Guarida Café (Local Público a la Calle)",
            short: "LA GUARIDA CAFÉ", area: "35,0 m²", dims: "4,60 × 7,60 m",
            yes: "Barra 3,40 m concreto sellado + listones pino, espresso 2 grupos, vitrina pastelería, horno convector eléctrico, 5 mesas + banca vinilo coñac/verde botella (18 internos + 8 terraza), muro ladrillo retroiluminado 'LA GUARIDA CAFÉ' y acceso directo al Baño PMR exclusivo atrás.",
            no: "Cero cocina pesada de gas, cero freidora industrial ni campana hasta cubierta (evita >$45M y olores hacia clínica P2).",
            ops: "Abierta 100% a peatones de la calle + puerta RFID interna al edificio (10% dcto miembros). Misma familia de marca que La Guarida Bar y La Guarida Rooftop."
          },
          {
            id: "e1-bano", x: 0.0, y: 0.0, w: 1.55, h: 3.4, kind: "wc_pmr_corp", tone: "core",
            kicker: "NIVEL 1 · BAÑO LA GUARIDA CAFÉ (PMR NTC 6047)",
            name: "Baño PMR Exclusivo La Guarida Café",
            short: "Baño PMR Café", area: "5,3 m²", dims: "1,55 × 3,40 m",
            yes: "Puerta 0,95 m directa desde La Guarida Café (nunca comparte paso con basuras), ancho real 1,55 m (cumple giro libre 1,50 m NTC 6047 silla de ruedas), sanitario PMR con barras abatibles inox, lavamanos manos libres y ventilación natural al patio.",
            no: "Los clientes públicos del café nunca suben a baños de clínica P2 ni oficinas P3–P4.",
            ops: "Alineado 100% sobre la columna sanitaria vertical P1→P5 (x: 0..2,5 m)."
          },
          {
            id: "e1-bas", x: 1.55, y: 0.0, w: 0.95, h: 3.4, kind: "trash_store", tone: "core",
            kicker: "NIVEL 1 · SERVICIO INDEPENDIENTE",
            name: "Cuarto Basuras Ventilado + Aseo",
            short: "Basuras + Aseo", area: "3,2 m²", dims: "0,95 × 3,40 m",
            yes: "Auditoría aplicada: cuarto independiente paralelo al baño (CERO cruce por baño y CERO choque con descanso de escalera), doble puerta sellada (servicio atrás a patio exterior + servicio café), piso lavable con sifón central y ventilación directa al patio.",
            no: "Prohibido sacar basuras por el baño o por la recepción principal en horario pico.",
            ops: "Recolección sanitaria nocturna controlada."
          },
          {
            id: "e1-rec", x: 4.6, y: 3.4, w: 2.2, h: 7.6, kind: "reception",
            kicker: "NIVEL 1 · LOBBY BOUTIQUE CORPORATIVO (PRIMERA IMPRESIÓN)",
            name: "Lobby Boutique & Recepción Escultural + 2 Torniquetes",
            short: "Lobby Boutique + Torn.", area: "16,7 m²", dims: "2,20 × 7,60 m",
            yes: "Rediseño V13.3 ('todo entra por los ojos' por solo +$18M): pórtico en vidrio piso-techo con marco negro mate y manija en latón cepillado, piso en piedra travertino/porcelanato gran formato mate, muro focal en listones verticales de nogal acústico con directorio arquitectónico en latón ('P1 LA GUARIDA CAFÉ · P2 CLÍNICA · P3–P4 OFICINAS · P5 LA GUARIDA ROOFTOP'), counter monolítico curvo en piedra oscura con zócalo LED cálido 2700K, cielo raso con luz lineal guía hacia el Ascensor MRL iluminado y 2 torniquetes ópticos slim en acero negro y cristal (1 estándar + 1 PMR).",
            no: "Cero concreto gris frío sin diseño, cero cables visibles ni cruce con público de La Guarida Café.",
            ops: "Eleva de inmediato el precio percibido de consultorios P2 y oficinas P3–P4; 1 recepcionista diurna + 1 host en horario Rooftop."
          },
          {
            id: "e1-core", x: 2.5, y: 0.0, w: 4.3, h: 3.4, kind: "core", tone: "core",
            kicker: "NIVEL 1 · NÚCLEO VERTICAL FIJO (P1→P5)",
            name: "Escalera U NSR-10 (Izq.) + Ascensor MRL PMR (Der.)",
            short: "Esc. + Ascensor", area: "14,6 m²", dims: "4,30 × 3,40 m",
            yes: "Auditoría aplicada: Ascensor MRL PMR a la derecha (x: 4,6..6,8) en línea recta con Recepción y Torniquetes; Escalera U NSR-10 (tramos 1,20 m) a la izquierda (x: 2,5..4,6).",
            no: "Sin cuarto de máquinas en cubierta; huella estructural 100% fija del Nivel 1 al Nivel 5.",
            ops: "Circulación directa y sin obstáculos para sillas de ruedas y camillas."
          },
          {
            id: "e1-p1", x: 6.8, y: 5.5, w: 5.2, h: 5.5, kind: "parking_front",
            kicker: "NIVEL 1 · 2 BAHÍAS DIRECTAS (SIN BLOQUEO)",
            name: "Parqueadero Frontal (2 Bahías: 2 a 4 Carros)",
            short: "2 Bahías Frontales", area: "28,6 m²", dims: "5,20 × 5,50 m",
            yes: "Portón automático microperforado 5,20 m. En Obra Nueva (techo 3,85–4,05 m): 2 duplicadores hidráulicos verticales (4 carros fijos). En Remodelación (techo 2,70 m): 2 cupos planos amplios (ahorras $38M) + paso lateral libre de 1,15 m para motos y bicicletas.",
            no: "CERO 3er carro bloqueado atrás y CERO sótano excavado (ahorra >$480M).",
            ops: "Entrada y salida directa a la calle; los duplicadores suben/bajan en vertical (nunca se mueven de lado)."
          },
          {
            id: "e1-p2", x: 6.8, y: 2.0, w: 5.2, h: 3.5, kind: "parking_bikes",
            kicker: "NIVEL 1 · FONDO LIBRE DE CARROS (POT 555)",
            name: "Zona 20 Bicicletas + 6–8 Motos + Cargador EV",
            short: "20 Bicis · Motos · EV", area: "18,2 m²", dims: "5,20 × 3,50 m",
            yes: "20 ganchos verticales de bicicletas, 6–8 cupos demarcados de motos entrando por el paso libre lateral sin mover carros, cargador EV 220V y puerta RFID directa al hall del ascensor.",
            no: "Prohibido estacionar carros aquí atrás.",
            ops: "Cumple cuotas de movilidad sostenible del POT Bogotá Decreto 555."
          },
          {
            id: "e1-duch", x: 6.8, y: 0.0, w: 2.6, h: 2.0, kind: "showers", tone: "core",
            kicker: "NIVEL 1 · BIENESTAR CICLISTAS",
            name: "Duchas Ciclistas (2) + Lockers",
            short: "Duchas + Lockers", area: "5,2 m²", dims: "2,60 × 2,00 m",
            yes: "2 duchas en vidrio templado con piso antideslizante R11, banca de cambio y 12 lockers metálicos ventilados con acceso directo desde la zona de bicicletas.",
            no: "Sardinel impermeable para evitar humedad hacia el parqueadero.",
            ops: "Atractivo clave para miembros del coworking y oficinas."
          },
          {
            id: "e1-tec", x: 9.4, y: 0.0, w: 2.6, h: 2.0, kind: "tech_room", tone: "core",
            kicker: "NIVEL 1 · INGENIERÍA",
            name: "Cuarto Técnico (Hidroneumático, UPS, RETIE)",
            short: "Cuarto Técnico", area: "5,2 m²", dims: "2,60 × 2,00 m",
            yes: "Hidroneumático, tablero eléctrico certificado RETIE, UPS de respaldo para torniquetes/CCTV/fibra y gabinete RCI con puerta metálica cortafuego.",
            no: "Solo acceso autorizado de mantenimiento.",
            ops: "Centraliza todas las redes del edificio."
          }
        ]
      },
      2: {
        title: "Nivel 2 · Clínica Res. 3100 con Corredor Clínico 1,50 m (9 Espacios — Cero Cruces)",
        sub: "Auditoría aplicada: Corredor clínico de 1,50 m da acceso independiente a Cons. 201, 202, 203 y 204 · Muros sólidos con privacidad visual · Pisos termosoldados con media caña · Cero telas",
        botSub: "CORREDOR CLÍNICO 1,50 M · 4 CONSULTORIOS CON PUERTA SÓLIDA 0,95 M · LAVAMANOS EN CADA UNO · PGIRASA",
        walls: [[6.8, 0.0, 6.8, 6.6], [8.3, 0.0, 8.3, 6.6]],
        doors: [
          [3.55, 3.4, "h"], [5.7, 3.4, "h"], [0.8, 3.4, "h"], [2.0, 3.4, "h"], [6.8, 5.0, "v"],
          [3.0, 6.6, "h"], [7.55, 6.6, "h"], [8.3, 4.95, "v"], [8.3, 1.65, "v"]
        ],
        zones: [
          {
            id: "e2-rec", x: 0.0, y: 3.4, w: 6.8, h: 3.2, kind: "clinic_rec",
            kicker: "NIVEL 2 · BIENVENIDA CLÍNICA RES. 3100",
            name: "Recepción Médica & Sala de Espera (8 Sillas)",
            short: "Recepción + Espera", area: "21,8 m²", dims: "6,80 × 3,20 m",
            yes: "Counter no poroso en Corian/cuarzo (cero ranuras de madera atrapa-polvo), 8 sillas en vinilo hospitalario antifluido (CERO tela), piso vinílico termosoldado continuo con media caña sanitaria de 10 cm, pantalla de turnos y Carro de Paro rojo en nicho.",
            no: "CERO cortinas de tela, CERO tapetes, CERO sillas textiles y CERO vidrio transparente hacia los consultorios (exigencia de privacidad visual Res. 3100).",
            ops: "Conecta directamente con el Ascensor PMR, Baño PMR Pacientes, puerta sólida de Cons. 201 y el Corredor Clínico de 1,50 m."
          },
          {
            id: "e2-corr", x: 6.8, y: 0.0, w: 1.5, h: 6.6, kind: "corridor", tone: "core",
            kicker: "NIVEL 2 · CIRCULACIÓN NORMA PMR / CAMILLA",
            name: "Corredor Clínico Distribuidor (1,50 m Ancho)",
            short: "Corredor 1,50 m", area: "9,9 m²", dims: "1,50 × 6,60 m",
            yes: "Ancho libre real de 1,50 m para giro de silla de ruedas y paso de camilla de emergencia, piso clínico continuo con media caña, iluminación LED lineal 4000K y puertas sólidas acústicas de 0,95 m independientes hacia Consultorios 202, 203 y 204.",
            no: "Nadie atraviesa un consultorio para llegar a otro; cero muebles obstruyendo el paso.",
            ops: "Resuelve la auditoría de accesibilidad total del Nivel 2."
          },
          {
            id: "e2-c1", x: 0.0, y: 6.6, w: 6.0, h: 4.4, kind: "consult_prima",
            kicker: "NIVEL 2 · CONSULTORIO PRINCIPAL (TU PRIMA)",
            name: "Consultorio 201 — Estética, Bótox & Sueroterapia",
            short: "Cons. 201 (Tu Prima)", area: "26,4 m²", dims: "6,00 × 4,40 m",
            yes: "Muros sólidos en drywall doble acústico con pintura epóxica lavable + puerta sólida 0,95 m (100% privacidad visual en procedimientos), persiana roller PVC antibacterial (cero tela), camilla eléctrica estética + aro LED, 2 sillones reclinables de sueroterapia con atriles IV, escritorio, nevera cadena de frío (bótox) con termohigrómetro y lavamanos manos libres interno.",
            no: "CERO paredes de vidrio transparente hacia la sala de espera; cero cortinas textiles; cero juntas abiertas en piso o mesones.",
            ops: "Habilitable en REPS (Consulta Externa / Medicina); atiende estética y 2 pacientes simultáneos de suero."
          },
          {
            id: "e2-c2", x: 6.0, y: 6.6, w: 6.0, h: 4.4, kind: "consult_spec",
            kicker: "NIVEL 2 · CONSULTORIO EN RENTA",
            name: "Consultorio 202 — Especialistas (Cirugía / Derma)",
            short: "Consultorio 202", area: "26,4 m²", dims: "6,00 × 4,40 m",
            yes: "Puerta sólida 0,95 m directa desde el Corredor Clínico 1,50 m, escritorio médico, camilla exploración articulada, lámpara cialítica LED, muebles sanitarios sin porosidad y lavamanos manos libres interno.",
            no: "Solo consulta externa y procedimientos menores ambulatorios (no quirófano con anestesia general).",
            ops: "Renta fija mensual o por franjas mañana/tarde."
          },
          {
            id: "e2-c3", x: 8.3, y: 3.3, w: 3.7, h: 3.3, kind: "consult_std",
            kicker: "NIVEL 2 · CONSULTORIO EN RENTA",
            name: "Consultorio 203 — Equipado Llave en Mano",
            short: "Consultorio 203", area: "12,2 m²", dims: "3,70 × 3,30 m",
            yes: "Cumple área clínica cómoda (12,2 m² > mínimo 10 m² Res. 3100), acceso independiente desde el Corredor Clínico 1,50 m, piso homogéneo con media caña, lavamanos con sensor, escritorio, camilla y fibra dedicada.",
            no: "Cero paso hacia Consultorio 204 (cada uno tiene su propia puerta al corredor).",
            ops: "Listo para que un médico empiece a facturar el día 1."
          },
          {
            id: "e2-c4", x: 8.3, y: 0.0, w: 3.7, h: 3.3, kind: "consult_func",
            kicker: "NIVEL 2 · CONSULTORIO SILENCIOSO PATIO",
            name: "Consultorio 204 — Medicina Funcional / Esterilización",
            short: "Consultorio 204", area: "12,2 m²", dims: "3,70 × 3,30 m",
            yes: "Puerta propia de 0,95 m al fondo del Corredor Clínico 1,50 m (100% independiente), vista tranquila al patio posterior, escritorio, camilla, mesón limpio de preparación/esterilización y lavamanos manos libres.",
            no: "Cero ruido de calle y cero cruce por Consultorio 203.",
            ops: "Ideal para medicina funcional, nutrición clínica o psicología."
          },
          {
            id: "e2-bpmr", x: 0.0, y: 0.0, w: 1.55, h: 3.4, kind: "wc_pmr_clinic", tone: "core",
            kicker: "NIVEL 2 · BAÑO CLÍNICO RES. 3100 + NTC 6047",
            name: "Baño Pacientes PMR (Silla de Ruedas)",
            short: "Baño PMR Clínica", area: "5,3 m²", dims: "1,55 × 3,40 m",
            yes: "Puerta 0,95 m abriendo hacia afuera directo a Sala de Espera, ancho real 1,55 m (radio giro 1,50 m NTC 6047), sanitario PMR con barras abatibles inox, lavamanos suspendido con sensor y cordón de llamado de emergencia.",
            no: "Nunca compartir con traperos ni residuos peligrosos.",
            ops: "Exigencia obligatoria en visita de Secretaría de Salud."
          },
          {
            id: "e2-pgir", x: 1.55, y: 0.0, w: 0.95, h: 3.4, kind: "pgirasa", tone: "core",
            kicker: "NIVEL 2 · RESIDUOS BIOMÉDICOS",
            name: "Cuarto PGIRASA + Cuarto de Aseo Clínico",
            short: "Cuarto PGIRASA", area: "3,2 m²", dims: "0,95 × 3,40 m",
            yes: "Auditoría aplicada: cuarto sellado independiente paralelo al baño (puerta con llave a nivel de piso sin interferir con escalera ni baño de pacientes), canecas roja/verde/negra, guardián cortopunzantes, poceta de aseo y ventilación directa al patio.",
            no: "Prohibido cruzar bolsas rojas abiertas por la sala de espera en horario de consulta.",
            ops: "Recolección por gestor ambiental autorizado en Bogotá."
          },
          {
            id: "e2-core", x: 2.5, y: 0.0, w: 4.3, h: 3.4, kind: "core", tone: "core",
            kicker: "NIVEL 2 · NÚCLEO VERTICAL FIJO",
            name: "Escalera U + Ascensor MRL PMR",
            short: "Esc. + Ascensor", area: "14,6 m²", dims: "4,30 × 3,40 m",
            yes: "Puerta vidrio clínica separando el ascensor de la sala de espera; bloqueo RFID automático en horario nocturno de La Guarida Rooftop.",
            no: "Sin acceso de visitantes nocturnos.",
            ops: "Alineado verticalmente P1→P5."
          }
        ]
      },
      3: {
        title: "Nivel 3 · Open Coworking 74,5 m² + Sala Juntas 6–9p (TV + Video Beam) + 6 Cabinas (8 Espacios)",
        sub: "V13: Nueva Sala de Juntas P3 (12,2 m², 6–9 pers. con TV 65\", Video Beam 100\" y escritorio auxiliar lateral) · 3 Cabinas PC con PIN de App + 3 Cabinas Zoom (30/60/90 min) · Sin mesas fijas",
        botSub: "OPEN COWORK 28P · SALA JUNTAS P3 (6–9P TV+BEAM) · 3 CABINAS PC (PIN) · 3 ZOOM · BAÑOS H/M",
        walls: [[0.0, 3.4, 6.8, 3.4], [8.4, 0.0, 8.4, 3.4], [8.4, 3.4, 12.0, 3.4], [9.8, 3.4, 9.8, 11.0]],
        doors: [
          [0.75, 3.4, "h"], [2.0, 3.4, "h"], [3.55, 3.4, "h"], [5.7, 3.4, "h"],
          [9.2, 3.4, "h"],
          [9.8, 4.05, "v"], [9.8, 5.35, "v"], [9.8, 6.65, "v"],
          [9.8, 7.9, "v"], [9.8, 9.15, "v"], [9.8, 10.4, "v"]
        ],
        zones: [
          {
            id: "e3-open", x: 0.0, y: 3.4, w: 9.8, h: 7.6, kind: "cowork_open",
            kicker: "NIVEL 3 · PLANTA ABIERTA SIN MESAS FIJAS",
            name: "Zona Open Coworking — Libre Rotación (28 Puestos)",
            short: "Open Coworking (28p)", area: "74,5 m²", dims: "9,80 × 7,60 m",
            yes: "4 mesas largas colaborativas (7 puestos c/u) en roble/acero con canaleta eléctrica + USB-C + Ethernet, 28 sillas ergonómicas tráfico pesado, bafles acústicos, ventanal sur de 9,80 m y acceso directo a la Sala de Juntas P3 y las 6 cabinas. Política clear-desk diaria (sin mesas apartadas).",
            no: "Cero mesas reservadas fijas; los equipos se organizan libremente entre P3 y P4 según necesidad.",
            ops: "Permite atender 50–60 miembros híbridos activos entre P3 y P4 sin colapsar el espacio."
          },
          {
            id: "e3-sala", x: 8.4, y: 0.0, w: 3.6, h: 3.4, kind: "boardroom_p3",
            kicker: "NIVEL 3 · SALA JUNTAS 6–9 PERS. (RESERVA APP 1–2 H)",
            name: "Sala de Juntas P3 (TV 65\" + Video Beam + Mesón Auxiliar)",
            short: "Sala P3 (6–9p TV)", area: "12,2 m²", dims: "3,60 × 3,40 m",
            yes: "Mesa principal de juntas para 6 personas + mesón rectangular auxiliar tipo escritorio largo en el costado para 2–3 asistentes extra cuando la reunión crece (hasta 9 pers.), pantalla 65\" 4K Smart TV fija + Video Beam láser tiro corto de techo (4.000 lm) con telón motorizado de 100\" frente al TV, hub HDMI/USB-C en mesa, acústica STC ≥42 dB y cerradura PIN TTLock conectada a la App.",
            no: "Solo con reserva previa en la App en bloques de 1 h o 2 h (liberación automática por no-show a los 15 min).",
            ops: "Evita ocupar la Gran Sala 16p de P4 para juntas medianas; incluida por créditos en todos los planes."
          },
          {
            id: "e3-hall", x: 6.8, y: 0.0, w: 1.6, h: 3.4, kind: "coffee_point",
            kicker: "NIVEL 3 · APOYO, LOCKERS Y RACK FIBRA",
            name: "Coffee Point + 16 Lockers + Impresión + Rack Fibra",
            short: "Coffee + Lockers + Rack", area: "5,4 m²", dims: "1,60 × 3,40 m",
            yes: "Nicho abierto al costado del ascensor con luz natural al patio: estación de agua/café, 16 lockers metálicos (para política clear-desk), impresora en red y gabinete cerrado de pared 19\" con doble fibra óptica redundante y switches PoE VLAN.",
            no: "Cero cocción de alimentos (comidas y café de especialidad en La Guarida Café P1).",
            ops: "Centraliza red, impresión y guardado diario sin robar espacio al coworking ni a la sala."
          },
          {
            id: "e3-pc", x: 9.8, y: 3.4, w: 2.2, h: 3.9, kind: "pc_cubicles",
            kicker: "NIVEL 3 · CABINAS CERRADAS CON MONITOR (RESERVA APP + PIN)",
            name: "3 Cabinas Cerradas con PC / Monitor 27\" (PIN App)",
            short: "3 Cabinas PC (PIN)", area: "8,6 m²", dims: "3 × (2,20 × 1,30 m)",
            yes: "3 cabinas individuales cerradas con cerradura inteligente PIN TTLock: permanecen cerradas y SOLO se abren con reserva previa en la App (genera PIN temporal válido únicamente durante el turno). Equipadas con escritorio, monitor 27\" + dock USB-C/PC y silla ergonómica.",
            no: "Ninguna cabina pertenece a un solo usuario; son amenidad compartida rotativa por créditos de plan u horas extra.",
            ops: "Protege los equipos de cómputo y genera ingresos adicionales por horas extra en App."
          },
          {
            id: "e3-pods", x: 9.8, y: 7.3, w: 2.2, h: 3.7, kind: "zoom_pods",
            kicker: "NIVEL 3 · LLAMADAS EN SILENCIO (APP 30 / 60 / 90 MIN)",
            name: "3 Cabinas Acústicas Zoom (Bloques 30 / 60 / 90 min)",
            short: "3 Cabinas Zoom", area: "8,1 m²", dims: "3 × (2,20 × 1,23 m)",
            yes: "3 cabinas insonorizadas en vidrio laminado 5+5 y listones de madera acústica (STC ≥42 dB), repisa laptop, luz LED frontal y extractor silencioso. Reserva rápida en la App en bloques de 30 min, 1 h o máximo 1 h 30 min (tope 3 h/día en pico).",
            no: "No se arriendan como puestos fijos; rotación ágil para videollamadas confidenciales.",
            ops: "Fabricación local con vidriero (~$11M las 3 vs. $54M importadas)."
          },
          {
            id: "e3-bm", x: 0.0, y: 0.0, w: 1.5, h: 3.4, kind: "wc_women_corp", tone: "core",
            kicker: "NIVEL 3 · SANITARIO MUJERES / PMR NTC 6047",
            name: "Baño Mujeres / PMR Piso 3",
            short: "Baño Mujeres/PMR P3", area: "5,1 m²", dims: "1,50 × 3,40 m",
            yes: "Puerta 0,95 m directa a nivel de piso, ancho libre 1,50 m (cumple giro silla de ruedas NTC 6047), sanitario con barras de apoyo, lavamanos piedra con espejo LED amplio y ventilación natural al patio.",
            no: "Cero materiales porosos.",
            ops: "Alineado sobre columna sanitaria vertical P1→P5."
          },
          {
            id: "e3-bh", x: 1.5, y: 0.0, w: 1.0, h: 3.4, kind: "wc_men_corp", tone: "core",
            kicker: "NIVEL 3 · SANITARIO HOMBRES",
            name: "Baño Hombres Piso 3",
            short: "Baño Hombres P3", area: "3,4 m²", dims: "1,00 × 3,40 m",
            yes: "Puerta independiente a nivel de piso, sanitario ahorrador, orinal con sensor, lavamanos piedra, espejo LED y ventilación natural al patio.",
            no: "Sin cruce con Baño Mujeres ni escalera.",
            ops: "Servicio exclusivo Nivel 3."
          },
          {
            id: "e3-core", x: 2.5, y: 0.0, w: 4.3, h: 3.4, kind: "core", tone: "core",
            kicker: "NIVEL 3 · NÚCLEO VERTICAL FIJO",
            name: "Escalera U + Ascensor MRL",
            short: "Esc. + Ascensor", area: "14,6 m²", dims: "4,30 × 3,40 m",
            yes: "Acceso RFID diurno; bloqueo automático nocturno en modo Rooftop.",
            no: "Sin acceso de visitantes nocturnos.",
            ops: "Alineado P1→P5."
          }
        ]
      },
      4: {
        title: "Nivel 4 · 4 Oficinas con Pasillo 1,20 m + Gran Sala 16p + HQ Biométrica + Baños (11 Espacios)",
        sub: "Auditoría aplicada: CERO puertas perforando foso del ascensor · Gran Sala (17,7 m²) y HQ (13,4 m²) con puertas independientes desde Mini-Cowork · Pasillo 1,20 m para OF. 401–404",
        botSub: "OF. 401–404 CON VENTANA Y PASILLO PROPIO · MINI-COWORK · GRAN SALA 16P · SEDE HQ · BAÑOS EJECUTIVOS",
        walls: [[0.0, 3.4, 12.0, 3.4], [7.8, 3.4, 7.8, 6.6]],
        doors: [
          [0.75, 3.4, "h"], [2.0, 3.4, "h"], [3.55, 3.4, "h"], [5.7, 3.4, "h"],
          [7.3, 3.4, "h"], [7.8, 5.0, "v"],
          [1.5, 7.8, "h"], [4.5, 7.8, "h"], [7.5, 7.8, "h"], [10.5, 7.8, "h"]
        ],
        zones: [
          {
            id: "e4-of1", x: 0.0, y: 7.8, w: 3.0, h: 3.2, kind: "office_unit",
            kicker: "NIVEL 4 · OFICINA PRIVADA 401",
            name: "Oficina 401 — Gerencia / Empresa Inquilina",
            short: "Oficina 401", area: "9,6 m²", dims: "3,00 × 3,20 m",
            yes: "Puerta PIN propia directa al Pasillo Ejecutivo (nunca cruza la Gran Sala), ventanal directo a calle, frente acústico vidrio 5+5 con franja privada, escritorio gerencial + 2 puestos y VLAN dedicada.",
            no: "Tabique con Of. 402 en Drywall doble acústico desmontable (permite unir 2 oficinas en 1 día).",
            ops: "Renta todo incluido ($2,6M–$3,1M/mes) con acceso al Mini-Coworking y Gran Sala."
          },
          {
            id: "e4-of2", x: 3.0, y: 7.8, w: 3.0, h: 3.2, kind: "office_unit",
            kicker: "NIVEL 4 · OFICINA PRIVADA 402",
            name: "Oficina 402 — RRHH / Admin Inquilina",
            short: "Oficina 402", area: "9,6 m²", dims: "3,00 × 3,20 m",
            yes: "Acceso propio al Pasillo Ejecutivo, luz natural frontal, escritorio + 2 puestos, credenza con llave y persiana solar screen.",
            no: "Cero muros de ladrillo entre oficinas.",
            ops: "Ideal para RRHH o administración de empresa inquilina."
          },
          {
            id: "e4-of3", x: 6.0, y: 7.8, w: 3.0, h: 3.2, kind: "office_unit",
            kicker: "NIVEL 4 · OFICINA PRIVADA 403",
            name: "Oficina 403 — Equipo Comercial / Legal",
            short: "Oficina 403", area: "9,6 m²", dims: "3,00 × 3,20 m",
            yes: "Puerta propia al Pasillo Ejecutivo, 3 puestos ejecutivos o escritorio dirección + 2 visitas, vidrio acústico y punto de red cableado.",
            no: "Aislada del tráfico masivo del coworking P3.",
            ops: "Contrato flexible todo incluido."
          },
          {
            id: "e4-of4", x: 9.0, y: 7.8, w: 3.0, h: 3.2, kind: "office_unit",
            kicker: "NIVEL 4 · OFICINA PRIVADA 404",
            name: "Oficina 404 — Consultora / Contabilidad",
            short: "Oficina 404", area: "9,6 m²", dims: "3,00 × 3,20 m",
            yes: "Esquinera con máxima luz natural, acceso independiente al Pasillo Ejecutivo, escritorio gerencial + 2 sillas y archivo alto.",
            no: "Sellos acústicos hasta placa superior.",
            ops: "Completa la fila frontal de 4 oficinas rentables."
          },
          {
            id: "e4-corr", x: 0.0, y: 6.6, w: 12.0, h: 1.2, kind: "corridor", tone: "core",
            kicker: "NIVEL 4 · CIRCULACIÓN EJECUTIVA (1,20 m)",
            name: "Pasillo Ejecutivo Independiente (OF. 401–404)",
            short: "Pasillo Oficinas", area: "14,4 m²", dims: "12,00 × 1,20 m",
            yes: "Auditoría aplicada: pasillo libre de 1,20 m (NSR-10) conectado al Hall/Mini-Coworking que da puerta independiente a las 4 oficinas privadas sin interrumpir jamás una junta en la Gran Sala.",
            no: "Cero circulación atravesando salas cerradas.",
            ops: "Privacidad ejecutiva real de edificio corporativo."
          },
          {
            id: "e4-mini", x: 0.0, y: 3.4, w: 7.8, h: 3.2, kind: "mini_cowork",
            kicker: "NIVEL 4 · HALL EJECUTIVO & APOYO",
            name: "Mini-Coworking Ejecutivo (6–8 Puestos) + Hall",
            short: "Mini-Cowork + Hall", area: "25,0 m²", dims: "7,80 × 3,20 m",
            yes: "Sales directo del Ascensor a un espacio directivo amplio: 6–8 puestos en madera cálida, estación de café, puertas directas a los 2 Baños Ejecutivos, puerta acústica a la Gran Sala (y = 3,4), puerta biométrica a tu HQ (x = 7,8) y paso abierto al Pasillo de Oficinas.",
            no: "Sin tráfico masivo; cero puertas contra el foso del ascensor.",
            ops: "Articula el 100% del Nivel 4 sin pasillos oscuros."
          },
          {
            id: "e4-sala", x: 6.8, y: 0.0, w: 5.2, h: 3.4, kind: "boardroom",
            kicker: "NIVEL 4 · LA SALA MÁS GRANDE DEL EDIFICIO (APP 1–2 H)",
            name: "Gran Sala Corporativa (14–16p · TV 85\" + Video Beam 120\")",
            short: "Gran Sala (16p AV)", area: "17,7 m²", dims: "5,20 × 3,40 m",
            yes: "Recinto hermético con cerradura PIN TTLock (App bloques 1–2 h): mesa ovalada nogal 14–16 pers. + mesón credenza lateral de apoyo para catering/laptops, Pantalla Comercial 85\" 4K fija + Video Beam láser de techo (4.500 lm) con telón motorizado de 120\", cámara 4K con seguimiento de voz, 2 micrófonos de techo y blackout motorizado.",
            no: "Nadie atraviesa la sala para ir a ninguna oficina, baño ni a tu HQ; cero cables sueltos en mesa.",
            ops: "Incluida por créditos en planes Empresa Suite / Ágil + alquiler externo ($150K–$190K/h)."
          },
          {
            id: "e4-hq", x: 7.8, y: 3.4, w: 4.2, h: 3.2, kind: "hq_office",
            kicker: "NIVEL 4 · NUESTRA SEDE PRIVADA",
            name: "Nuestra Oficina Privada HQ (Holding)",
            short: "Nuestra HQ", area: "13,4 m²", dims: "4,20 × 3,20 m",
            yes: "Puerta biométrica exclusiva desde el Hall Ejecutivo (x = 7,8) justo al lado de la Gran Sala: despacho de dirección en nogal, 2 puestos administrativos, archivo con caja fuerte y vidrio acústico con privacidad inteligente.",
            no: "Ningún inquilino ni visitante entra sin tu huella.",
            ops: "Centro de mando privado de La Guarida Café, Clínica, Fundación y La Guarida Bar/Rooftop."
          },
          {
            id: "e4-bh", x: 0.0, y: 0.0, w: 1.5, h: 3.4, kind: "wc_exec_shower", tone: "core",
            kicker: "NIVEL 4 · BAÑO EJECUTIVO PMR + DUCHA",
            name: "Baño Ejecutivo 1 (PMR + Ducha Privada)",
            short: "Baño Ejec. + Ducha", area: "5,1 m²", dims: "1,50 × 3,40 m",
            yes: "Puerta 0,95 m directa al Hall/Mini-Cowork, ancho 1,50 m NTC 6047, porcelanato piedra oscura, grifería negro mate, lavamanos cuarzo con espejo LED y cabina de ducha en vidrio templado.",
            no: "Alineado verticalmente sobre columna sanitaria P1→P5.",
            ops: "Servicio ejecutivo Nivel 4 y HQ."
          },
          {
            id: "e4-bm", x: 1.5, y: 0.0, w: 1.0, h: 3.4, kind: "wc_women_corp", tone: "core",
            kicker: "NIVEL 4 · BAÑO EJECUTIVO 2",
            name: "Baño Ejecutivo 2 (Visitas Juntas)",
            short: "Baño Ejec. 2", area: "3,4 m²", dims: "1,00 × 3,40 m",
            yes: "Puerta propia directa al Hall/Mini-Cowork, grifería negro mate con sensor, lavamanos suspendido, espejo LED y ventilación natural al patio.",
            no: "Acabados ejecutivos de alto nivel.",
            ops: "Atiende visitantes de Gran Sala y las 4 oficinas."
          },
          {
            id: "e4-core", x: 2.5, y: 0.0, w: 4.3, h: 3.4, kind: "core", tone: "core",
            kicker: "NIVEL 4 · NÚCLEO VERTICAL FIJO",
            name: "Escalera U + Ascensor MRL",
            short: "Esc. + Ascensor", area: "14,6 m²", dims: "4,30 × 3,40 m",
            yes: "Acceso RFID diurno y bloqueo automático nocturno en modo Rooftop.",
            no: "Sin acceso de visitantes nocturnos.",
            ops: "Conecta directo con Mini-Cowork, Gran Sala y HQ."
          }
        ]
      },
      5: {
        title: "Nivel 5 · La Guarida Rooftop — Club Carnet Corporativo (7 Espacios)",
        sub: "Auditoría aplicada: Hall 1,80 m conecta Ascensor Lanzadera, Baño P5 y Depósito SIN pasar por la Barra · Barra cubierta en esquina norte · Doble barrera anti-caídas 2,10 m",
        botSub: "LA GUARIDA ROOFTOP · CLUB CARNET CORPORATIVO · MESAS BAJAS · VIDRIO 2,10 M + JARDINERA 1 M",
        walls: [[0.0, 3.4, 6.8, 3.4]],
        doors: [[0.75, 3.4, "h"], [2.0, 3.4, "h"], [5.7, 3.4, "h"]],
        zones: [
          {
            id: "e5-perg", x: 0.0, y: 5.2, w: 6.8, h: 5.8, kind: "rooftop_pergola",
            kicker: "NIVEL 5 · ZONA CUBIERTA + FOGATA",
            name: "Pérgola Fija Acero+WPC + Lounge + Fogata a Gas",
            short: "Pérgola + Fogata", area: "39,4 m²", dims: "6,80 × 5,80 m",
            yes: "Pérgola fija acero negro + WPC + policarbonato transparente (protege de lluvia bogotana por $32M vs. $90M motorizada), sofás bajos exterior verde botella, fogata a gas y doble barrera anti-caídas en bordes.",
            no: "Cero muebles de tela ni sillas altas junto al borde.",
            ops: "L–Mié 8 a.m.–6 p.m. y Jue–Vie 8 a.m.–3 p.m.: Lounge gratuito para miembros (sujeto a aseo/mantenimiento/eventos); L–Mié noche y Dom: Eventos privados con catering obligatorio contigo; Jue–Sáb 4:30–11:30 p.m.: La Guarida Rooftop."
          },
          {
            id: "e5-mir", x: 6.8, y: 2.8, w: 5.2, h: 8.2, kind: "rooftop_deck",
            kicker: "NIVEL 5 · MIRADOR ANTI-CAÍDAS (2,10 M)",
            name: "Terraza Mesas Bajas + Jardinera 1 m + Vidrio 2,10 m",
            short: "Terraza Segura", area: "42,6 m²", dims: "5,20 × 8,20 m",
            yes: "Doble barrera física continua: jardinera pesada ladrillo 1,00 m × 0,90 m ('zona muerta') + vidrio templado laminado 10+10 mm de 2,10 m de alto, 100% mesas bajas (75 cm) con sillas cómodas y deck WPC.",
            no: "Cero butacos altos pegados al borde; cero parlantes apuntando a vecinos (DSP direccionado adentro).",
            ops: "Aforo máx. 55 personas sentadas frente a la Barra Rooftop."
          },
          {
            id: "e5-hall", x: 0.0, y: 3.4, w: 6.8, h: 1.8, kind: "corridor",
            kicker: "NIVEL 5 · LLEGADA LANZADERA (1,80 m)",
            name: "Hall Distribuidor Rooftop (Acceso Baño, Pérgola y Barra)",
            short: "Hall Rooftop 1,80 m", area: "12,2 m²", dims: "6,80 × 1,80 m",
            yes: "Auditoría aplicada: corredor de 1,80 m que conecta directamente la 5ta parada del Ascensor Lanzadera con el Baño P5, el Depósito, la Pérgola y la Barra SIN que ningún cliente cruce detrás del bartender.",
            no: "Sin cuellos de botella frente al ascensor ni invasión de barra.",
            ops: "Flujo fluido incluso con aforo lleno de 55 personas."
          },
          {
            id: "e5-bar", x: 6.8, y: 0.0, w: 5.2, h: 2.8, kind: "rooftop_bar",
            kicker: "NIVEL 5 · BARRA LA GUARIDA CUBIERTA",
            name: "Barra-Bar Cubierta con Torres Bavaria, POS y DJ/DSP",
            short: "Barra Rooftop", area: "14,6 m²", dims: "5,20 × 2,80 m",
            yes: "Ubicada contra el muro posterior techado abriendo de frente a la Terraza y al Hall: mesón granito/concreto 4,2 m, torre cerveza barril, enfriadores bajo barra, cámara cenital sobre caja, consola DSP y persiana metálica de cierre total.",
            no: "Cero clientes caminando detrás de la barra; cero botellas expuestas domingo–miércoles.",
            ops: "Misma disciplina anti-merma que los bares La Guarida."
          },
          {
            id: "e5-bano", x: 0.0, y: 0.0, w: 1.5, h: 3.4, kind: "wc_vandal", tone: "core",
            kicker: "NIVEL 5 · AUTONOMÍA NOCTURNA (PMR)",
            name: "Baño Antivandálico Independiente P5",
            short: "Baño P5", area: "5,1 m²", dims: "1,50 × 3,40 m",
            yes: "Puerta propia directa al Hall 1,80 m (100% separado de barra y depósito), ancho 1,50 m NTC 6047, piso R11 con sifón central, sanitario fluxómetro, lavamanos con pulsador temporizado y espejo acrílico anclado.",
            no: "Prohibido bajar a baños de pisos inferiores.",
            ops: "Alineado sobre columna sanitaria vertical P1→P5."
          },
          {
            id: "e5-dep", x: 1.5, y: 0.0, w: 1.0, h: 3.4, kind: "trash_store", tone: "core",
            kicker: "NIVEL 5 · SOPORTE",
            name: "Depósito Mobiliario & Rack DSP P5",
            short: "Depósito P5", area: "3,4 m²", dims: "1,00 × 3,40 m",
            yes: "Puerta independiente con llave maestra directo al Hall para cojines, calefactores, insumos y procesador limitador de decibeles DSP.",
            no: "Sin acceso a través del baño ni de la barra.",
            ops: "Protege equipos entre semana."
          },
          {
            id: "e5-core", x: 2.5, y: 0.0, w: 4.3, h: 3.4, kind: "core", tone: "core",
            kicker: "NIVEL 5 · ACCESO DIRECTO LANZADERA",
            name: "5ta Parada Ascensor (Modo Lanzadera) + Tanques",
            short: "Ascensor 5ta + Tanques", area: "14,6 m²", dims: "4,30 × 3,40 m",
            yes: "Viaja exclusivamente P1 ↔ P5 desde las 5 p.m. desactivando Pisos 2, 3 y 4; puertas antipánico de escalera bloqueadas desde afuera.",
            no: "Cero cruce con clínica u oficinas.",
            ops: "Seguridad total verificada."
          }
        ]
      }
    }
  },

  fund: {
    wM: 12.0,
    levels: {
      1: {
        hM: 18.0,
        topLabel: "PATIO POSTERIOR TERAPÉUTICO DE MARCHA & ACTIVACIÓN (48 m² · piso EPDM antideslizante · salida desde Rehabilitación y Corredor)",
        botLabel: "FACHADA FUNDACIÓN ALAS Y RAÍCES · BOSA / SUR (12,00 m FRENTE)",
        title: "Piso 1 Fundación · Rehabilitación Multi-Etaria + La Guarida Café Interno (12 Espacios · 100% Plano)",
        sub: "V13.2: Rehabilitación Pediátrica con acudiente (Izq.) + Adulto Mayor/Jóvenes (Der.) + Mini La Guarida Café Interno (bebidas sin alcohol, snacks saludables económicos, copias para jóvenes y sillas de espera)",
        botSub: "ESCALERA P2 | RAMPA PMR + CITA GRATIS | LA GUARIDA CAFÉ INTERNO + COPIAS | BAHÍA AMBULANCIA",
        walls: [[5.25, 0.0, 5.25, 14.0], [6.75, 0.0, 6.75, 14.0], [2.5, 14.0, 2.5, 18.0]],
        doors: [
          [4.6, 18.0, "h"], [2.5, 16.0, "v"], [6.0, 14.0, "h"], [6.0, 0.0, "h"], [6.75, 15.2, "v"], [9.4, 14.0, "h"],
          [5.25, 10.2, "v"], [5.25, 5.3, "v"], [5.25, 3.1, "v"], [5.25, 1.0, "v"],
          [6.75, 12.2, "v"], [6.75, 9.8, "v"], [6.75, 6.6, "v"], [6.75, 2.2, "v"], [9.4, 0.0, "h"]
        ],
        zones: [
          {
            id: "f1-corr", x: 5.25, y: 0.0, w: 1.5, h: 14.0, kind: "corridor", tone: "core",
            kicker: "PISO 1 CENTRO · EJE SEGURO PMR + VISIBILIDAD TOTAL (1,50 m)",
            name: "Corredor Central Accesible (1,50 m — Cero Escaleras)",
            short: "Corredor 1,50 m", area: "21,0 m²", dims: "1,50 × 14,00 m",
            yes: "Eje 100% plano de 1,50 m con CCTV 24/7 y puertas con visor de vidrio hacia TODAS las salas y consultorios (regla Cero 1-a-1 a puerta cerrada). Conecta Recepción con Rehabilitación Pediátrica (izq.), Rehabilitación Jóvenes/Adulto Mayor (der.) y el Patio Terapéutico de 48 m².",
            no: "Cero escalones, cero pasillos angostos ni cuartos cerrados sin visibilidad.",
            ops: "Habilitable como IPS Ambulatoria de Rehabilitación (Res. 3100 baja complejidad)."
          },
          {
            id: "f1-rehab", x: 0.0, y: 6.4, w: 5.25, h: 7.6, kind: "rehab_gym",
            kicker: "PISO 1 IZQ. · REHABILITACIÓN INFANTIL (CON ACUDIENTE)",
            name: "Gimnasio Terapéutico Pediátrico & Sensorial",
            short: "Rehab. Infantil", area: "39,9 m²", dims: "5,25 × 7,60 m",
            yes: "Puerta doble 1,50 m con visor amplio, piso continuo EPDM amortiguador, barras paralelas pediátricas con espejo postural, rampa/escalera marcha infantil, colchonetas Bobath, espaldera sueca, columpio sensorial y banca lateral obligatoria para mamá/papá acompañante.",
            no: "Cero niños sin acudiente (cero custodia de 8 horas); cero máquinas de gimnasio comercial.",
            ops: "1ra valoración gratis + becas Sisbén A/B financiadas por subsidio cruzado y convenios EPS/donantes."
          },
          {
            id: "f1-c1", x: 0.0, y: 4.2, w: 5.25, h: 2.2, kind: "fund_consult",
            kicker: "PISO 1 IZQ. · CONSULTORIO 1 (RES. 3100)",
            name: "Consultorio 1 — Valoración Gratuita & Fisioterapia",
            short: "Cons. 1 (Valoración)", area: "11,6 m²", dims: "5,25 × 2,20 m",
            yes: "Puerta 0,95 m con visor de vidrio, camilla terapéutica, escritorio, equipo de ultrasonido/TENS, lavamanos clínico manos libres, piso lavable con media caña y silla para acompañante.",
            no: "Nunca puerta opaca cerrada en citas con menores.",
            ops: "Puerta de entrada para valoraciones gratuitas a niños, jóvenes y adultos mayores."
          },
          {
            id: "f1-c2", x: 0.0, y: 2.0, w: 5.25, h: 2.2, kind: "fund_consult_psy",
            kicker: "PISO 1 IZQ. · CONSULTORIO 2 (RES. 3100)",
            name: "Consultorio 2 — Fonoaudiología & Psicología Clínica",
            short: "Cons. 2 (Fono/Psico)", area: "11,6 m²", dims: "5,25 × 2,20 m",
            yes: "Puerta 0,95 m con visor, mesa terapéutica con espejo didáctico, escritorio, lavamanos clínico y aislamiento acústico.",
            no: "Cero atención de menores sin acudiente en sala o a la vista.",
            ops: "Lenguaje, neurodesarrollo infantil y salud mental de jóvenes y cuidadores."
          },
          {
            id: "f1-bpmr", x: 0.0, y: 0.0, w: 5.25, h: 2.0, kind: "wc_pmr_ped", tone: "core",
            kicker: "PISO 1 IZQ. · BAÑO ACCESIBLE UNIVERSAL 1",
            name: "Baño PMR Pediátrico / Adulto + Cambiador",
            short: "Baño PMR 1", area: "10,5 m²", dims: "5,25 × 2,00 m",
            yes: "Puerta 0,95 m directa al Corredor 1,50 m, giro silla de ruedas 1,50 m, barras abatibles doble altura (niño/adulto), lavamanos sensor, camilla cambiador y cordón de emergencia.",
            no: "Cero barreras arquitectónicas.",
            ops: "Sirve a Rehabilitación Pediátrica y los 2 consultorios."
          },
          {
            id: "f1-aul1", x: 6.75, y: 0.0, w: 5.25, h: 4.4, kind: "cdi_aula",
            kicker: "PISO 1 DER. · REHABILITACIÓN JÓVENES & ADULTO MAYOR",
            name: "Sala Rehabilitación Física (Jóvenes & Adultos Mayores)",
            short: "Rehab. Adulto/Joven", area: "23,1 m²", dims: "5,25 × 4,40 m",
            yes: "Barras paralelas de adulto (3 m), escalera/rampa de reeducación de marcha, 2 camillas terapéuticas, bicicleta estática reclinada terapéutica, poleas de hombro, electroterapia y salida directa al Patio Terapéutico de 48 m² para marcha al aire libre.",
            no: "Cero pesas libres peligrosas; 100% equipo de rehabilitación física clínica.",
            ops: "Atiende lesiones deportivas en jóvenes, post-ACV, prótesis y movilidad en adultos mayores (Sisbén gratis + tarifa solidaria / EPS)."
          },
          {
            id: "f1-aul2", x: 6.75, y: 4.4, w: 5.25, h: 4.4, kind: "cdi_aula2",
            kicker: "PISO 1 DER. · TERAPIA OCUPACIONAL & COGNITIVA",
            name: "Sala Terapia Ocupacional & Motricidad Fina",
            short: "Terapia Ocupacional", area: "23,1 m²", dims: "5,25 × 4,40 m",
            yes: "Mesas regulables en altura para silla de ruedas, tableros de motricidad fina, estimulación cognitiva para adultos mayores y entrenamiento de autonomía diaria para jóvenes/adultos con discapacidad.",
            no: "Cero hacinamiento; circulación libre para sillas de ruedas y caminadores.",
            ops: "Complementa fisioterapia para reinserción laboral y escolar real."
          },
          {
            id: "f1-binf", x: 6.75, y: 8.8, w: 5.25, h: 2.0, kind: "wc_child", tone: "core",
            kicker: "PISO 1 DER. · NORMA IPS RES. 3100",
            name: "Baño PMR Universal 2 + Cuarto PGIRASA Clínico",
            short: "Baño PMR 2 + PGIRASA", area: "10,5 m²", dims: "5,25 × 2,00 m",
            yes: "Baño accesible amplio para adultos mayores y jóvenes + cuarto sellado independiente de residuos clínicos PGIRASA y aseo con poceta (exigencia Secretaría de Salud para habilitar IPS ambulatoria).",
            no: "Sin mezclar residuos con zona de pacientes.",
            ops: "Permite contratar legalmente paquetes de rehabilitación con EPS, ARL y Distrito."
          },
          {
            id: "f1-coc", x: 6.75, y: 10.8, w: 5.25, h: 3.2, kind: "kitchen_bpm",
            kicker: "PISO 1 DER. · SOLO CONSUMO INTERNO (CERO CALLE · CERO COCINA)",
            name: "La Guarida Café Interno (Saludable + Copias + Espera + Ayudas)",
            short: "La Guarida Café + Copias", area: "16,8 m²", dims: "5,25 × 3,20 m",
            yes: "Mini-cafetería 100% INTERNA (no abre a la calle) de la misma familia La Guarida: barra compacta con cafetera + vitrina fría de productos YA LISTOS (bebidas no alcohólicas, jugos, agua, gaseosas, frutas y snacks saludables económicos — CERO preparación/cocina), 3–4 mesitas cómodas (10–12 sillas) para papás acompañantes, adultos mayores esperando cita, empleados y jóvenes que bajan de P2, impresora/fotocopiadora económica de hojas de vida y nicho cerrado para el Banco de Sillas de Ruedas (conectado a la Bahía Cubierta).",
            no: "CERO venta a la calle, CERO alcohol, CERO estufa/cocina caliente ni merma de preparación diaria.",
            ops: "Atendido por 1 persona (o madre cabeza de hogar/practicante SENA); las ventas a precios populares ayudan a cubrir servicios/aseo de la sede."
          },
          {
            id: "f1-esc", x: 0.0, y: 14.0, w: 2.5, h: 4.0, kind: "stair_only", tone: "core",
            kicker: "PISO 1 FRENTE IZQ. · NÚCLEO VERTICAL P1→P2",
            name: "Escalera Segura a Piso 2 (Hub Juventud & Empleo)",
            short: "Escalera P1→P2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Caja de escalera alineada 100% con Piso 2, pasamanos doble altura y acceso directo desde Recepción hacia el Hub de Juventud, SENA y Primer Empleo arriba.",
            no: "Ningún paciente con movilidad reducida necesita subirla (toda la rehabilitación opera 100% en P1).",
            ops: "Separa el flujo médico de P1 del flujo educativo/laboral de P2."
          },
          {
            id: "f1-rec", x: 2.5, y: 14.0, w: 4.25, h: 4.0, kind: "fund_rec",
            kicker: "PISO 1 FRENTE · RECEPCIÓN & CITA GRATIS",
            name: "Rampa PMR 8% + Recepción & Agendamiento",
            short: "Rampa + Recepción", area: "17,0 m²", dims: "4,25 × 4,00 m",
            yes: "Rampa 8% con doble pasamanos, counter de ingreso, registro de 1ra Cita Gratuita, clasificación Sisbén / tarifa solidaria / EPS y control CCTV de entradas.",
            no: "Cero escalones en toda la entrada.",
            ops: "Atención digna sin filas a la intemperie."
          },
          {
            id: "f1-park", x: 6.75, y: 14.0, w: 5.25, h: 4.0, kind: "fund_park",
            kicker: "PISO 1 DER. · LOGÍSTICA & AMBULANCIA",
            name: "Bahía Cubierta Ambulancia / Descenso PMR",
            short: "Bahía Ambulancia", area: "21,0 m²", dims: "5,25 × 4,00 m",
            yes: "Garaje cubierto plano a nivel de calle para ambulancia o transporte de adultos mayores/niños en silla de ruedas bajo techo y puerta directa al Banco de Ayudas Técnicas.",
            no: "Sin sobrecosto de sótano.",
            ops: "Resuelve traslados médicos y descargue de donaciones."
          }
        ]
      },
      2: {
        hM: 15.0,
        topLabel: "VACÍO SOBRE PATIO TERAPÉUTICO POSTERIOR (iluminación y ventilación natural cruzada)",
        botLabel: "FACHADA PISO 2 FUNDACIÓN ALAS Y RAÍCES · HUB JUVENTUD, PRIMER EMPLEO Y UNIVERSIDAD",
        title: "Piso 2 Fundación · Hub Juventud, Primer Empleo, SENA y Acceso a Universidad (8 Espacios)",
        sub: "V13: Escalera alineada P1→P2 + Corredor 1,50 m sirviendo Aula SENA/Pre-ICFES (52 m²), Lab Digital 12 PCs (Jóvenes a la E / Hojas de Vida), Oficina Primer Empleo & Becas y Dirección",
        botSub: "ESCALERA P1→P2 · CORREDOR 1,50 M · AULA SENA/PRE-ICFES · LAB 12 PCS · OF. PRIMER EMPLEO & UNIVERSIDAD",
        walls: [[0.0, 9.5, 12.0, 9.5], [0.0, 11.0, 12.0, 11.0]],
        doors: [
          [1.25, 11.0, "h"], [4.25, 11.0, "h"], [7.75, 11.0, "h"], [10.75, 11.0, "h"],
          [2.75, 9.5, "h"], [7.5, 9.5, "h"], [10.75, 9.5, "h"]
        ],
        zones: [
          {
            id: "f2-corr", x: 0.0, y: 9.5, w: 12.0, h: 1.5, kind: "corridor", tone: "core",
            kicker: "PISO 2 · CIRCULACIÓN CENTRAL (1,50 m)",
            name: "Corredor Distribuidor Hub Juventud (1,50 m)",
            short: "Corredor P2 (1,50 m)", area: "18,0 m²", dims: "12,00 × 1,50 m",
            yes: "Recibe la Escalera P1→P2 y da acceso independiente a todos los salones educativos, laboratorio digital, oficinas de empleabilidad y baños adultos.",
            no: "Nadie cruza bodegas ni oficinas para entrar a clases.",
            ops: "Evacuación rápida NSR-10."
          },
          {
            id: "f2-tall", x: 0.0, y: 0.0, w: 5.5, h: 9.5, kind: "fund_taller",
            kicker: "PISO 2 · FORMACIÓN SENA & PRE-ICFES GRATUITO",
            name: "Aula Polivalente SENA, Pre-ICFES & Escuela Laboral",
            short: "Aula SENA / Pre-ICFES", area: "52,3 m²", dims: "5,50 × 9,50 m",
            yes: "36–40 cupos con mesas modulares, TV 75\" + Video Beam, tablero y ventilación cruzada. Convenio SENA (el SENA pone instructores GRATIS en cursos técnicos y complementarios), simulacros Saber 11 y talleres de entrevistas/habilidades blandas para jóvenes.",
            no: "Cero columnas intermedias.",
            ops: "Multiplica el impacto con costo operativo casi cero gracias a instructores SENA y voluntarios."
          },
          {
            id: "f2-ludo", x: 5.5, y: 0.0, w: 4.0, h: 9.5, kind: "fund_ludo",
            kicker: "PISO 2 · TECNOLOGÍA, HOJAS DE VIDA & BECAS",
            name: "Laboratorio Digital — Primer Empleo & Universidad (12 PCs)",
            short: "Lab Digital 12 PCs", area: "38,0 m²", dims: "4,00 × 9,50 m",
            yes: "12 computadores con fibra óptica dedicada para que jóvenes de Bosa creen su hoja de vida, presenten entrevistas virtuales, tomen cursos de programación/inglés/Excel y se postulen a becas 100% financiadas por el Distrito ('Jóvenes a la E' — Atenea) e ICETEX.",
            no: "Uso gratuito agendado con mentoría; control de equipos.",
            ops: "Rompe la brecha digital y conecta talento joven con empleos formales."
          },
          {
            id: "f2-bod", x: 9.5, y: 0.0, w: 2.5, h: 9.5, kind: "donation_store", tone: "core",
            kicker: "PISO 2 · LOGÍSTICA SOCIAL",
            name: "Bodega Donaciones, Insumos Clínicos & Kits Escolares",
            short: "Bodega Donaciones", area: "23,8 m²", dims: "2,50 × 9,50 m",
            yes: "Puerta doble con llave al Corredor 1,50 m, estantería metálica pesada para donaciones en especie, kits universitarios, insumos de fisioterapia y archivo.",
            no: "Inventario auditado para transparencia RTE.",
            ops: "Soporta campañas de donación empresarial."
          },
          {
            id: "f2-esc", x: 0.0, y: 11.0, w: 2.5, h: 4.0, kind: "stair_only", tone: "core",
            kicker: "PISO 2 · ESCALERA ALINEADA CON P1",
            name: "Llegada Escalera P1→P2",
            short: "Escalera P1→P2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Alineada verticalmente sobre P1, desembocando de frente al Corredor 1,50 m del Hub de Juventud.",
            no: "Pasamanos reglamentario NSR-10.",
            ops: "Estructura vertical 100% coherente."
          },
          {
            id: "f2-coord", x: 2.5, y: 11.0, w: 3.5, h: 4.0, kind: "office_unit",
            kicker: "PISO 2 · DIRECCIÓN & GESTIÓN DE RECURSOS",
            name: "Oficina Dirección Sede & Convenios (EPS / Gobierno / RTE)",
            short: "Of. Dirección & Alianzas", area: "14,0 m²", dims: "3,50 × 4,00 m",
            yes: "Oficina privada para coordinadora de sede, radicación de proyectos ante Alcaldía Local de Bosa / Secretaría de Salud / Atenea, contratación EPS/SOAT y emisión de certificados de donación Art. 257 E.T.",
            no: "Dirección estratégica del Holding sigue en el Edificio Corporativo.",
            ops: "Motor de sostenibilidad financiera de la Fundación."
          },
          {
            id: "f2-psico", x: 6.0, y: 11.0, w: 3.5, h: 4.0, kind: "mini_cowork",
            kicker: "PISO 2 · EMPLEABILIDAD & ACCESO UNIVERSIDAD",
            name: "Oficina Primer Empleo, Orientación Universitaria & Trabajo Social",
            short: "Of. Primer Empleo", area: "14,0 m²", dims: "3,50 × 4,00 m",
            yes: "4 módulos de atención 1-a-1 para orientadores vocacionales y gestores de empleo: puente directo entre jóvenes de Bosa y vacantes en las empresas de tu Edificio Corporativo + aliados (ayudando a las empresas a cobrar el subsidio estatal del 25–30% SMMLV de Primer Empleo — MinTrabajo).",
            no: "Sin cobrar jamás un peso al joven por conseguir empleo o beca.",
            ops: "Genera empleabilidad real y abre patrocinios corporativos."
          },
          {
            id: "f2-banos", x: 9.5, y: 11.0, w: 2.5, h: 4.0, kind: "wc_dual_adult", tone: "core",
            kicker: "PISO 2 · SANITARIOS HUB JUVENTUD",
            name: "Baños de Adultos y Jóvenes Piso 2 (Hombres + Mujeres)",
            short: "Baños Piso 2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Alineados sobre la red sanitaria derecha de P1; puertas independientes al Corredor para jóvenes, docentes SENA y equipo administrativo.",
            no: "Separados de los baños clínicos PMR del Piso 1.",
            ops: "Fácil mantenimiento y ventilación natural."
          }
        ]
      }
    }
  },

  bar: {
    wM: 10.0,
    hM: 14.0,
    levels: {
      1: {
        topLabel: "MURO POSTERIOR DE SERVICIOS (KEG ROOM DETRÁS DE BARRA · 3 BAÑOS FUERA DE BARRA · CABINA DJ)",
        botLabel: "FACHADA CALLE · ACCESO PLANO SIN ESCALONES (10,00 m)",
        title: "Prototipo Local Bar La Guarida — Circulación Auditada (9 Espacios · 140 m²)",
        sub: "Auditoría aplicada: Keg Room pegado detrás de la barra (línea cerveza <2 m) · Los 3 Baños Blindados (H, M, PMR) abren directo al Salón (CERO clientes pasando detrás de la barra)",
        botSub: "ESCLUSA ACÚSTICA DOBLE PUERTA (LEY 2450) · TERRAZA TARDE · AVISO RETROILUMINADO LA GUARIDA",
        walls: [[0.0, 2.5, 7.8, 2.5]],
        doors: [[5.0, 14.0, "h"], [5.0, 11.2, "h"], [1.6, 2.5, "h"], [3.95, 2.5, "h"], [5.45, 2.5, "h"], [7.0, 2.5, "h"]],
        zones: [
          {
            id: "b-barra", x: 0.0, y: 2.5, w: 3.2, h: 8.7, kind: "bar_counter",
            kicker: "BARRA BAVARIA + CONTROL POS",
            name: "Barra Principal 6,5 m (Torres Barril + Coctelería)",
            short: "BARRA BAVARIA", area: "27,8 m²", dims: "3,20 × 8,70 m",
            yes: "Mesón granito negro/concreto, torres de barril Bavaria y enfriadores bajo barra en comodato, conexión directa atrás al Keg Room (<2 m de manguera fría), 8 sillas cómodas CON espaldar, tira LED 2200K, 2 cámaras cenitales sobre caja/servido y báscula pesaje botellas.",
            no: "Cero madera blanda, cero ángulos muertos y cero clientes cruzando por detrás para ir al baño.",
            ops: "Operación blindada contra robos y mermas."
          },
          {
            id: "b-bod", x: 0.0, y: 0.0, w: 3.2, h: 2.5, kind: "keg_room", tone: "core",
            kicker: "REQUISITO BAVARIA (DETRÁS DE LA BARRA)",
            name: "Cuarto Frío Barriles (Keg Room + CO₂) + Bodega Licor",
            short: "Keg Room Bavaria", area: "8,0 m²", dims: "3,20 × 2,50 m",
            yes: "Auditoría aplicada: ubicado exactamente detrás de la Barra (puerta interna con llave maestra para el bartender), barriles Bavaria + cilindros CO₂ con recorrido ultra corto a las torres + estación rápida de pasapalos.",
            no: "Cero acceso de clientes; cero cocina pesada de restaurante.",
            ops: "Cumple exigencia técnica del comodato Bavaria y reduce espuma/merma."
          },
          {
            id: "b-fut", x: 3.2, y: 2.5, w: 6.8, h: 5.7, kind: "bar_main",
            kicker: "SOLO BAR · SILLAS CÓMODAS + FÚTBOL 360°",
            name: "Salón Principal — Mesas Cómodas, Spots 2200K y 5 TVs",
            short: "Salón Bar + 5 TVs", area: "38,8 m²", dims: "6,80 × 5,70 m",
            yes: "Sillas metálicas soldadas CON espaldar curvo y cojín vinilo náutico (60% mesas 75 cm + 40% pub 105 cm), spots estrechos 2200K sobre mesas en techo negro mate, 1 TV 85\" + 4 TVs 60\" a 2,40 m, 8 parlantes + 2 subwoofers DSP y piso R11.",
            no: "Cero butacos sin espaldar ni columnas tapando pantallas.",
            ops: "Acceso limpio y directo al fondo a los 3 baños y a la cabina DJ."
          },
          {
            id: "b-bancas", x: 3.2, y: 8.2, w: 6.8, h: 3.0, kind: "bar_booths",
            kicker: "GRUPOS & BOTELLAS",
            name: "Zona Lounge — Bancas Ergonómicas Verde Botella (D30)",
            short: "Bancas Verde Botella", area: "20,4 m²", dims: "6,80 × 3,00 m",
            yes: "Bancas espuma alta densidad D30 con espaldar ergonómico en vinilo náutico verde botella (#233B2E) lavable en 5 s, LED cálido en zócalo y mesas pesadas redondeadas para grupos de 6–10 personas.",
            no: "Cero telas absorbentes ni mesas livianas.",
            ops: "Zona de mayor consumo por botella y cubetazos."
          },
          {
            id: "b-acc", x: 0.0, y: 11.2, w: 10.0, h: 2.8, kind: "bar_entry",
            kicker: "LEY 2450 CONTRA RUIDO",
            name: "Esclusa Acústica Doble Puerta + Terraza Tarde",
            short: "Esclusa Ruido + Acceso", area: "28,0 m²", dims: "10,00 × 2,80 m",
            yes: "Vestíbulo acústico de doble puerta con cierre automático (cumple límite nocturno 60/55 dB en Bogotá desde 9 p.m.), vidrio laminado acústico cerrado en la noche, acceso 100% plano anti-tropiezos y terraza tarde.",
            no: "Nunca dejar puertas abiertas hacia la calle con música alta después de 9 p.m.",
            ops: "Evita multas y sellamientos por ruido."
          },
          {
            id: "b-bh", x: 3.2, y: 0.0, w: 1.5, h: 2.5, kind: "wc_bar_men", tone: "core",
            kicker: "ANTI-BORRACHOS · HOMBRES",
            name: "Baño Hombres Antivandálico",
            short: "Baño Hombres Bar", area: "3,8 m²", dims: "1,50 × 2,50 m",
            yes: "Auditoría aplicada: puerta directa al fondo del Salón con señalética ámbar luminosa (100% fuera de la barra), 2 orinales antivandálicos + divisor acero, 1 cabina fluxómetro, lavamanos concreto con pulsador temporizado y sifón central lavable con manguera.",
            no: "Cero llaves giratorias ni espejos frágiles.",
            ops: "Lavado completo al cierre en 5 minutos."
          },
          {
            id: "b-bm", x: 4.7, y: 0.0, w: 1.5, h: 2.5, kind: "wc_bar_women", tone: "core",
            kicker: "ANTI-BORRACHOS · MUJERES",
            name: "Baño Mujeres Antivandálico (Luz Cálida)",
            short: "Baño Mujeres Bar", area: "3,8 m²", dims: "1,50 × 2,50 m",
            yes: "Puerta directa al fondo del Salón, 2 cabinas privadas reforzadas con gancho metálico para bolsos, lavamanos doble piedra con pulsadores, espejo amplio retroiluminado anclado en marco acero y sifón central.",
            no: "Cero dispensadores plásticos rompibles.",
            ops: "Baño limpio y bien iluminado que retiene grupos toda la noche."
          },
          {
            id: "b-bpmr", x: 6.2, y: 0.0, w: 1.6, h: 2.5, kind: "wc_vandal", tone: "core",
            kicker: "ACCESIBILIDAD NTC 6047 + ASEO",
            name: "Baño PMR Universal (1,60 m) + Aseo Bar",
            short: "Baño PMR Bar", area: "4,0 m²", dims: "1,60 × 2,50 m",
            yes: "Auditoría aplicada: ancho libre real 1,60 m (cumple giro silla de ruedas 1,50 m NTC 6047), puerta ancha 0,95 m directa al Salón, barras abatibles inox, sanitario + lavamanos temporizado y nicho con llave para manguera de lavado.",
            no: "Sin escalones ni dimensiones reducidas.",
            ops: "Cumple accesibilidad real y facilita limpieza nocturna."
          },
          {
            id: "b-dj", x: 7.8, y: 0.0, w: 2.2, h: 2.5, kind: "bar_dj",
            kicker: "DJ + CONSOLA LUCES DMX",
            name: "Cabina DJ Modular Ocultable + Rack DMX",
            short: "Cabina DJ + DMX", area: "5,5 m²", dims: "2,20 × 2,50 m",
            yes: "Tarima elevada 35 cm en esquina posterior derecha dominando todo el salón, frente en listones madera/acero con cubierta abatible (se tapa en 30 s entre semana), ducto XLR oculto y consola DMX de 3 escenas.",
            no: "Cero cables sobre el piso.",
            ops: "Operación DJ viernes/sábado + estética limpia domingo–jueves."
          }
        ]
      }
    }
  }
};
