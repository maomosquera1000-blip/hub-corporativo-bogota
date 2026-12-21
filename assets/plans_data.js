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
        title: "Nivel 1 · Cafeto, Recepción Alineada al Ascensor y Parqueo 100% Conducible (9 Espacios)",
        sub: "Auditoría aplicada: Ascensor alineado en línea recta con Recepción · Basuras independientes del baño · Cero carro bloqueado atrás (solo 2 bahías frontales + 20 bicis/motos/duchas)",
        botSub: "4,60 m CAFETO PÚBLICO  |  2,20 m RECEPCIÓN → ASCENSOR  |  5,20 m 2 BAHÍAS CARROS + FONDO BICIS/MOTOS",
        walls: [[4.6, 3.4, 4.6, 11.0], [6.8, 0.0, 6.8, 11.0]],
        doors: [
          [2.3, 11.0, "h"], [5.7, 11.0, "h"], [0.8, 3.4, "h"], [2.0, 3.4, "h"], [2.0, 0.0, "h"],
          [3.55, 3.4, "h"], [5.7, 3.4, "h"], [6.8, 4.4, "v"], [8.1, 2.0, "h"], [10.7, 2.0, "h"]
        ],
        zones: [
          {
            id: "e1-cafe", x: 0.0, y: 3.4, w: 4.6, h: 7.6, kind: "cafeto",
            kicker: "NIVEL 1 · LOCAL PROPIO A LA CALLE",
            name: "Cafetería Cafeto (Salón + Barra)",
            short: "CAFETO (Público)", area: "35,0 m²", dims: "4,60 × 7,60 m",
            yes: "Barra 3,40 m concreto sellado + listones pino, espresso 2 grupos, vitrina pastelería, horno convector eléctrico, 5 mesas + banca vinilo coñac (18 internos + 8 terraza), muro ladrillo retroiluminado 'CAFETO' y acceso directo al Baño PMR Cafeto al fondo.",
            no: "Cero cocina pesada de gas, cero freidora industrial ni campana hasta cubierta (evita >$45M y olores hacia clínica P2).",
            ops: "Abierta 100% a peatones de la calle + puerta RFID interna al edificio. Separada de Recepción por vidrio acústico 5+5 piso-techo."
          },
          {
            id: "e1-bano", x: 0.0, y: 0.0, w: 1.55, h: 3.4, kind: "wc_pmr_corp", tone: "core",
            kicker: "NIVEL 1 · BAÑO CAFETO (PMR NTC 6047)",
            name: "Baño PMR Exclusivo Cafeto",
            short: "Baño PMR Cafeto", area: "5,3 m²", dims: "1,55 × 3,40 m",
            yes: "Puerta 0,95 m directa desde Cafeto (nunca comparte paso con basuras), ancho real 1,55 m (cumple giro libre 1,50 m NTC 6047 silla de ruedas), sanitario PMR con barras abatibles inox, lavamanos manos libres y ventilación natural al patio.",
            no: "Los clientes públicos de Cafeto nunca suben a baños de clínica P2 ni oficinas P3–P4.",
            ops: "Alineado 100% sobre la columna sanitaria vertical P1→P5 (x: 0..2,5 m)."
          },
          {
            id: "e1-bas", x: 1.55, y: 0.0, w: 0.95, h: 3.4, kind: "trash_store", tone: "core",
            kicker: "NIVEL 1 · SERVICIO INDEPENDIENTE",
            name: "Cuarto Basuras Ventilado + Aseo",
            short: "Basuras + Aseo", area: "3,2 m²", dims: "0,95 × 3,40 m",
            yes: "Auditoría aplicada: cuarto independiente paralelo al baño (CERO cruce por baño y CERO choque con descanso de escalera), doble puerta sellada (servicio atrás a patio exterior + servicio Cafeto), piso lavable con sifón central y ventilación directa al patio.",
            no: "Prohibido sacar basuras por el baño o por la recepción principal en horario pico.",
            ops: "Recolección sanitaria nocturna controlada."
          },
          {
            id: "e1-rec", x: 4.6, y: 3.4, w: 2.2, h: 7.6, kind: "reception",
            kicker: "NIVEL 1 · ACCESO CORPORATIVO",
            name: "Recepción Pequeña + 2 Torniquetes",
            short: "Recepción + Torn.", area: "16,7 m²", dims: "2,20 × 7,60 m",
            yes: "Puerta vidrio propia desde calle, counter compacto piedra/roble, 2 torniquetes ópticos biométricos/QR (1 estándar 0,60 m + 1 ancho PMR 0,90 m) alineados EN LÍNEA RECTA con el Ascensor MRL atrás.",
            no: "Cero cruce con público de Cafeto; cero pasillos serpenteantes para silla de ruedas.",
            ops: "1 recepcionista controla P2–P4 en el día; 1 host valida carnet/QR de La Guarida Rooftop en P5 (Jue–Sáb 5–11:30 p.m.)."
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
        title: "Nivel 3 · Open Coworking 74,5 m² + 6 Cabinas en Línea (3 PC + 3 Zoom) + Baños H/M (8 Espacios)",
        sub: "Auditoría aplicada: Las 6 cabinas (3 PC + 3 Zoom) van alineadas en un solo bloque acústico continuo sobre el muro derecho mirando al Open Cowork (100% fiel a FIG. 07) · Baños H/M y Coffee Point directos al núcleo",
        botSub: "OPEN COWORKING 28P · 6 CABINAS EN LÍNEA (3 PC + 3 ZOOM) · COFFEE + LOCKERS · BAÑOS H/M",
        walls: [[0.0, 3.4, 6.8, 3.4], [9.8, 0.0, 9.8, 11.0]],
        doors: [
          [0.75, 3.4, "h"], [2.0, 3.4, "h"], [3.55, 3.4, "h"], [5.7, 3.4, "h"],
          [9.8, 0.7, "v"],
          [9.8, 2.2, "v"], [9.8, 3.8, "v"], [9.8, 5.4, "v"],
          [9.8, 7.0, "v"], [9.8, 8.6, "v"], [9.8, 10.2, "v"]
        ],
        zones: [
          {
            id: "e3-open", x: 0.0, y: 3.4, w: 9.8, h: 7.6, kind: "cowork_open",
            kicker: "NIVEL 3 · PLANTA ABIERTA PRINCIPAL",
            name: "Zona Open Coworking — Equipos Grandes (28 Puestos)",
            short: "Open Coworking (28p)", area: "74,5 m²", dims: "9,80 × 7,60 m",
            yes: "4 mesas largas colaborativas (7 puestos c/u) en roble/acero con canaleta eléctrica + USB-C + Ethernet, 28 sillas ergonómicas tráfico pesado, bafles acústicos, ventanal sur de 9,80 m y acceso directo frente a la línea continua de las 6 cabinas (igual a FIG. 07).",
            no: "Cero muros ni oficinas tradicionales aquí: 100% flexible para equipos grandes.",
            ops: "Venta por puestos flexibles, dedicados o mesa completa."
          },
          {
            id: "e3-pc", x: 9.8, y: 1.4, w: 2.2, h: 4.8, kind: "pc_cubicles",
            kicker: "NIVEL 3 · BLOQUE CABINAS EN LÍNEA (NORTE)",
            name: "3 Cabinas Individuales Cerradas con PC / Monitor 27\"",
            short: "3 Cabinas con PC", area: "10,6 m²", dims: "3 × (2,20 × 1,60 m)",
            yes: "Alineadas en un solo muro continuo con las Cabinas Zoom (100% coherente con FIG. 07): 3 cubículos amplios cerrados en vidrio con franja esmerilada, puertas PIN independientes al oeste, escritorio, PC/monitor 27\" USB-C y silla ergonómica.",
            no: "Sin pasillos muertos ni cabinas escondidas atrás.",
            ops: "Tarifa premium por día o mes dedicado."
          },
          {
            id: "e3-pods", x: 9.8, y: 6.2, w: 2.2, h: 4.8, kind: "zoom_pods",
            kicker: "NIVEL 3 · BLOQUE CABINAS EN LÍNEA (SUR)",
            name: "3 Cabinas Acústicas de Vidrio (Zoom / Llamadas)",
            short: "3 Cabinas Zoom", area: "10,6 m²", dims: "3 × (2,20 × 1,60 m)",
            yes: "Continuación exacta de la fila de cabinas PC (igual a FIG. 07): 3 cabinas individuales insonorizadas (vidrio laminado 5+5 + panel madera acústica STC ≥42 dB), puertas independientes al Open Cowork, repisa laptop, luz LED cámara y extractor silencioso.",
            no: "Fabricación local con vidriero (~$11M las 3 vs. $54M importadas).",
            ops: "Turnos libres de 30–60 min para llamadas confidenciales."
          },
          {
            id: "e3-hall", x: 6.8, y: 0.0, w: 3.0, h: 3.4, kind: "coffee_point",
            kicker: "NIVEL 3 · APOYO & CONECTIVIDAD PATIO",
            name: "Coffee Point + 16 Lockers + Estación Impresión",
            short: "Coffee + Lockers", area: "10,2 m²", dims: "3,00 × 3,40 m",
            yes: "Nicho abierto al costado del ascensor con luz natural del patio verde: estación de agua/café, 16 lockers metálicos con llave, impresora multifuncional en red y acceso limpio al Rack VLAN.",
            no: "Cero cocción de alimentos (comidas en Cafeto abajo).",
            ops: "Mantiene el ruido de cafetería/impresora separado de las mesas de trabajo."
          },
          {
            id: "e3-rack", x: 9.8, y: 0.0, w: 2.2, h: 1.4, kind: "rack_room", tone: "core",
            kicker: "NIVEL 3 · CONECTIVIDAD",
            name: "Cuarto Rack Doble Fibra & VLANs",
            short: "Rack Fibra", area: "3,1 m²", dims: "2,20 × 1,40 m",
            yes: "Puerta técnica con llave desde Coffee Point (sin interferir con escalera ni foso ascensor), 2 fibras ópticas redundantes, switches PoE y VLAN aislada por empresa.",
            no: "Cero cableado visible.",
            ops: "99,9% disponibilidad para todo el edificio."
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
            kicker: "NIVEL 4 · LA SALA MÁS GRANDE DEL EDIFICIO",
            name: "Gran Sala de Juntas Corporativa (14–16 Personas)",
            short: "Gran Sala (16p)", area: "17,7 m²", dims: "5,20 × 3,40 m",
            yes: "Recinto 100% cerrado con puerta acústica propia desde el Mini-Coworking (x = 7,3, y = 3,4) y luz natural al patio verde: mesa ovalada en nogal para 14–16 personas, pantalla 85\" 4K, audio de techo y blackout motorizado.",
            no: "Nadie atraviesa la sala para ir a ninguna oficina, baño ni a tu HQ.",
            ops: "Uso prioritario tuyo + alquiler externo premium ($140K–$180K/h)."
          },
          {
            id: "e4-hq", x: 7.8, y: 3.4, w: 4.2, h: 3.2, kind: "hq_office",
            kicker: "NIVEL 4 · NUESTRA SEDE PRIVADA",
            name: "Nuestra Oficina Privada HQ (Holding)",
            short: "Nuestra HQ", area: "13,4 m²", dims: "4,20 × 3,20 m",
            yes: "Puerta biométrica exclusiva desde el Hall Ejecutivo (x = 7,8) justo al lado de la Gran Sala: despacho de dirección en nogal, 2 puestos administrativos, archivo con caja fuerte y vidrio acústico con privacidad inteligente.",
            no: "Ningún inquilino ni visitante entra sin tu huella.",
            ops: "Centro de mando privado de Cafeto, Clínica, Fundación y Bares."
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
            ops: "L–V día: descanso inquilinos; Jue–Sáb 4:30–11:30 p.m.: La Guarida Rooftop (carnet empresa +3 invitados o pase QR gratuito)."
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
        topLabel: "PATIO POSTERIOR SEGURO DE JUEGOS (48 m² · piso caucho EPDM · salida directa desde Corredor y Aula 1)",
        botLabel: "FACHADA FUNDACIÓN ALAS Y RAÍCES · BOSA / SUR (12,00 m FRENTE)",
        title: "Piso 1 Fundación · Corredor Central 1,50 m + Escalera Alineada (12 Espacios — Cero Niños Cruzando Cocina)",
        sub: "Auditoría aplicada: Corredor seguro central de 1,50 m separa Rehabilitación (Izq.) de Jardín CDI ICBF (Der.), con puerta propia a CADA espacio y escalera P1→P2 exactamente alineada en esquina frontal",
        botSub: "ESCALERA P1→P2 (IZQ)  |  RAMPA PMR + RECEPCIÓN  |  CORREDOR 1,50 M  |  BAHÍA RUTA/AMBULANCIA (DER)",
        walls: [[5.25, 0.0, 5.25, 14.0], [6.75, 0.0, 6.75, 14.0], [2.5, 14.0, 2.5, 18.0]],
        doors: [
          [4.6, 18.0, "h"], [2.5, 16.0, "v"], [6.0, 14.0, "h"], [6.0, 0.0, "h"], [6.75, 15.2, "v"], [9.4, 14.0, "h"],
          [5.25, 10.2, "v"], [5.25, 5.3, "v"], [5.25, 3.1, "v"], [5.25, 1.0, "v"],
          [6.75, 12.2, "v"], [6.75, 9.8, "v"], [6.75, 6.6, "v"], [6.75, 2.2, "v"], [9.4, 0.0, "h"]
        ],
        zones: [
          {
            id: "f1-corr", x: 5.25, y: 0.0, w: 1.5, h: 14.0, kind: "corridor", tone: "core",
            kicker: "PISO 1 CENTRO · EJE SEGURO PMR (1,50 m)",
            name: "Corredor Central Seguro (1,50 m — Cero Escaleras)",
            short: "Corredor 1,50 m", area: "21,0 m²", dims: "1,50 × 14,00 m",
            yes: "Auditoría aplicada: eje 100% plano de 1,50 m que conecta Recepción con el Patio Seguro Posterior y da puerta independiente a Rehabilitación, Cons. 1, Cons. 2, Baño PMR (izq.) y a Aula 1, Aula 2, Baños Infantiles y Comedor (der.) — NINGÚN niño cruza la cocina.",
            no: "Puertas con control de altura infantil para separar pacientes de rehabilitación de los niños del CDI.",
            ops: "Cumple integralmente estándares de infraestructura ICBF y accesibilidad PMR."
          },
          {
            id: "f1-rehab", x: 0.0, y: 6.4, w: 5.25, h: 7.6, kind: "rehab_gym",
            kicker: "PISO 1 IZQ. · SIN ESCALERAS",
            name: "Sala Amplia de Rehabilitación Infantil (Gym Terapéutico)",
            short: "Sala Rehabilitación", area: "39,9 m²", dims: "5,25 × 7,60 m",
            yes: "Puerta doble 1,50 m directa al corredor, piso continuo EPDM amortiguador, barras paralelas pediátricas con espejo postural irrompible, rampa/escalera de marcha, colchonetas Bobath, espaldera sueca y columpio sensorial en viga.",
            no: "CERO máquinas de gimnasio de adultos, cero escalones ni columnas centrales.",
            ops: "Ingreso 100% plano en silla de ruedas desde la calle."
          },
          {
            id: "f1-c1", x: 0.0, y: 4.2, w: 5.25, h: 2.2, kind: "fund_consult",
            kicker: "PISO 1 IZQ. · CONSULTORIO 1",
            name: "Consultorio 1 — Fisioterapia y Valoración Médica",
            short: "Consultorio 1 (Fisio)", area: "11,6 m²", dims: "5,25 × 2,20 m",
            yes: "Puerta 0,95 m directa al Corredor 1,50 m, camilla pediátrica, escritorio, lavamanos clínico manos libres y gabinete de terapia.",
            no: "No atraviesa la sala de rehabilitación para ingresar.",
            ops: "Valoraciones físicas y terapias individuales."
          },
          {
            id: "f1-c2", x: 0.0, y: 2.0, w: 5.25, h: 2.2, kind: "fund_consult_psy",
            kicker: "PISO 1 IZQ. · CONSULTORIO 2",
            name: "Consultorio 2 — Psicología y Fonoaudiología",
            short: "Consultorio 2 (Psico)", area: "11,6 m²", dims: "5,25 × 2,20 m",
            yes: "Puerta 0,95 m directa al Corredor 1,50 m, mesa terapéutica infantil con espejo didáctico, escritorio, lavamanos y aislamiento acústico.",
            no: "Silencioso y sin cruce con otros consultorios.",
            ops: "Lenguaje, terapia ocupacional fina y acompañamiento familiar."
          },
          {
            id: "f1-bpmr", x: 0.0, y: 0.0, w: 5.25, h: 2.0, kind: "wc_pmr_ped", tone: "core",
            kicker: "PISO 1 IZQ. · BAÑO ACCESIBLE",
            name: "Baño PMR Pediátrico con Cambiador + Aseo",
            short: "Baño PMR Niños", area: "10,5 m²", dims: "5,25 × 2,00 m",
            yes: "Puerta 0,95 m directa al Corredor 1,50 m, radio de giro 1,50 m silla de ruedas, barras abatibles doble altura (pediátrica/adulto), camilla cambiador y closet de aseo independiente.",
            no: "Cero pasillos estrechos.",
            ops: "Sirve a Rehabilitación y los 2 consultorios."
          },
          {
            id: "f1-aul1", x: 6.75, y: 0.0, w: 5.25, h: 4.4, kind: "cdi_aula",
            kicker: "PISO 1 DER. · JARDÍN CDI ICBF (AULA 1)",
            name: "Aula 1 Jardín Diurno (Caminadores / Párvulos)",
            short: "Aula 1 CDI", area: "23,1 m²", dims: "5,25 × 4,40 m",
            yes: "Puerta directa al Corredor Central Y salida directa al Patio Seguro Posterior de 48 m², mesas redondeadas bajas, colchonetas, cubbies bajos y tomas con tapa de seguridad.",
            no: "Cero cruce por Aula 2 ni por la cocina.",
            ops: "Cumple estándar ≥2 m²/niño ICBF."
          },
          {
            id: "f1-aul2", x: 6.75, y: 4.4, w: 5.25, h: 4.4, kind: "cdi_aula2",
            kicker: "PISO 1 DER. · JARDÍN CDI ICBF (AULA 2)",
            name: "Aula 2 Jardín Diurno (Prejardín / Jardín)",
            short: "Aula 2 CDI", area: "23,1 m²", dims: "5,25 × 4,40 m",
            yes: "Puerta propia directa al Corredor Central junto a los Baños Infantiles, rincones de lectura/arte y mobiliario infantil lavable.",
            no: "Separada acústicamente de rehabilitación.",
            ops: "Completa los 40–50 cupos diarios CDI."
          },
          {
            id: "f1-binf", x: 6.75, y: 8.8, w: 5.25, h: 2.0, kind: "wc_child", tone: "core",
            kicker: "PISO 1 DER. · NORMA ICBF",
            name: "Baños Infantiles a Escala + Cambiador",
            short: "Baños Infantiles", area: "10,5 m²", dims: "5,25 × 2,00 m",
            yes: "Puerta directa al Corredor entre Aulas y Comedor, 3 sanitarios infantiles (28 cm) con divisiones media altura para supervisión docente, lavamanos a 50 cm y cambiador.",
            no: "Sin cerrojos donde un niño pueda encerrarse.",
            ops: "Exigencia obligatoria ICBF."
          },
          {
            id: "f1-coc", x: 6.75, y: 10.8, w: 5.25, h: 3.2, kind: "kitchen_bpm",
            kicker: "PISO 1 DER. · NUTRICIÓN ICBF (70% DIARIO)",
            name: "Cocina Nutricional BPM (Cerrada) + Comedor Infantil",
            short: "Cocina BPM + Comedor", area: "16,8 m²", dims: "5,25 × 3,20 m",
            yes: "Auditoría aplicada: abastecimiento de mercado directo desde la Bahía Cubierta (y = 14,0) sin pasar por aulas; zona caliente cerrada con puerta holandesa + comedor infantil abierto al corredor.",
            no: "Los niños nunca entran a cocción ni cruzan la cocina para llegar a sus aulas.",
            ops: "Desayuno, refrigerio, almuerzo y onces bajo minutas ICBF."
          },
          {
            id: "f1-esc", x: 0.0, y: 14.0, w: 2.5, h: 4.0, kind: "stair_only", tone: "core",
            kicker: "PISO 1 FRENTE IZQ. · NÚCLEO VERTICAL P1→P2",
            name: "Escalera Segura a Piso 2 (Con Reja Infantil)",
            short: "Escalera P1→P2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Auditoría aplicada: caja de escalera explícita en esquina frontal izquierda (exactamente debajo de la llegada de Piso 2), cerrada con puerta de seguridad infantil desde Recepción.",
            no: "Ningún niño con movilidad reducida necesita subirla (todo lo infantil/clínico opera en P1).",
            ops: "Alineación estructural 100% real P1→P2."
          },
          {
            id: "f1-rec", x: 2.5, y: 14.0, w: 4.25, h: 4.0, kind: "fund_rec",
            kicker: "PISO 1 FRENTE · ACCESO PLANO SEGURO",
            name: "Rampa PMR 8% + Recepción Doble Puerta",
            short: "Rampa + Recepción", area: "17,0 m²", dims: "4,25 × 4,00 m",
            yes: "Rampa 8% con doble pasamanos, filtro de doble puerta de seguridad (ningún niño sale solo a la calle), counter de registro, acceso a la Escalera P2 (izq.), paso al Corredor 1,50 m (norte) y puerta cubierta a Bahía Ruta (der.).",
            no: "Cero escalones en toda la entrada.",
            ops: "Entrega controlada únicamente a acudientes registrados."
          },
          {
            id: "f1-park", x: 6.75, y: 14.0, w: 5.25, h: 4.0, kind: "fund_park",
            kicker: "PISO 1 DER. · LOGÍSTICA & AMBULANCIA",
            name: "Bahía Cubierta Ruta Escolar / Ambulancia",
            short: "Bahía Ruta/Amb.", area: "21,0 m²", dims: "5,25 × 4,00 m",
            yes: "Garaje cubierto plano a nivel de calle con puerta interna hacia Recepción/Corredor (para niños en silla de ruedas sin mojarse) y puerta de abastecimiento directa hacia la Cocina BPM.",
            no: "Sin gastos en sótanos ni parqueaderos innecesarios.",
            ops: "Resuelve transporte escolar, ambulancia y mercado diario."
          }
        ]
      },
      2: {
        hM: 15.0,
        topLabel: "VACÍO SOBRE PATIO POSTERIOR (iluminación y ventilación natural cruzada)",
        botLabel: "FACHADA PISO 2 FUNDACIÓN ALAS Y RAÍCES (12,00 m FRENTE)",
        title: "Piso 2 Fundación · Escalera Alineada + Corredor 1,50 m (8 Espacios — Cero Cruces)",
        sub: "Auditoría aplicada: Escalera P2 alineada 100% sobre la escalera de Piso 1, desembocando en Corredor 1,50 m con puertas independientes a Talleres, Ludoteca, Oficinas, Bodega y Baños",
        botSub: "ESCALERA ALINEADA P1→P2 · CORREDOR 1,50 M · TALLERES 52 M² · LUDOTECA · OFICINAS · BAÑOS ADULTOS",
        walls: [[0.0, 9.5, 12.0, 9.5], [0.0, 11.0, 12.0, 11.0]],
        doors: [
          [1.25, 11.0, "h"], [4.25, 11.0, "h"], [7.75, 11.0, "h"], [10.75, 11.0, "h"],
          [2.75, 9.5, "h"], [7.5, 9.5, "h"], [10.75, 9.5, "h"]
        ],
        zones: [
          {
            id: "f2-corr", x: 0.0, y: 9.5, w: 12.0, h: 1.5, kind: "corridor", tone: "core",
            kicker: "PISO 2 · CIRCULACIÓN CENTRAL (1,50 m)",
            name: "Corredor Distribuidor Piso 2 (1,50 m Ancho)",
            short: "Corredor P2 (1,50 m)", area: "18,0 m²", dims: "12,00 × 1,50 m",
            yes: "Auditoría aplicada: recibe directamente la Escalera P1→P2 y conecta con puertas independientes a TODOS los recintos del Piso 2 (Talleres, Ludoteca, Bodega, Coordinadora, Psicosocial y Baños Adultos).",
            no: "Nadie atraviesa la bodega ni oficinas para pasar a los salones.",
            ops: "Evacuación rápida y orden total NSR-10."
          },
          {
            id: "f2-tall", x: 0.0, y: 0.0, w: 5.5, h: 9.5, kind: "fund_taller",
            kicker: "PISO 2 · IMPACTO COMUNITARIO",
            name: "Salón Polivalente de Talleres & Escuela de Padres",
            short: "Salón Talleres", area: "52,3 m²", dims: "5,50 × 9,50 m",
            yes: "Puerta doble directa al Corredor 1,50 m, mesas plegables, 36–40 sillas apilables, TV/proyector, tablero y poceta para capacitación laboral a madres cabeza de hogar.",
            no: "Cero columnas intermedias.",
            ops: "Talleres comunitarios y jornadas con aliados donantes."
          },
          {
            id: "f2-ludo", x: 5.5, y: 0.0, w: 4.0, h: 9.5, kind: "fund_ludo",
            kicker: "PISO 2 · REFUERZO ESCOLAR",
            name: "Ludoteca y Sala de Tareas (6 PCs)",
            short: "Ludoteca / 6 PCs", area: "38,0 m²", dims: "4,00 × 9,50 m",
            yes: "Puerta directa al Corredor, biblioteca de juegos didácticos, 6 computadores para tareas escolares y mesas de lectura.",
            no: "Sin ingreso de niños menores sin supervisión.",
            ops: "Refuerzo escolar en jornada tarde."
          },
          {
            id: "f2-bod", x: 9.5, y: 0.0, w: 2.5, h: 9.5, kind: "donation_store", tone: "core",
            kicker: "PISO 2 · LOGÍSTICA SOCIAL",
            name: "Bodega de Donaciones y Mercados",
            short: "Bodega Donaciones", area: "23,8 m²", dims: "2,50 × 9,50 m",
            yes: "Puerta doble con llave directa al Corredor 1,50 m, estantería metálica pesada de 4 niveles para ropa, mercados y juguetes donados.",
            no: "Totalmente cerrada; ya no bloquea la escalera.",
            ops: "Control de inventario para transparencia RTE."
          },
          {
            id: "f2-esc", x: 0.0, y: 11.0, w: 2.5, h: 4.0, kind: "stair_only", tone: "core",
            kicker: "PISO 2 · ESCALERA ALINEADA CON P1",
            name: "Llegada Escalera Segura con Reja Infantil",
            short: "Escalera P1→P2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Auditoría aplicada: ubicada exactamente encima de la escalera de Piso 1, desembocando de frente al Corredor Central 1,50 m.",
            no: "Cero barrotes escalables; puerta de seguridad superior.",
            ops: "Estructura vertical 100% coherente."
          },
          {
            id: "f2-coord", x: 2.5, y: 11.0, w: 3.5, h: 4.0, kind: "office_unit",
            kicker: "PISO 2 · DIRECCIÓN DE SEDE",
            name: "Oficina Privada Coordinadora + Archivo ICBF",
            short: "Of. Coordinadora", area: "14,0 m²", dims: "3,50 × 4,00 m",
            yes: "Puerta independiente al Corredor, escritorio privado, 2 sillas para atención a familias/auditores ICBF y archivo con llave.",
            no: "Dirección estratégica del Holding sigue en el Edificio Corporativo.",
            ops: "Orden documental ante visitas del ICBF."
          },
          {
            id: "f2-psico", x: 6.0, y: 11.0, w: 3.5, h: 4.0, kind: "mini_cowork",
            kicker: "PISO 2 · EQUIPO TÉCNICO",
            name: "Oficina Psicosocial, Nutrición y Contabilidad",
            short: "Of. Psicosocial", area: "14,0 m²", dims: "3,50 × 4,00 m",
            yes: "Puerta propia al Corredor, 4 puestos de trabajo para psicóloga, nutricionista, trabajador social y auxiliar contable/SIM.",
            no: "Sin mezclar atención infantil de P1.",
            ops: "Cumple equipo interdisciplinario exigido por ICBF."
          },
          {
            id: "f2-banos", x: 9.5, y: 11.0, w: 2.5, h: 4.0, kind: "wc_dual_adult", tone: "core",
            kicker: "PISO 2 · SANITARIOS ADULTOS",
            name: "Baños de Adultos Piso 2 (Hombres + Mujeres)",
            short: "Baños Adultos P2", area: "10,0 m²", dims: "2,50 × 4,00 m",
            yes: "Alineados sobre la red sanitaria del ala derecha de P1; puertas independientes al Corredor para docentes, talleristas y padres.",
            no: "Los adultos nunca usan los baños infantiles del CDI.",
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
