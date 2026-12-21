// ============================================================================
// SINGLE SOURCE OF TRUTH: 67 INDIVIDUAL SPACES ACROSS ALL 3 PROJECTS (8 FLOORS)
// Used 1:1 by BOTH the 2D CAD Floor Plans AND the 3D BIM Architectural Engine.
// Coordinate system: x = Left -> Right (m), y = Rear (0) -> Street Front (hM).
// ============================================================================
window.BIM_DATA = {
  edif: {
    wM: 12.0,
    hM: 11.0,
    topLabel: "PATIO POSTERIOR VERDE (3,5 m aislamiento · ventilación natural cruzada)",
    botLabel: "FACHADA PRINCIPAL BOGOTÁ · 12,00 m FRENTE + 1,5 m ANTEJARDÍN",
    levels: {
      1: {
        title: "Nivel 1 · Cafeto, Recepción, Baños y Parqueo Real (9 Espacios)",
        sub: "Cada espacio 100% alineado entre el plano 2D y la maqueta 3D · 2 bahías frontales directas (2–4 carros según altura) + 20 bicis, 6–8 motos y duchas atrás",
        botSub: "4,60 m CAFETO PÚBLICO  |  2,20 m RECEPCIÓN TORNIQUETES  |  5,20 m 2 BAHÍAS CARROS + FONDO BICIS/MOTOS",
        ceilH: 3.85,
        walls: [[4.6, 3.8, 4.6, 11.0], [6.8, 0.0, 6.8, 11.0]],
        zones: [
          {
            id: "e1-cafe", x: 0, y: 3.8, w: 4.6, h: 7.2, kind: "cafeto", floorMat: "oak", imgIdx: 1,
            kicker: "NIVEL 1 · LOCAL PROPIO A LA CALLE",
            name: "Cafetería Cafeto (Salón + Barra)",
            short: "CAFETO (Público)", area: "33,1 m²", dims: "4,60 × 7,20 m",
            yes: "Barra de 3,40 m en concreto sellado y listones de pino, máquina espresso 2 grupos, vitrina de pastelería, horno convector eléctrico, 5 mesas redondas + banca corrida en vinilo coñac (18 internos + 8 terraza), muro ladrillo retroiluminado 'CAFETO' y puerta RFID interna hacia el edificio.",
            no: "Cero cocina pesada de gas, cero freidora industrial ni campana hasta cubierta (evita >$45M y olores hacia consultorios P2).",
            ops: "Abierta 100% al público de la calle y a usuarios del edificio. Separada de la recepción por vidrio acústico 5+5 piso-techo.",
            cam: { pos: [2.3, 1.65, 10.3], target: [1.5, 1.25, 5.2] }
          },
          {
            id: "e1-bano", x: 0, y: 1.5, w: 2.5, h: 2.3, kind: "wc_pmr_corp", floorMat: "tile_warm", imgIdx: 1,
            kicker: "NIVEL 1 · BAÑO CAFETO (PMR)",
            name: "Baño PMR Exclusivo Cafeto",
            short: "Baño PMR Cafeto", area: "5,8 m²", dims: "2,50 × 2,30 m",
            yes: "Baño universal accesible para clientes de Cafeto: radio de giro libre 1,50 m, sanitario PMR con barras abatibles en acero inox, lavamanos suspendido con sensor/pulsador, espejo inclinado, enchape porcelanato piso-techo y extractor silencioso.",
            no: "Los clientes de la calle de Cafeto nunca suben a baños de la clínica P2 ni de oficinas P3–P4.",
            ops: "Alineado directamente sobre la bajante sanitaria vertical P1→P5.",
            cam: { pos: [2.15, 1.60, 3.45], target: [0.6, 1.0, 2.0] }
          },
          {
            id: "e1-bas", x: 0, y: 0.0, w: 2.5, h: 1.5, kind: "trash_store", floorMat: "concrete", imgIdx: 1,
            kicker: "NIVEL 1 · SOPORTE & BASURAS",
            name: "Cuarto de Basuras Ventilado + Bodega Cafeto",
            short: "Basuras + Bodega", area: "3,8 m²", dims: "2,50 × 1,50 m",
            yes: "Cuarto de basuras independiente con piso lavable, sifón central, rejilla de ventilación directa al patio posterior, poceta de aseo y estantería seca de insumos de Cafeto.",
            no: "Nunca almacenar residuos en la barra ni cerca de la recepción.",
            ops: "Evacuación nocturna controlada hacia la calle.",
            cam: { pos: [2.1, 1.65, 1.25], target: [0.8, 0.9, 0.4] }
          },
          {
            id: "e1-rec", x: 4.6, y: 3.8, w: 2.2, h: 7.2, kind: "reception", floorMat: "concrete", imgIdx: 0,
            kicker: "NIVEL 1 · ACCESO CORPORATIVO",
            name: "Recepción Pequeña + 2 Torniquetes",
            short: "Recepción + Torn.", area: "15,8 m²", dims: "2,20 × 7,20 m",
            yes: "Acceso propio de vidrio desde la calle, counter compacto de 1,60 m en piedra oscura y listones de roble, 2 torniquetes ópticos biométricos/QR (1 estándar 0,60 m + 1 ancho PMR 0,90 m), pantalla directorio y CCTV.",
            no: "No comparte circulación con clientes públicos de Cafeto ni desperdicia área rentable en lobbies sobredimensionados.",
            ops: "1 sola recepcionista controla acceso diurno (P2–P4) y host nocturno valida carnet/QR de La Guarida Rooftop (P5).",
            cam: { pos: [5.7, 1.65, 10.4], target: [5.65, 1.2, 4.6] }
          },
          {
            id: "e1-core", x: 2.5, y: 0.0, w: 4.3, h: 3.8, kind: "core", floorMat: "concrete", tone: "core", sym: "core", imgIdx: 0,
            kicker: "NIVEL 1 · NÚCLEO VERTICAL FIJO",
            name: "Ascensor MRL (Izq.) + Escalera U NSR-10 (Der.)",
            short: "Ascensor + Esc.", area: "16,3 m²", dims: "4,30 × 3,80 m",
            yes: "Ascensor MRL 6 personas/PMR (cabina 1,10 × 1,40 m, NTC 5926-1, foso 1,20 m) con controladora RFID por piso + escalera en U con tramos libres de 1,20 m y pasamanos dobles (NSR-10 Título K).",
            no: "Sin cuarto de máquinas en cubierta; puertas antipánico hacia escalera bloqueadas desde afuera en horario Rooftop.",
            ops: "Huella estructural exactamente idéntica del Nivel 1 al Nivel 5.",
            cam: { pos: [5.5, 1.65, 3.6], target: [3.8, 1.4, 1.1] }
          },
          {
            id: "e1-p1", x: 6.8, y: 5.5, w: 5.2, h: 5.5, kind: "parking_front", floorMat: "epoxy", sym: "dup2", imgIdx: 0,
            kicker: "NIVEL 1 · 2 BAHÍAS DIRECTAS (SIN BLOQUEO)",
            name: "Parqueadero Frontal (2 Bahías: 2 a 4 Carros)",
            short: "2 Bahías Frontales", area: "28,6 m²", dims: "5,20 × 5,50 m",
            yes: "Portón automático microperforado de 5,20 m. En Obra Nueva (techo 3,85–4,05 m): 2 duplicadores hidráulicos de 2 postes (suben/bajan en vertical = 4 carros). En Remodelación (techo 2,70 m): 2 cupos planos amplios (ahorras $38M) + pasillo lateral libre de 1,15 m para motos y bicis.",
            no: "CERO carro bloqueado al fondo y CERO sótano excavado (ahorra >$480M). Usa el botón superior del visor 3D para comparar Obra Nueva vs Remodelación.",
            ops: "Entrada y salida 100% directa a la calle sin maniobras imposibles.",
            cam: { pos: [9.4, 1.9, 10.6], target: [9.4, 1.3, 6.2] }
          },
          {
            id: "e1-p2", x: 6.8, y: 2.0, w: 5.2, h: 3.5, kind: "parking_bikes", floorMat: "epoxy", sym: "dup1", imgIdx: 0,
            kicker: "NIVEL 1 · MOVILIDAD SOSTENIBLE (POT 555)",
            name: "Zona 20 Bicicletas + 6–8 Motos + Cargador EV",
            short: "20 Bicis · Motos · EV", area: "18,2 m²", dims: "5,20 × 3,50 m",
            yes: "20 ganchos verticales de bicicletas sobre muro posterior, 6–8 cupos demarcados de motocicletas con acceso libre sin mover carros, estación de carga patinetas eléctricas, cargador EV 220V (7,4 kW) y puerta RFID directa al hall del ascensor.",
            no: "Nunca estacionar un 3er carro aquí atrás porque quedaría encerrado por las 2 bahías delanteras.",
            ops: "Cumple cuotas obligatorias de bici-parqueaderos del POT Bogotá (Decreto 555).",
            cam: { pos: [9.4, 1.7, 5.3], target: [9.4, 1.1, 2.4] }
          },
          {
            id: "e1-duch", x: 6.8, y: 0.0, w: 2.6, h: 2.0, kind: "showers", floorMat: "tile_warm", tone: "core", imgIdx: 0,
            kicker: "NIVEL 1 · BIENESTAR CICLISTAS",
            name: "Duchas Ciclistas (2) + Lockers + Vestier",
            short: "Duchas + Lockers", area: "5,2 m²", dims: "2,60 × 2,00 m",
            yes: "2 cabinas de ducha en vidrio templado con piso antideslizante R11, banca de cambio en madera plástica, 12 lockers metálicos ventilados y gancho para casco.",
            no: "Sin piso resbaloso ni humedad hacia el parqueadero (sardinel sellado).",
            ops: "Servicio estrella para arrendatarios del coworking y oficinas que llegan en bici.",
            cam: { pos: [8.8, 1.6, 1.75], target: [7.6, 1.1, 0.4] }
          },
          {
            id: "e1-tec", x: 9.4, y: 0.0, w: 2.6, h: 2.0, kind: "tech_room", floorMat: "concrete", tone: "core", imgIdx: 0,
            kicker: "NIVEL 1 · INGENIERÍA DEL EDIFICIO",
            name: "Cuarto Técnico (Hidroneumático, UPS, RETIE)",
            short: "Cuarto Técnico", area: "5,2 m²", dims: "2,60 × 2,00 m",
            yes: "Equipo de presión hidroneumático, tablero eléctrico general certificado RETIE, UPS de respaldo para torniquetes/CCTV/fibra y gabinete red contra incendios (RCI).",
            no: "Acceso exclusivo de mantenimiento con llave y puerta metálica cortafuego.",
            ops: "Centraliza todas las instalaciones del edificio en un punto ventilado.",
            cam: { pos: [11.4, 1.65, 1.7], target: [10.3, 1.1, 0.5] }
          }
        ]
      },
      2: {
        title: "Nivel 2 · Clínica Estética y 4 Consultorios Uno por Uno (Res. 3100)",
        sub: "Cada consultorio (201, 202, 203, 204), la Recepción Médica, el Baño PMR y el Cuarto PGIRASA son seleccionables e inspeccionables en 3D",
        botSub: "PISOS TERMOSOLDADOS · MEDIAS CAÑAS SANITARIAS · LAVAMANOS MANOS LIBRES EN CADA CONSULTORIO · PGIRASA",
        ceilH: 2.85,
        walls: [],
        zones: [
          {
            id: "e2-rec", x: 0, y: 3.8, w: 6.8, h: 3.0, kind: "clinic_rec", floorMat: "clinic", imgIdx: 2,
            kicker: "NIVEL 2 · BIENVENIDA CLÍNICA",
            name: "Recepción Médica & Sala de Espera (8 Sillas)",
            short: "Recepción + Espera", area: "20,4 m²", dims: "6,80 × 3,00 m",
            yes: "Counter clínico blanco y roble sellado, 8 sillas en tapizado vinílico lavable antifluido, estación de agua filtrada, pantalla de turnos, iluminación indirecta 4000K y Carro de Paro rojo en nicho accesible.",
            no: "Cero tapetes, cero cortinas de tela ni madera cruda sin sellar (prohibidos en auditoría Res. 3100).",
            ops: "Una sola asistente médica compartida atiende el agendamiento de los 4 consultorios.",
            cam: { pos: [6.2, 1.6, 5.2], target: [1.8, 1.1, 5.1] }
          },
          {
            id: "e2-c1", x: 0, y: 6.8, w: 5.8, h: 4.2, kind: "consult_prima", floorMat: "clinic", imgIdx: 2,
            kicker: "NIVEL 2 · CONSULTORIO PRINCIPAL (TU PRIMA)",
            name: "Consultorio 201 — Estética, Bótox & Sueroterapia",
            short: "Cons. 201 (Tu Prima)", area: "24,4 m²", dims: "5,80 × 4,20 m",
            yes: "Camilla eléctrica de medicina estética + aro LED clínico, 2 sillones reclinables de sueroterapia con atriles IV en acero inox, escritorio médico con 2 sillas, nevera cadena de frío (toxina botulínica) con termohigrómetro, lavamanos manos libres con sensor/pedal y canecas segregadas (roja/verde/negra).",
            no: "Sin juntas abiertas en piso o mesones; lavamanos obligatorio dentro del mismo consultorio.",
            ops: "Atiende procedimientos estéticos (bótox, ácido hialurónico) y 2 pacientes simultáneos en sueroterapia IV.",
            cam: { pos: [5.2, 1.65, 7.4], target: [1.9, 1.0, 9.6] }
          },
          {
            id: "e2-c2", x: 5.8, y: 6.8, w: 6.2, h: 4.2, kind: "consult_spec", floorMat: "clinic", imgIdx: 2,
            kicker: "NIVEL 2 · CONSULTORIO EN RENTA (ESPECIALISTA)",
            name: "Consultorio 202 — Cirugía Plástica / Dermatología",
            short: "Consultorio 202", area: "26,0 m²", dims: "6,20 × 4,20 m",
            yes: "Suite clínica amplia (divisible en 2 módulos de 13 m²): escritorio médico, 2 sillas paciente, camilla de examen articulada, lámpara cialítica LED de brazo, mueble sanitario sin tiradores, lavamanos manos libres y cortina antibacteriana lavable.",
            no: "No es quirófano de anestesia general; habilitado para valoración, controles postoperatorios y procedimientos menores ambulatorios.",
            ops: "Alquiler mensual fijo o por franjas mañana/tarde a cirujanos o dermatólogos.",
            cam: { pos: [6.4, 1.65, 7.4], target: [10.0, 1.0, 9.6] }
          },
          {
            id: "e2-c3", x: 6.8, y: 3.4, w: 5.2, h: 3.4, kind: "consult_std", floorMat: "clinic", imgIdx: 2,
            kicker: "NIVEL 2 · CONSULTORIO EN RENTA",
            name: "Consultorio 203 — Medicina Especializada Llave en Mano",
            short: "Consultorio 203", area: "17,7 m²", dims: "5,20 × 3,40 m",
            yes: "Piso homogéneo termosoldado con media caña sanitaria, lavamanos con sensor, escritorio médico, camilla de exploración, mueble de insumos, fibra dedicada para historia clínica y toma regulada.",
            no: "Cero superficies porosas o muebles domésticos difíciles de desinfectar.",
            ops: "Equipado llave en mano para que el médico inquilino facture desde el día 1.",
            cam: { pos: [7.3, 1.65, 5.1], target: [10.8, 1.0, 5.0] }
          },
          {
            id: "e2-c4", x: 6.8, y: 0.0, w: 5.2, h: 3.4, kind: "consult_func", floorMat: "clinic", imgIdx: 2,
            kicker: "NIVEL 2 · CONSULTORIO SILENCIOSO PATIO",
            name: "Consultorio 204 — Medicina Funcional / Esterilización",
            short: "Consultorio 204", area: "17,7 m²", dims: "5,20 × 3,40 m",
            yes: "Consultorio luminoso con vista al patio posterior silencioso: escritorio, camilla clínica, mesón limpio de preparación/esterilización en acero/quarztone, lavamanos manos libres y gabinete clínico.",
            no: "Cero ruido de calle y cero cruce con cuarto de residuos peligrosos.",
            ops: "Ideal para medicina funcional, nutrición clínica, psicología o recuperación tranquila.",
            cam: { pos: [7.3, 1.65, 2.8], target: [10.8, 1.0, 1.2] }
          },
          {
            id: "e2-bpmr", x: 0, y: 1.6, w: 2.5, h: 2.2, kind: "wc_pmr_clinic", floorMat: "clinic", tone: "core", imgIdx: 2,
            kicker: "NIVEL 2 · BAÑO CLÍNICO RES. 3100",
            name: "Baño Pacientes PMR (Accesible Silla de Ruedas)",
            short: "Baño PMR Clínica", area: "5,5 m²", dims: "2,50 × 2,20 m",
            yes: "Baño sanitario clínico 100% lavable con media caña, radio de giro 1,50 m para silla de ruedas, puerta de 0,95 m abriendo hacia afuera, sanitario PMR con barras abatibles inox, lavamanos suspendido con sensor manos libres y cordón de llamado de emergencia.",
            no: "Nunca compartir este baño con elementos de aseo ni canecas de residuos biomédicos.",
            ops: "Exigencia obligatoria en visita de verificación de la Secretaría de Salud.",
            cam: { pos: [2.15, 1.6, 3.45], target: [0.6, 1.0, 2.1] }
          },
          {
            id: "e2-pgir", x: 0, y: 0.0, w: 2.5, h: 1.6, kind: "pgirasa", floorMat: "clinic", tone: "core", imgIdx: 2,
            kicker: "NIVEL 2 · RESIDUOS BIOMÉDICOS",
            name: "Cuarto PGIRASA + Cuarto de Aseo Clínico",
            short: "Cuarto PGIRASA", area: "4,0 m²", dims: "2,50 × 1,60 m",
            yes: "Cuarto cerrado, enchapado piso-techo y ventilado al patio posterior para almacenamiento temporal de residuos biosanitarios (canecas rojas con tapa pedal, guardián de cortopunzantes, caneca verde/negra) + poceta de traperos separada.",
            no: "Prohibido sacar bolsas rojas por la recepción principal en horario de consulta.",
            ops: "Recolección certificada por gestor ambiental autorizado en Bogotá.",
            cam: { pos: [2.15, 1.6, 1.35], target: [0.7, 0.9, 0.45] }
          },
          {
            id: "e2-core", x: 2.5, y: 0.0, w: 4.3, h: 3.8, kind: "core", floorMat: "clinic", tone: "core", sym: "core", imgIdx: 2,
            kicker: "NIVEL 2 · NÚCLEO VERTICAL",
            name: "Hall Clínico + Ascensor PMR + Escalera U",
            short: "Ascensor + Esc.", area: "16,3 m²", dims: "4,30 × 3,80 m",
            yes: "Puerta de vidrio templado con cierre suave separando el hall del ascensor de la sala de espera; acceso plano para silla de ruedas y camilla.",
            no: "Bloqueo RFID automático en horario nocturno de La Guarida Rooftop.",
            ops: "Núcleo vertical continuo P1–P5.",
            cam: { pos: [5.4, 1.65, 3.5], target: [3.8, 1.4, 1.0] }
          }
        ]
      },
      3: {
        title: "Nivel 3 · Coworking Abierto + Cabinas + Baños H/M Separados (8 Espacios)",
        sub: "Planta abierta sin oficinas tradicionales (28 puestos) + 3 cabinas de reuniones + 3 cabinas con PC + baños independientes",
        botSub: "PLANTA ABIERTA 28 PUESTOS · 3 CABINAS ZOOM · 3 CABINAS CON PC · BAÑOS H/M SEPARADOS · RACK DOBLE FIBRA",
        ceilH: 2.85,
        walls: [],
        zones: [
          {
            id: "e3-open", x: 0, y: 5.2, w: 12.0, h: 5.8, kind: "cowork_open", floorMat: "oak", imgIdx: 3,
            kicker: "NIVEL 3 · PLANTA ABIERTA PRINCIPAL",
            name: "Zona Open Coworking — Equipos Grandes (28 Puestos)",
            short: "Open Coworking (28p)", area: "69,6 m²", dims: "12,00 × 5,80 m",
            yes: "4 mesas largas colaborativas (6–8 puestos c/u) en roble y acero negro con canaleta central (110V + USB-C + Ethernet), 28 sillas ergonómicas tráfico pesado, bafles acústicos suspendidos y ventanal frontal continuo de 12 m.",
            no: "Cero muros ni oficinas cerradas aquí: 100% adaptable para equipos grandes de trabajo.",
            ops: "Venta por puestos flexibles, puestos dedicados o mesa completa por equipo.",
            cam: { pos: [11.2, 1.75, 5.8], target: [3.2, 1.0, 8.6] }
          },
          {
            id: "e3-pods", x: 6.8, y: 2.6, w: 5.2, h: 2.6, kind: "zoom_pods", floorMat: "oak", sym: "pods3", imgIdx: 4,
            kicker: "NIVEL 3 · REUNIONES EN SILENCIO",
            name: "3 Cabinas Acústicas de Vidrio (Zoom / Llamadas)",
            short: "3 Cabinas Zoom", area: "13,5 m²", dims: "3 × (1,55 × 1,55 m) + paso",
            yes: "3 cabinas individuales insonorizadas en vidrio laminado 5+5 + panel acústico de madera (STC ≥42 dB), repisa laptop, luz LED vertical frontal para videollamadas y extractor ultra silencioso.",
            no: "No pagar cabinas importadas de $18M c/u; se fabrican a medida con vidriero local por ~$10M las 3.",
            ops: "Uso libre por turnos de 30–60 min para llamadas confidenciales.",
            cam: { pos: [7.1, 1.6, 4.9], target: [9.8, 1.2, 3.2] }
          },
          {
            id: "e3-pc", x: 6.8, y: 0.0, w: 5.2, h: 2.6, kind: "pc_cubicles", floorMat: "oak", sym: "pods3", imgIdx: 4,
            kicker: "NIVEL 3 · ENFOQUE INDIVIDUAL CON PC",
            name: "3 Cabinas Individuales Cerradas con PC / Monitor 27\"",
            short: "3 Cabinas con PC", area: "13,5 m²", dims: "3 × (1,73 × 2,20 m)",
            yes: "3 cubículos individuales cerrados en vidrio con franja esmerilada, escritorio amplio, PC / monitor 27\" con docking station USB-C, silla ergonómica y cerradura PIN.",
            no: "Resuelve trabajo concentrado con pantalla grande sin ocupar una oficina gerencial.",
            ops: "Tarifa premium por día o mensualidad fija dedicada.",
            cam: { pos: [7.1, 1.6, 2.3], target: [9.8, 1.15, 0.7] }
          },
          {
            id: "e3-coffee", x: 0, y: 3.8, w: 2.5, h: 1.4, kind: "coffee_point", floorMat: "tile_warm", imgIdx: 3,
            kicker: "NIVEL 3 · AUTOSERVICIO",
            name: "Coffee Point + Lockers + Impresión",
            short: "Coffee + Lockers", area: "3,5 m²", dims: "2,50 × 1,40 m",
            yes: "Mueble con cafetera de filtro, dispensador de agua fría/caliente, 16 lockers con llave e impresora multifuncional en red.",
            no: "Cero cocción de alimentos (comidas y café de especialidad abajo en Cafeto).",
            ops: "Incluido en membresías del coworking.",
            cam: { pos: [2.2, 1.6, 4.9], target: [0.8, 1.1, 4.1] }
          },
          {
            id: "e3-bh", x: 0, y: 2.3, w: 2.5, h: 1.5, kind: "wc_men_corp", floorMat: "tile_warm", tone: "core", imgIdx: 3,
            kicker: "NIVEL 3 · SANITARIO HOMBRES",
            name: "Baño Hombres Piso 3",
            short: "Baño Hombres P3", area: "3,8 m²", dims: "2,50 × 1,50 m",
            yes: "Sanitario ahorrador dual-flush, orinal cerámico con sensor, mueble en piedra sintética con lavamanos bajo cubierta, espejo retroiluminado LED, secador de manos y extractor.",
            no: "Cero griferías domésticas económicas que goteen con alto tráfico.",
            ops: "Alineado a la bajante vertical del edificio.",
            cam: { pos: [2.2, 1.6, 3.5], target: [0.6, 1.05, 2.8] }
          },
          {
            id: "e3-bm", x: 0, y: 0.8, w: 2.5, h: 1.5, kind: "wc_women_corp", floorMat: "tile_warm", tone: "core", imgIdx: 3,
            kicker: "NIVEL 3 · SANITARIO MUJERES / PMR",
            name: "Baño Mujeres / PMR Piso 3",
            short: "Baño Mujeres P3", area: "3,8 m²", dims: "2,50 × 1,50 m",
            yes: "Cabina amplia con barras de apoyo, sanitario dual-flush, mesón piedra con lavamanos y espejo LED cuerpo/rostro, caneca pedal y ventilación mecánica.",
            no: "Acabados 100% lavables en porcelanato mate.",
            ops: "Servicio exclusivo del coworking Nivel 3.",
            cam: { pos: [2.2, 1.6, 2.0], target: [0.6, 1.05, 1.3] }
          },
          {
            id: "e3-rack", x: 0, y: 0.0, w: 2.5, h: 0.8, kind: "rack_room", floorMat: "concrete", tone: "core", imgIdx: 3,
            kicker: "NIVEL 3 · CONECTIVIDAD",
            name: "Cuarto Rack Doble Fibra Óptica & VLANs",
            short: "Rack Fibra", area: "2,0 m²", dims: "2,50 × 0,80 m",
            yes: "Gabinete cerrado con 2 proveedores de fibra óptica empresarial en balanceo automático, switches PoE administrables y VLAN aislada por piso y por empresa.",
            no: "Cero cables expuestos ni routers domésticos.",
            ops: "99,9% disponibilidad para llamadas y servidores.",
            cam: { pos: [2.1, 1.5, 0.7], target: [0.9, 1.1, 0.2] }
          },
          {
            id: "e3-core", x: 2.5, y: 0.0, w: 4.3, h: 5.2, kind: "core", floorMat: "concrete", tone: "core", sym: "core", imgIdx: 3,
            kicker: "NIVEL 3 · NÚCLEO VERTICAL",
            name: "Hall Acceso RFID + Ascensor + Escalera U",
            short: "Ascensor + Hall", area: "22,4 m²", dims: "4,30 × 5,20 m",
            yes: "Lector RFID de acceso y conexión directa al Open Coworking y a las cabinas de vidrio.",
            no: "Bloqueado automáticamente en horario nocturno de La Guarida Rooftop.",
            ops: "Circulación amplia libre de obstáculos.",
            cam: { pos: [5.5, 1.65, 4.6], target: [3.8, 1.3, 1.3] }
          }
        ]
      },
      4: {
        title: "Nivel 4 · 4 Oficinas Individuales, Mini-Cowork, HQ, Gran Sala y Baños (10 Espacios)",
        sub: "Cada oficina (401, 402, 403, 404), la Gran Sala (16p), el Mini-Coworking, tu HQ y los 2 Baños Ejecutivos modelados uno por uno",
        botSub: "OF. 401 · OF. 402 · OF. 403 · OF. 404 (CON VENTANA) · GRAN SALA 16P · MINI-COWORK · NUESTRA HQ · BAÑOS P4",
        ceilH: 2.95,
        walls: [],
        zones: [
          {
            id: "e4-of1", x: 0.0, y: 7.4, w: 3.0, h: 3.6, kind: "office_unit", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · OFICINA PRIVADA 401",
            name: "Oficina 401 — Gerencia / Empresa Inquilina",
            short: "Oficina 401", area: "10,8 m²", dims: "3,00 × 3,60 m",
            yes: "Ventanal directo a fachada, frente al pasillo en vidrio acústico 5+5 con franja esmerilada, cerradura PIN, escritorio gerencial en L + 2 puestos auxiliares, archivador y VLAN dedicada.",
            no: "Tabique con Of. 402 en Drywall doble acústico (desmontable en 1 día si una empresa quiere unir 2 oficinas).",
            ops: "Renta todo incluido ($2,6M–$3,1M/mes) con acceso al Mini-Coworking y Gran Sala.",
            cam: { pos: [1.5, 1.6, 7.8], target: [1.5, 1.0, 10.3] }
          },
          {
            id: "e4-of2", x: 3.0, y: 7.4, w: 3.0, h: 3.6, kind: "office_unit", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · OFICINA PRIVADA 402",
            name: "Oficina 402 — RRHH / Administración Inquilina",
            short: "Oficina 402", area: "10,8 m²", dims: "3,00 × 3,60 m",
            yes: "Mismo módulo luminoso de 3,00 × 3,60 m con escritorio gerencial, 2 puestos operativos, credenza con llave, iluminación LED lineal 3500K y persiana solar screen.",
            no: "Cero ladrillo entre oficinas (100% flexibilidad modular).",
            ops: "Ideal para área de RRHH, gerencia o equipo financiero de empresa inquilina.",
            cam: { pos: [4.5, 1.6, 7.8], target: [4.5, 1.0, 10.3] }
          },
          {
            id: "e4-of3", x: 6.0, y: 7.4, w: 3.0, h: 3.6, kind: "office_unit", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · OFICINA PRIVADA 403",
            name: "Oficina 403 — Equipo Comercial / Legal",
            short: "Oficina 403", area: "10,8 m²", dims: "3,00 × 3,60 m",
            yes: "3 puestos ejecutivos confortables o escritorio de dirección + 2 sillas de atención a clientes, vidrio acústico hacia el Mini-Coworking y punto de red cableado.",
            no: "Sin ruido del coworking abierto del Nivel 3.",
            ops: "Arrendamiento flexible de servicios todo incluido.",
            cam: { pos: [7.5, 1.6, 7.8], target: [7.5, 1.0, 10.3] }
          },
          {
            id: "e4-of4", x: 9.0, y: 7.4, w: 3.0, h: 3.6, kind: "office_unit", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · OFICINA PRIVADA 404",
            name: "Oficina 404 — Consultora / Contabilidad",
            short: "Oficina 404", area: "10,8 m²", dims: "3,00 × 3,60 m",
            yes: "Oficina esquinera con máxima luz natural, escritorio gerencial + 2 sillas, archivador alto y acceso inmediato al Mini-Coworking ejecutivo.",
            no: "Muros acústicos sellados hasta placa superior para privacidad real.",
            ops: "Completa la fila frontal de 4 oficinas rentables.",
            cam: { pos: [10.5, 1.6, 7.8], target: [10.5, 1.0, 10.3] }
          },
          {
            id: "e4-sala", x: 0.0, y: 3.8, w: 6.8, h: 3.6, kind: "boardroom", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · LA SALA MÁS GRANDE DEL EDIFICIO",
            name: "Gran Sala de Juntas Corporativa (14–16 Personas)",
            short: "Gran Sala (16p)", area: "24,5 m²", dims: "6,80 × 3,60 m",
            yes: "Más grande que cualquier espacio de abajo: mesa de juntas en nogal de 4,80 m para 14–16 personas, pantalla 85\" 4K con barra de videoconferencia, panel acústico de listones de madera, doble vidrio 5+5 con roller blackout y caja central de conectividad.",
            no: "Puerta con sello acústico perimetral (cero fugas de audio en juntas directivas).",
            ops: "Uso prioritario tuyo + alquiler externo/inquilinos ($140K–$180K/hora).",
            cam: { pos: [6.2, 1.65, 5.6], target: [1.5, 1.05, 5.5] }
          },
          {
            id: "e4-mini", x: 6.8, y: 3.8, w: 5.2, h: 3.6, kind: "mini_cowork", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · APOYO EJECUTIVO",
            name: "Mini-Coworking Ejecutivo (6–8 Puestos) + Café",
            short: "Mini-Coworking", area: "18,7 m²", dims: "5,20 × 3,60 m",
            yes: "Espacio más pequeño y silencioso que el P3: 2 mesas ejecutivas de 4 puestos, sillón de espera/lectura, plantas y estación de café para invitados o equipos de las 4 empresas del piso.",
            no: "Sin tráfico masivo; ambiente directivo tranquilo.",
            ops: "Multiplica el atractivo comercial de las oficinas 401–404.",
            cam: { pos: [7.2, 1.65, 6.8], target: [10.4, 1.0, 4.9] }
          },
          {
            id: "e4-hq", x: 6.8, y: 0.0, w: 5.2, h: 3.8, kind: "hq_office", floorMat: "oak", imgIdx: 5,
            kicker: "NIVEL 4 · NUESTRA SEDE PRIVADA",
            name: "Nuestra Oficina Privada HQ (Holding)",
            short: "Nuestra HQ", area: "19,8 m²", dims: "5,20 × 3,80 m",
            yes: "Acceso biométrico exclusivo en la zona más silenciosa frente al patio verde: despacho de dirección (escritorio ejecutivo + credenza + caja fuerte), 3 puestos operativos para administrar Cafeto, Clínica, Bares y Fundación, y mesa rápida de 4 personas.",
            no: "Ningún inquilino puede entrar sin tu huella.",
            ops: "Centro de mando privado de todo el grupo empresarial.",
            cam: { pos: [7.2, 1.65, 3.3], target: [10.5, 1.0, 1.2] }
          },
          {
            id: "e4-bh", x: 0.0, y: 1.9, w: 2.5, h: 1.9, kind: "wc_exec_shower", floorMat: "tile_dark", tone: "core", imgIdx: 5,
            kicker: "NIVEL 4 · BAÑO EJECUTIVO + DUCHA",
            name: "Baño Ejecutivo 1 + Ducha Privada",
            short: "Baño Ejec. + Ducha", area: "4,8 m²", dims: "2,50 × 1,90 m",
            yes: "Acabado porcelanato piedra oscura, grifería negro mate, lavamanos sobre mesón en cuarzo con espejo LED, sanitario silencioso y cabina de ducha privada en vidrio templado.",
            no: "Mismo ducto vertical P1→P5 sin tuberías atravesando losas.",
            ops: "Servicio ejecutivo para gerencias del Nivel 4 y tu HQ.",
            cam: { pos: [2.2, 1.6, 3.5], target: [0.6, 1.05, 2.4] }
          },
          {
            id: "e4-bm", x: 0.0, y: 0.0, w: 2.5, h: 1.9, kind: "wc_women_corp", floorMat: "tile_dark", tone: "core", imgIdx: 5,
            kicker: "NIVEL 4 · BAÑO EJECUTIVO 2 (PMR)",
            name: "Baño Ejecutivo 2 (PMR / Visitas Juntas)",
            short: "Baño Ejec. 2", area: "4,8 m²", dims: "2,50 × 1,90 m",
            yes: "Sanitario y lavamanos suspendido en cuarzo claro/oscuro, grifería negro mate con sensor, espejo LED amplio, barras de apoyo discretas y extractor silencioso.",
            no: "Cero acabados económicos; estética coherente con la Gran Sala.",
            ops: "Atiende visitantes de la Gran Sala de Juntas y las 4 oficinas.",
            cam: { pos: [2.2, 1.6, 1.65], target: [0.6, 1.05, 0.5] }
          },
          {
            id: "e4-core", x: 2.5, y: 0.0, w: 4.3, h: 3.8, kind: "core", floorMat: "concrete", tone: "core", sym: "core", imgIdx: 5,
            kicker: "NIVEL 4 · NÚCLEO VERTICAL",
            name: "Hall Ejecutivo + Ascensor MRL + Escalera U",
            short: "Ascensor + Esc.", area: "16,3 m²", dims: "4,30 × 3,80 m",
            yes: "Acceso RFID diurno y bloqueo total en modo lanzadera nocturna del Rooftop.",
            no: "Sin acceso de público nocturno al Nivel 4.",
            ops: "Conecta directo a la Gran Sala, Mini-Cowork y HQ.",
            cam: { pos: [5.4, 1.65, 3.5], target: [3.8, 1.35, 1.0] }
          }
        ]
      },
      5: {
        title: "Nivel 5 · La Guarida Rooftop — Club Carnet Corporativo (6 Espacios)",
        sub: "Doble barrera anti-caídas (jardinera ladrillo 1,00 m + vidrio laminado 2,10 m) · 100% mesas bajas · Ascensor lanzadera P1 ↔ P5 · Baño blindado P5",
        botSub: "LA GUARIDA ROOFTOP · CLUB CARNET CORPORATIVO · MESAS SENTADAS · VIDRIO 2,10 M + JARDINERA 1 M",
        ceilH: 3.10,
        isRooftop: true,
        walls: [],
        zones: [
          {
            id: "e5-perg", x: 0.0, y: 5.0, w: 6.8, h: 6.0, kind: "rooftop_pergola", floorMat: "wpc", imgIdx: 6,
            kicker: "NIVEL 5 · ZONA CUBIERTA + FOGATA",
            name: "Pérgola Fija Acero+WPC + Lounge + Fogata a Gas",
            short: "Pérgola + Fogata", area: "40,8 m²", dims: "6,80 × 6,00 m",
            yes: "Pérgola fija en acero negro + listones WPC + policarbonato transparente (protege de lluvia bogotana por $32M vs $90M motorizada), sofás bajos en vinilo exterior verde botella, mesa fogata a gas y luminarias cálidas 2200K.",
            no: "Cero muebles de tela que se dañen con lluvia o derrames.",
            ops: "L–V día: terraza descanso de inquilinos; Jue–Sáb 4:30–11:30 p.m.: La Guarida Rooftop con carnet corporativo (+3 invitados) o pase QR gratuito.",
            cam: { pos: [6.2, 1.7, 5.4], target: [2.2, 1.0, 8.6] }
          },
          {
            id: "e5-mir", x: 6.8, y: 0.0, w: 5.2, h: 11.0, kind: "rooftop_deck", floorMat: "wpc", imgIdx: 6,
            kicker: "NIVEL 5 · MIRADOR ANTI-CAÍDAS (2,10 M)",
            name: "Terraza Mesas Bajas + Jardinera 1 m + Vidrio 2,10 m",
            short: "Terraza Segura", area: "57,2 m²", dims: "5,20 × 11,00 m",
            yes: "Doble barrera física continua: jardinera pesada de ladrillo 1,00 m ancho × 0,90 m alto ('zona muerta') + muro cortavientos en vidrio templado laminado 10+10 mm de 2,10 m de altura, 100% mesas bajas (75 cm) con sillas cómodas y deck WPC impermeable.",
            no: "CERO butacos ni mesas altas pegadas al borde; cero parlantes apuntando hacia vecinos (sonido direccionado hacia adentro con DSP).",
            ops: "Aforo controlado de máx. 55 personas sentadas.",
            cam: { pos: [8.6, 1.75, 10.1], target: [9.4, 1.15, 3.0] }
          },
          {
            id: "e5-bar", x: 0.0, y: 2.0, w: 2.5, h: 3.0, kind: "rooftop_bar", floorMat: "tile_dark", imgIdx: 6,
            kicker: "NIVEL 5 · BARRA LA GUARIDA",
            name: "Barra-Bar Cubierta con Torres Bavaria y POS",
            short: "Barra Rooftop", area: "7,5 m²", dims: "2,50 × 3,00 m",
            yes: "Mesón de concreto/granito negro, torre de cerveza de barril + coctelería rápida, lavaplatos a bajante vertical, enfriadores bajo barra, cámara cenital sobre caja y persiana metálica de cierre total.",
            no: "Cero botellas expuestas ni cables sueltos de domingo a miércoles.",
            ops: "Misma disciplina anti-merma que los bares La Guarida de primer piso.",
            cam: { pos: [3.4, 1.65, 4.7], target: [1.0, 1.15, 3.4] }
          },
          {
            id: "e5-bano", x: 0.0, y: 0.8, w: 2.5, h: 1.2, kind: "wc_vandal", floorMat: "tile_dark", tone: "core", imgIdx: 6,
            kicker: "NIVEL 5 · AUTONOMÍA NOCTURNA",
            name: "Baño Antivandálico Independiente P5",
            short: "Baño P5", area: "3,0 m²", dims: "2,50 × 1,20 m",
            yes: "Baño revestido piso-techo con piso antideslizante R11 y sifón central, sanitario antivandálico de fluxómetro, lavamanos en piedra/acero con pulsador temporizado y espejo acrílico anclado.",
            no: "Prohibido que clientes nocturnos bajen a baños de clínica u oficinas.",
            ops: "Garantiza aislamiento absoluto del edificio.",
            cam: { pos: [2.2, 1.6, 1.8], target: [0.6, 1.0, 1.3] }
          },
          {
            id: "e5-dep", x: 0.0, y: 0.0, w: 2.5, h: 0.8, kind: "trash_store", floorMat: "concrete", tone: "core", imgIdx: 6,
            kicker: "NIVEL 5 · SOPORTE",
            name: "Depósito Mobiliario & Rack DSP P5",
            short: "Depósito P5", area: "2,0 m²", dims: "2,50 × 0,80 m",
            yes: "Cuarto cerrado con llave para cojines, calefactores, insumos de barra y procesador limitador de decibeles DSP.",
            no: "Nada a la intemperie cuando el rooftop no opera.",
            ops: "Alarga la vida útil del mobiliario exterior.",
            cam: { pos: [2.1, 1.5, 0.65], target: [0.8, 1.0, 0.25] }
          },
          {
            id: "e5-core", x: 2.5, y: 0.0, w: 4.3, h: 5.0, kind: "core", floorMat: "concrete", tone: "core", sym: "core", imgIdx: 6,
            kicker: "NIVEL 5 · ACCESO DIRECTO LANZADERA",
            name: "5ta Parada Ascensor (Modo Lanzadera) + Tanques",
            short: "Ascensor 5ta + Tanques", area: "21,5 m²", dims: "4,30 × 5,00 m",
            yes: "Desde las 5 p.m. el ascensor viaja exclusivamente Lobby P1 ↔ La Guarida Rooftop P5 (desactiva botones P2, P3, P4); atrás aloja tanques de reserva cerrados.",
            no: "Puertas antipánico hacia escaleras bloqueadas desde afuera en pisos inferiores.",
            ops: "Cero cruce entre operación corporativa/médica y club after-office.",
            cam: { pos: [5.5, 1.65, 4.7], target: [3.8, 1.4, 1.6] }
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
        ceilH: 3.10,
        hasCourtyard: true,
        topLabel: "PATIO POSTERIOR SEGURO DE JUEGOS (48 m² · piso caucho EPDM semicubierto)",
        botLabel: "FACHADA FUNDACIÓN ALAS Y RAÍCES · BOSA / SUR (12,00 m FRENTE)",
        title: "Piso 1 Fundación Alas y Raíces · 100% Plano y Accesible (10 Espacios)",
        sub: "Izq.: Rehabilitación Infantil + 2 Consultorios + Baño PMR · Der.: 2 Aulas CDI ICBF + Cocina BPM + Baños Infantiles + Patio Seguro",
        botSub: "IZQ: REHABILITACIÓN INFANTIL  |  CENTRO: RAMPA 8% + RECEPCIÓN  |  DER: BAHÍA CUBIERTA RUTA/AMBULANCIA",
        walls: [[6.0, 0.0, 6.0, 14.5]],
        zones: [
          {
            id: "f1-rehab", x: 0.0, y: 4.5, w: 6.0, h: 8.5, kind: "rehab_gym", floorMat: "epdm", imgIdx: 9,
            kicker: "PISO 1 IZQ. · SIN ESCALERAS",
            name: "Sala Amplia de Rehabilitación Infantil (Gym Terapéutico)",
            short: "Sala Rehabilitación", area: "51,0 m²", dims: "6,00 × 8,50 m",
            yes: "Piso continuo amortiguador EPDM/vinílico, barras paralelas pediátricas ajustables con espejo postural irrompible, rampa y escalera de marcha en madera, colchonetas Bobath, espaldera sueca, balones terapéuticos y columpio sensorial anclado a viga estructural.",
            no: "CERO máquinas pesadas de gimnasio de adultos, cero escalones ni columnas centrales.",
            ops: "Acceso 100% plano en silla de ruedas desde la calle.",
            cam: { pos: [5.3, 1.7, 12.2], target: [2.2, 1.1, 6.5] }
          },
          {
            id: "f1-c1", x: 0.0, y: 0.0, w: 2.0, h: 4.5, kind: "fund_consult", floorMat: "clinic", imgIdx: 9,
            kicker: "PISO 1 IZQ. · CONSULTORIO 1",
            name: "Consultorio 1 — Fisioterapia y Valoración Médica",
            short: "Consultorio 1 (Fisio)", area: "9,0 m²", dims: "2,00 × 4,50 m",
            yes: "Camilla pediátrica baja de valoración, escritorio médico con 2 sillas, lavamanos clínico, gabinete de implementos de terapia y puerta de 0,95 m para silla de ruedas.",
            no: "Sin barreras arquitectónicas ni acabados porosos.",
            ops: "Valoración física inicial y controles de evolución infantil.",
            cam: { pos: [1.0, 1.6, 4.1], target: [1.0, 1.0, 0.9] }
          },
          {
            id: "f1-c2", x: 2.0, y: 0.0, w: 2.0, h: 4.5, kind: "fund_consult_psy", floorMat: "clinic", imgIdx: 9,
            kicker: "PISO 1 IZQ. · CONSULTORIO 2",
            name: "Consultorio 2 — Psicología y Fonoaudiología",
            short: "Consultorio 2 (Psico)", area: "9,0 m²", dims: "2,00 × 4,50 m",
            yes: "Mesa terapéutica de lenguaje con espejo didáctico, sillas pediátricas y de acompañante, escritorio profesional, estante de material didáctico y lavamanos.",
            no: "Acústica cuidada para concentración de niños.",
            ops: "Terapia de lenguaje, terapia ocupacional fina y apoyo a familias.",
            cam: { pos: [3.0, 1.6, 4.1], target: [3.0, 1.0, 0.9] }
          },
          {
            id: "f1-bpmr", x: 4.0, y: 0.0, w: 2.0, h: 4.5, kind: "wc_pmr_ped", floorMat: "clinic", tone: "core", imgIdx: 9,
            kicker: "PISO 1 IZQ. · BAÑO ACCESIBLE",
            name: "Baño PMR Pediátrico con Cambiador Abatible",
            short: "Baño PMR Niños", area: "9,0 m²", dims: "2,00 × 4,50 m",
            yes: "Radio de giro 1,50 m para silla de ruedas, sanitario con barras abatibles a doble altura (pediátrica y adulto), lavamanos suspendido y camilla/cambiador abatible de muro.",
            no: "Cero pasillos estrechos que impidan ingreso de padre o terapeuta.",
            ops: "Atiende directamente a la Sala de Rehabilitación y los 2 consultorios.",
            cam: { pos: [5.0, 1.6, 4.1], target: [5.0, 1.0, 1.0] }
          },
          {
            id: "f1-aul1", x: 6.0, y: 0.0, w: 6.0, h: 4.5, kind: "cdi_aula", floorMat: "epdm", imgIdx: 8,
            kicker: "PISO 1 DER. · JARDÍN CDI ICBF (AULA 1)",
            name: "Aula 1 Jardín Diurno (Caminadores / Párvulos)",
            short: "Aula 1 CDI (Camin.)", area: "27,0 m²", dims: "6,00 × 4,50 m",
            yes: "Mesas bajas redondeadas, sillas infantiles de colores suaves, colchonetas de estimulación temprana, cubbies bajos a escala infantil, tomas con tapa de seguridad y salida directa al patio seguro de 48 m².",
            no: "Cero esquinas filosas, cero enchufes expuestos ni objetos pequeños peligrosos.",
            ops: "Jardín diurno L–V (7:30 a.m. – 4:00 p.m.) bajo lineamiento ICBF.",
            cam: { pos: [11.3, 1.55, 4.1], target: [7.8, 0.85, 1.2] }
          },
          {
            id: "f1-aul2", x: 6.0, y: 4.5, w: 6.0, h: 4.5, kind: "cdi_aula2", floorMat: "epdm", imgIdx: 8,
            kicker: "PISO 1 DER. · JARDÍN CDI ICBF (AULA 2)",
            name: "Aula 2 Jardín Diurno (Prejardín / Jardín)",
            short: "Aula 2 CDI (Jardín)", area: "27,0 m²", dims: "6,00 × 4,50 m",
            yes: "Rincones pedagógicos de lectura, arte y juego simbólico, 4 mesas infantiles para 24 niños, tablero bajo y puertas de control hacia el comedor y baños infantiles.",
            no: "Separada acústica y operativamente del ala de rehabilitación.",
            ops: "Completa la capacidad de 40–50 cupos diarios CDI.",
            cam: { pos: [11.3, 1.55, 8.5], target: [7.8, 0.85, 5.8] }
          },
          {
            id: "f1-coc", x: 6.0, y: 9.0, w: 3.5, h: 5.5, kind: "kitchen_bpm", floorMat: "clinic", imgIdx: 8,
            kicker: "PISO 1 DER. · NUTRICIÓN ICBF (70% DIARIO)",
            name: "Cocina Nutricional BPM + Comedor Infantil",
            short: "Cocina BPM + Comedor", area: "19,3 m²", dims: "3,50 × 5,50 m",
            yes: "Cocina cerrada con puerta holandesa (los niños nunca entran a la zona caliente), mesones en acero inoxidable, estufa industrial pequeña, nevera vertical, alacena seca + zona frontal de comedor infantil con mesitas lavables.",
            no: "Cero madera en zonas de preparación ni cruce con basuras.",
            ops: "Prepara desayuno, refrigerio, almuerzo y onces bajo minutas ICBF.",
            cam: { pos: [7.8, 1.65, 14.0], target: [7.7, 1.0, 10.0] }
          },
          {
            id: "f1-binf", x: 9.5, y: 9.0, w: 2.5, h: 5.5, kind: "wc_child", floorMat: "tile_kids", tone: "core", imgIdx: 8,
            kicker: "PISO 1 DER. · BAÑOS ESCALA INFANTIL ICBF",
            name: "Baños Infantiles a Escala + Cambiador",
            short: "Baños Infantiles ICBF", area: "13,8 m²", dims: "2,50 × 5,50 m",
            yes: "3 sanitarios infantiles bajos (28 cm altura) con divisiones a media altura (1,10 m) para supervisión segura de docentes, lavamanos corrido a 50 cm de altura, piso antideslizante suave y mueble cambiador de pañales con poceta.",
            no: "Sin cerrojos altos donde un niño pueda quedar encerrado.",
            ops: "Exigencia obligatoria de infraestructura ICBF para modalidad CDI.",
            cam: { pos: [10.8, 1.55, 14.0], target: [10.6, 0.85, 10.0] }
          },
          {
            id: "f1-rec", x: 0.0, y: 13.0, w: 6.0, h: 5.0, kind: "fund_rec", floorMat: "concrete", imgIdx: 7,
            kicker: "PISO 1 FRENTE · ACCESO SEGURO",
            name: "Rampa PMR 8% + Recepción Doble Puerta + Escalera",
            short: "Rampa + Recepción", area: "30,0 m²", dims: "6,00 × 5,00 m",
            yes: "Rampa exterior/interior antideslizante al 8% con doble pasamanos (altura niño y adulto), recepción con filtro de doble puerta de seguridad (ningún niño puede salir a la calle solo) y arranque de escalera al P2 con reja de seguridad.",
            no: "Cero escalones en toda la entrada principal.",
            ops: "Entrega controlada de niños únicamente a acudientes registrados.",
            cam: { pos: [3.0, 1.7, 17.5], target: [3.0, 1.15, 13.5] }
          },
          {
            id: "f1-park", x: 6.0, y: 14.5, w: 6.0, h: 3.5, kind: "fund_park", floorMat: "epoxy", imgIdx: 7,
            kicker: "PISO 1 DER. · LOGÍSTICA & AMBULANCIA",
            name: "Bahía Cubierta Ruta Escolar / Ambulancia",
            short: "Bahía Ruta/Amb.", area: "21,0 m²", dims: "6,00 × 3,50 m",
            yes: "Garaje cubierto a nivel de calle con portón microperforado para ingreso seco de ruta escolar, ambulancia o camioneta de mercado y donaciones, con puerta interna plana hacia recepción y cocina.",
            no: "No se desperdicia presupuesto en parqueaderos privados ni sótanos.",
            ops: "Vital en días de lluvia para bajar niños con movilidad reducida.",
            cam: { pos: [9.0, 1.8, 17.6], target: [9.0, 1.1, 15.0] }
          }
        ]
      },
      2: {
        hM: 15.0,
        ceilH: 2.85,
        topLabel: "VACÍO SOBRE PATIO POSTERIOR (iluminación y ventilación natural)",
        botLabel: "FACHADA PISO 2 FUNDACIÓN ALAS Y RAÍCES (12,00 m FRENTE)",
        title: "Piso 2 Fundación · Talleres, Ludoteca, Oficinas y Baños Adultos (7 Espacios)",
        sub: "Acceso controlado por escalera segura para escuela de padres, refuerzo escolar, coordinadora de sede y bodega de donaciones",
        botSub: "SALÓN TALLERES 56 M² · LUDOTECA 6 PCS · OF. COORDINADORA · PSICOSOCIAL · BODEGA · BAÑOS ADULTOS",
        walls: [],
        zones: [
          {
            id: "f2-tall", x: 0.0, y: 7.0, w: 7.0, h: 8.0, kind: "fund_taller", floorMat: "oak", imgIdx: 8,
            kicker: "PISO 2 · IMPACTO COMUNITARIO",
            name: "Salón Polivalente de Talleres & Escuela de Padres",
            short: "Salón Talleres (56 m²)", area: "56,0 m²", dims: "7,00 × 8,00 m",
            yes: "Mesas plegables de trabajo, sillas apilables para 36–40 personas, pantalla/proyector, tablero acrílico y poceta lateral para talleres de arte, manualidades y capacitación a madres cabeza de hogar.",
            no: "Cero columnas o tabiques intermedios que fragmenten el salón.",
            ops: "Sede de talleres comunitarios y eventos con aliados donantes.",
            cam: { pos: [6.4, 1.75, 14.3], target: [2.2, 1.0, 9.0] }
          },
          {
            id: "f2-ludo", x: 7.0, y: 7.0, w: 5.0, h: 8.0, kind: "fund_ludo", floorMat: "oak", imgIdx: 8,
            kicker: "PISO 2 · REFUERZO ESCOLAR",
            name: "Ludoteca y Sala de Tareas (6 PCs)",
            short: "Ludoteca / 6 PCs", area: "40,0 m²", dims: "5,00 × 8,00 m",
            yes: "Estantería baja de biblioteca y juegos didácticos, 6 estaciones de cómputo para tareas escolares, tapete de lectura y mesas de estudio en jornada tarde.",
            no: "Sin acceso sin supervisión para menores de 4 años.",
            ops: "Acompañamiento escolar a hermanos mayores del barrio.",
            cam: { pos: [7.6, 1.7, 14.2], target: [10.0, 1.0, 9.2] }
          },
          {
            id: "f2-coord", x: 0.0, y: 0.0, w: 3.2, h: 7.0, kind: "office_unit", floorMat: "oak", imgIdx: 7,
            kicker: "PISO 2 · DIRECCIÓN DE SEDE",
            name: "Oficina Privada Coordinadora de Sede + Archivo",
            short: "Of. Coordinadora", area: "22,4 m²", dims: "3,20 × 7,00 m",
            yes: "Despacho privado para la Coordinadora de Sede con escritorio, 2 sillas de atención a padres/auditores ICBF y archivo rodante/metálico con llave para carpetas SIM.",
            no: "La dirección estratégica y recaudación grande operan en tu Edificio Corporativo.",
            ops: "Control documental impecable ante visitas del ICBF.",
            cam: { pos: [1.6, 1.65, 6.4], target: [1.6, 1.0, 1.5] }
          },
          {
            id: "f2-psico", x: 3.2, y: 0.0, w: 3.3, h: 7.0, kind: "mini_cowork", floorMat: "oak", imgIdx: 7,
            kicker: "PISO 2 · EQUIPO TÉCNICO",
            name: "Oficina Psicosocial, Nutrición y Contabilidad",
            short: "Of. Psicosocial", area: "23,1 m²", dims: "3,30 × 7,00 m",
            yes: "4 puestos operativos (psicóloga, nutricionista, trabajador social y auxiliar contable), impresora y mesa rápida de reunión de equipo.",
            no: "Sin mezclar atención a niños pequeños en P2.",
            ops: "Soporta la exigencia interdisciplinaria de contratos CDI ICBF.",
            cam: { pos: [4.8, 1.65, 6.4], target: [4.8, 1.0, 1.5] }
          },
          {
            id: "f2-bod", x: 6.5, y: 3.0, w: 5.5, h: 4.0, kind: "donation_store", floorMat: "concrete", tone: "core", imgIdx: 7,
            kicker: "PISO 2 · LOGÍSTICA SOCIAL",
            name: "Bodega de Donaciones y Mercados",
            short: "Bodega Donaciones", area: "22,0 m²", dims: "5,50 × 4,00 m",
            yes: "Estantería metálica pesada de 4 niveles para ropa, mercados, juguetes, pañales y papelería donada, con mesa de clasificación y registro de inventario.",
            no: "Nunca apilar cajas donadas en pasillos ni aulas infantiles.",
            ops: "Soporta reportes de transparencia para Régimen Tributario Especial (RTE).",
            cam: { pos: [7.0, 1.65, 6.5], target: [10.2, 1.1, 4.3] }
          },
          {
            id: "f2-banos", x: 6.5, y: 0.0, w: 3.0, h: 3.0, kind: "wc_dual_adult", floorMat: "tile_warm", tone: "core", imgIdx: 7,
            kicker: "PISO 2 · SANITARIOS ADULTOS",
            name: "Baños de Adultos Piso 2 (Hombres + Mujeres)",
            short: "Baños Adultos P2", area: "9,0 m²", dims: "3,00 × 3,00 m",
            yes: "2 baños independientes (Hombres y Mujeres) con sanitarios ahorradores, lavamanos con espejo y ventilación natural para docentes, talleristas y padres de familia.",
            no: "Los adultos nunca usan los baños infantiles del Jardín CDI.",
            ops: "Alineado verticalmente sobre la zona húmeda del Piso 1.",
            cam: { pos: [8.0, 1.6, 2.7], target: [7.9, 1.0, 0.6] }
          },
          {
            id: "f2-esc", x: 9.5, y: 0.0, w: 2.5, h: 3.0, kind: "stair_only", floorMat: "concrete", tone: "core", imgIdx: 7,
            kicker: "PISO 2 · CIRCULACIÓN",
            name: "Llegada Escalera Segura con Reja Infantil",
            short: "Escalera P2", area: "7,5 m²", dims: "2,50 × 3,00 m",
            yes: "Escalera amplia con huella antideslizante, doble pasamanos y puerta de seguridad superior.",
            no: "Cero barrotes horizontales escalables por niños.",
            ops: "Conecta hall de recepción P1 con talleres y oficinas P2.",
            cam: { pos: [10.7, 1.7, 2.7], target: [10.7, 0.9, 0.5] }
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
        ceilH: 3.40,
        isBar: true,
        topLabel: "MURO POSTERIOR DE SERVICIOS (3 BAÑOS BLINDADOS · KEG ROOM BAVARIA · CABINA DJ)",
        botLabel: "FACHADA CALLE · ACCESO PLANO SIN ESCALONES (10,00 m)",
        title: "Prototipo Local Bar La Guarida (10 × 14 m = 140 m² · 9 Espacios Completos)",
        sub: "Incluye los 3 Baños Antivandálicos separados (Hombres, Mujeres, PMR), Keg Room Bavaria, Barra 6,5 m, Salón Fútbol 360°, Bancas D30, Cabina DJ y Esclusa Ruido",
        botSub: "ESCLUSA ACÚSTICA DOBLE PUERTA (LEY 2450) · TERRAZA TARDE · AVISO RETROILUMINADO LA GUARIDA",
        walls: [],
        zones: [
          {
            id: "b-barra", x: 0.0, y: 2.5, w: 3.4, h: 8.5, kind: "bar_counter", floorMat: "bar_slate", imgIdx: 10,
            kicker: "BARRA BAVARIA + CONTROL POS",
            name: "Barra Principal 6,5 m (Torres Barril + Coctelería)",
            short: "BARRA BAVARIA", area: "28,9 m²", dims: "3,40 × 8,50 m",
            yes: "Mesón en granito negro/concreto sellado con zócalo acero inox, torres de cerveza de barril (BBC/Club/Stella) y enfriadores bajo barra en comodato Bavaria, 8 sillas cómodas CON espaldar en barra, tira LED 2200K oculta, 2 cámaras cenitales sobre caja/servido y báscula de pesaje.",
            no: "Cero madera blanda en mesón, cero ángulos muertos de cámara y cero anulaciones sin PIN de gerencia.",
            ops: "Atiende consumo en barra y despacho rápido de meseros.",
            cam: { pos: [3.1, 1.65, 10.5], target: [1.1, 1.15, 5.5] }
          },
          {
            id: "b-fut", x: 3.4, y: 2.5, w: 6.6, h: 5.5, kind: "bar_main", floorMat: "bar_slate", imgIdx: 10,
            kicker: "SOLO BAR · SILLAS CÓMODAS + FÚTBOL 360°",
            name: "Salón Principal — Mesas Cómodas, Spots 2200K y 5 TVs",
            short: "Salón Bar + 5 TVs", area: "36,3 m²", dims: "6,60 × 5,50 m",
            yes: "Sillas metálicas soldadas CON espaldar curvo y cojín en vinilo náutico (60% mesas 75 cm + 40% pub 105 cm), spots estrechos 2200K SOLO sobre las mesas en techo negro mate, 1 TV 85\" + 4 TVs 60\" a 2,40 m, 8 parlantes distribuidos + 2 subwoofers y piso antideslizante R11.",
            no: "Cero butacos sin espaldar, cero luz blanca fría ni columnas tapando partidos.",
            ops: "Usa el selector de iluminación arriba del 3D para probar Tarde/Fútbol vs Noche Oscura vs Modo DJ.",
            cam: { pos: [9.4, 1.75, 7.6], target: [5.0, 1.35, 3.8] }
          },
          {
            id: "b-bancas", x: 3.4, y: 8.0, w: 6.6, h: 3.0, kind: "bar_booths", floorMat: "bar_slate", imgIdx: 10,
            kicker: "GRUPOS & BOTELLAS",
            name: "Zona Lounge — Bancas Ergonómicas Verde Botella (D30)",
            short: "Bancas Verde Botella", area: "19,8 m²", dims: "6,60 × 3,00 m",
            yes: "Bancas corridas con espuma alta densidad D30 y espaldar inclinado en vinilo náutico verde botella (#233B2E) lavable en 5 segundos, luz LED cálida en zócalo y mesas pesadas redondeadas para grupos de 6–10 personas.",
            no: "Cero telas absorbentes ni mesas livianas que se volteen.",
            ops: "Zona de mayor consumo por botella, cubetazos y jarras.",
            cam: { pos: [4.2, 1.65, 10.6], target: [8.4, 1.0, 9.2] }
          },
          {
            id: "b-acc", x: 0.0, y: 11.0, w: 10.0, h: 3.0, kind: "bar_entry", floorMat: "bar_slate", imgIdx: 11,
            kicker: "LEY 2450 CONTRA RUIDO",
            name: "Esclusa Acústica Doble Puerta + Terraza Tarde",
            short: "Esclusa Ruido + Acceso", area: "30,0 m²", dims: "10,00 × 3,00 m",
            yes: "Vestíbulo acústico de doble puerta con cierre automático (aísla sonido desde las 9 p.m. para cumplir 60/55 dB en Bogotá), vidrio laminado acústico cerrado en la noche, piso 100% plano anti-tropiezos y terraza protegida para la tarde.",
            no: "Nunca abrir puertas a la calle con música alta después de las 9 p.m.",
            ops: "Evita multas y sellamientos de Secretaría de Ambiente y Policía.",
            cam: { pos: [5.0, 1.65, 13.6], target: [5.0, 1.25, 11.2] }
          },
          {
            id: "b-dj", x: 7.2, y: 0.0, w: 2.8, h: 2.5, kind: "bar_dj", floorMat: "bar_slate", imgIdx: 10,
            kicker: "DJ + CONTROLADOR LUCES DMX",
            name: "Cabina DJ Modular Ocultable + Rack DMX",
            short: "Cabina DJ + DMX", area: "7,0 m²", dims: "2,80 × 2,50 m",
            yes: "Tarima elevada de 35 cm, frente en listones de madera/acero con cubierta abatible, consola DJ + rack DSP/DMX (escenas Tarde → Noche Oscura → Fiesta) y ducto XLR oculto bajo piso.",
            no: "Cero cables cruzando el paso; de domingo a miércoles se tapa en 30 s.",
            ops: "Integra DJ viernes/sábado sin afeamiento entre semana.",
            cam: { pos: [7.6, 1.7, 3.6], target: [8.7, 1.25, 1.0] }
          },
          {
            id: "b-bod", x: 4.2, y: 0.0, w: 3.0, h: 2.5, kind: "keg_room", floorMat: "concrete", tone: "core", imgIdx: 10,
            kicker: "REQUISITO BAVARIA + SNACKS",
            name: "Cuarto Frío Barriles (Keg Room + CO₂) + Bodega",
            short: "Keg Room Bavaria", area: "7,5 m²", dims: "3,00 × 2,50 m",
            yes: "Cuarto refrigerado para barriles de cerveza Bavaria y cilindros de CO₂ con línea corta directa hacia las torres de la barra + bodega cerrada con llave maestra para licor y horno rápido de pasapalos.",
            no: "Cero cocina grande de restaurante ni mermas de comida perecedera.",
            ops: "Cumple la exigencia técnica del comodato de torres Bavaria.",
            cam: { pos: [5.7, 1.65, 2.3], target: [5.7, 1.05, 0.5] }
          },
          {
            id: "b-bh", x: 0.0, y: 0.0, w: 1.5, h: 2.5, kind: "wc_bar_men", floorMat: "bar_tile", tone: "core", imgIdx: 10,
            kicker: "ANTI-BORRACHOS · HOMBRES",
            name: "Baño Hombres Antivandálico",
            short: "Baño Hombres Bar", area: "3,8 m²", dims: "1,50 × 2,50 m",
            yes: "2 orinales cerámicos antivandálicos con divisor metálico, 1 cabina cerrada con sanitario de fluxómetro, lavamanos corrido en concreto sellado con pulsador temporizado, espejo acrílico anclado, enchape piso-techo y sifón central para lavar con manguera.",
            no: "Cero llaves giratorias, cero espejos frágiles ni muebles de madera.",
            ops: "Resiste lleno total con lavado rápido al cierre en 5 minutos.",
            cam: { pos: [0.75, 1.6, 2.25], target: [0.75, 1.05, 0.5] }
          },
          {
            id: "b-bm", x: 1.5, y: 0.0, w: 1.5, h: 2.5, kind: "wc_bar_women", floorMat: "bar_tile", tone: "core", imgIdx: 10,
            kicker: "ANTI-BORRACHOS · MUJERES",
            name: "Baño Mujeres Antivandálico (Iluminación Cálida)",
            short: "Baño Mujeres Bar", area: "3,8 m²", dims: "1,50 × 2,50 m",
            yes: "2 cabinas privadas con puerta reforzada y gancho metálico para bolsos, lavamanos doble en piedra/concreto con pulsadores temporizados, espejo amplio retroiluminado cálido (selfie-friendly pero anclado en marco de acero), secador industrial y sifón central.",
            no: "Cero mala iluminación ni dispensadores plásticos fáciles de romper.",
            ops: "Un buen baño limpio y bien iluminado retiene a los grupos toda la noche.",
            cam: { pos: [2.25, 1.6, 2.25], target: [2.25, 1.05, 0.5] }
          },
          {
            id: "b-bpmr", x: 3.0, y: 0.0, w: 1.2, h: 2.5, kind: "wc_vandal", floorMat: "bar_tile", tone: "core", imgIdx: 10,
            kicker: "ACCESIBILIDAD + ASEO",
            name: "Baño PMR Universal + Cuarto Aseo Bar",
            short: "Baño PMR Bar", area: "3,0 m²", dims: "1,20 × 2,50 m",
            yes: "Acceso 100% plano, puerta ancha 0,95 m, sanitario con barras abatibles en acero inoxidable, lavamanos con pulsador y nicho con llave para traperos y manguera de lavado.",
            no: "Sin escalones ni desniveles peligrosos.",
            ops: "Cumple norma de accesibilidad y facilita aseo nocturno.",
            cam: { pos: [3.6, 1.6, 2.25], target: [3.6, 1.0, 0.5] }
          }
        ]
      }
    }
  }
};
