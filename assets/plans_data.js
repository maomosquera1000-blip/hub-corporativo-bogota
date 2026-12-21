// ============================================================================
// MASTER DATA — V14-RC (86 ESPACIOS EN 8 PLANTAS) · Anteproyecto Técnico en Revisión
// Esquema de anteproyecto: medidas y normativa sujetas a validación con arquitecto,
// ingeniero estructural y asesor de habilitación (SINUPOT / NSR-10 / Res. 3100).
// Revisión 21-dic-2026:
//  - Edificio N1: garaje cubierto elegante de 5,90 m (2 cupos reales sin duplicadores:
//    1 PMR 3,50 m con franja libre de 1,20 m para bicis/motos + 1 SUV 2,40 m) + fondo
//    20 bicicletas, 4 motos y 2 duchas · La Guarida Café 3,90 m · Lobby Boutique 2,20 m
//    con evacuación directa de escalera cerrada (núcleo 4,30 × 4,60 m, techo P1 3,20 m).
//  - Edificio N2–N5: 4 consultorios con ventana, baños PMR por sexo, salas P3/P4 con
//    aforo realista, escalera U que llega a cubierta y rooftop controlado ≤ 75 pers.
//  - Fundación: plataforma elevadora P1↔P2, sala de espera, consultorios 2,80 m,
//    cuarto de residuos independiente, baño PMR en P2 e IDs limpios.
//  - Bar: esclusa acústica reducida de 28,0 m² a 8,4 m² (+19,6 m² para clientes),
//    cabina DJ modular restaurada (6,0 m²) y 3 baños amplios (H, M, PMR 1,80 m).
// Coordenadas en metros a eje: x de izquierda a derecha, y = 0 muro posterior, y = hM fachada.
// ============================================================================
window.BIM_DATA = {
  "edif": {
    "wM": 12,
    "hM": 11,
    "topLabel": "PATIO POSTERIOR VERDE (3,5 m aislamiento · caseta técnica hidroneumático/tanque · ventilación natural)",
    "botLabel": "FACHADA PRINCIPAL BOGOTÁ · 12,00 m FRENTE + 1,5 m ANTEJARDÍN",
    "levels": {
      "1": {
        "title": "Nivel 1 · La Guarida Café + Lobby Boutique + Garaje Elegante 5,90 m (2 Cupos Reales + 20 Bicis y Duchas · 11 Espacios)",
        "sub": "V14-RC Final: Recupera la fachada original con portón negro perforado (5,90 m) bien dimensionado · 2 cupos independientes a nivel sin duplicadores (1 PMR 3,50 m con franja libre 1,20 m + 1 SUV 2,40 m) · Techo 3,20 m que permite escalera U 2,50 × 4,60 m con evacuación directa al Lobby · Bicis y motos entran por la franja del garaje sin cruzar el Lobby",
        "botSub": "3,90 m LA GUARIDA CAFÉ  |  2,20 m LOBBY → EVACUACIÓN  |  5,90 m GARAJE CUBIERTO (1 PMR + 1 SUV + 20 BICIS)",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            1.75,
            0,
            1.75,
            4.6
          ],
          [
            3,
            0,
            3,
            6
          ],
          [
            7.3,
            0,
            7.3,
            6
          ],
          [
            9,
            0,
            9,
            4.6
          ],
          [
            0,
            6,
            3.9,
            6
          ],
          [
            3.9,
            6,
            3.9,
            11
          ],
          [
            6.1,
            6,
            6.1,
            11
          ],
          [
            6.1,
            6,
            7.3,
            6
          ]
        ],
        "doors": [
          [
            1.95,
            11,
            "h"
          ],
          [
            5,
            11,
            "h"
          ],
          [
            9.05,
            11,
            "h"
          ],
          [
            1.5,
            6,
            "h"
          ],
          [
            3.45,
            6,
            "h"
          ],
          [
            0.875,
            4.6,
            "h"
          ],
          [
            2.375,
            4.6,
            "h"
          ],
          [
            2.375,
            0,
            "h"
          ],
          [
            4.25,
            4.6,
            "h"
          ],
          [
            6.4,
            4.6,
            "h"
          ],
          [
            7.3,
            5.3,
            "v"
          ],
          [
            8.15,
            4.6,
            "h"
          ],
          [
            10.5,
            4.6,
            "h"
          ],
          [
            9,
            2.3,
            "v"
          ]
        ],
        "zones": [
          {
            "id": "e1-cafe",
            "x": 0,
            "y": 6,
            "w": 3.9,
            "h": 5,
            "kind": "cafeto",
            "kicker": "NIVEL 1 · MARCA UNIFICADA LA GUARIDA",
            "name": "La Guarida Café (Local Público con Puerta Propia a la Calle)",
            "short": "LA GUARIDA CAFÉ",
            "area": "19,5 m²",
            "dims": "3,90 × 5,00 m",
            "yes": "Puerta propia de vidrio a la calle (separado del garaje por el Lobby central), barra de 3,20 m en concreto sellado y listones de pino, espresso 2 grupos, vitrina de pastelería, horno convector eléctrico, banca verde botella + 4 mesitas y acceso por Trastienda a su Baño PMR.",
            "no": "Sin cocina de gas, freidora ni campana hasta cubierta (evita sobrecosto de ductería y olores hacia la clínica del P2).",
            "ops": "Abre a la calle; puerta RFID al Vestíbulo para miembros del edificio (10% dcto). La ruta de evacuación del edificio no atraviesa el café."
          },
          {
            "id": "e1-serv",
            "x": 0,
            "y": 4.6,
            "w": 3,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIO LA GUARIDA CAFÉ",
            "name": "Trastienda Café (paso a Baño PMR y Basuras)",
            "short": "Trastienda",
            "area": "4,2 m²",
            "dims": "3,00 × 1,40 m",
            "yes": "Pasillo de servicio del café hacia su Baño PMR y el Cuarto de Basuras, independiente del núcleo del edificio.",
            "no": "No se usa como bodega de alimentos (Res. 2674/2013): los insumos van en la barra. Muro sólido hacia el Vestíbulo.",
            "ops": "Espacio de giro libre de 1,50 m frente a la puerta del baño."
          },
          {
            "id": "e1-bano",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 4.6,
            "kind": "wc_pmr_corp",
            "tone": "core",
            "kicker": "NIVEL 1 · BAÑO LA GUARIDA CAFÉ (PMR NTC 6047)",
            "name": "Baño PMR Exclusivo La Guarida Café",
            "short": "Baño PMR Café",
            "area": "8,1 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "1,75 m a eje (≈1,60 m libres para giro de 1,50 m NTC 6047; verificado a escala), puerta 0,95 m que abre hacia afuera, barras abatibles inox, lavamanos manos libres, cambiador y ventilación al patio.",
            "no": "Los clientes del café no suben a los baños de la clínica ni de las oficinas.",
            "ops": "Sobre la columna sanitaria A (x 0–3,0 m), alineada P1→P5."
          },
          {
            "id": "e1-bas",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 4.6,
            "kind": "trash_store",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIO INDEPENDIENTE",
            "name": "Cuarto Basuras Ventilado + Aseo",
            "short": "Basuras + Aseo",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Cuarto de basuras y aseo con poceta, piso lavable con sifón, ventilación al patio y puerta de servicio al patio posterior.",
            "no": "Las basuras no cruzan por el baño.",
            "ops": "El saque de residuos se realiza antes de apertura o al cierre (o hacia el garaje fuera de hora pico)."
          },
          {
            "id": "e1-rec",
            "x": 3.9,
            "y": 6,
            "w": 2.2,
            "h": 5,
            "kind": "reception",
            "kicker": "NIVEL 1 · LOBBY BOUTIQUE CORPORATIVO",
            "name": "Lobby Boutique & Recepción + 2 Torniquetes Ópticos",
            "short": "Lobby Boutique",
            "area": "11,0 m²",
            "dims": "2,20 × 5,00 m",
            "yes": "Pórtico de vidrio piso-techo con marco negro y manija de latón, piso travertino, muro izquierdo de listones de nogal con directorio en latón ('P1 LA GUARIDA CAFÉ · P2 CLÍNICA · P3–P4 OFICINAS · P5 LA GUARIDA ROOFTOP'), counter curvo en piedra oscura a la derecha con halo LED 2700K y 2 torniquetes ópticos con apertura automática ante alarma.",
            "no": "Sin cruce de bicicletas, motos ni público del café; actúa como separador limpio entre el café y el garaje.",
            "ops": "1 recepcionista diurna + 1 host en horario vespertino del Rooftop."
          },
          {
            "id": "e1-vest",
            "x": 3,
            "y": 4.6,
            "w": 4.3,
            "h": 1.4,
            "kind": "corridor",
            "kicker": "NIVEL 1 · SALIDA DE EVACUACIÓN",
            "name": "Vestíbulo de Escalera y Ascensor (Salida Directa al Lobby)",
            "short": "Vestíbulo Esc./Asc.",
            "area": "6,0 m²",
            "dims": "4,30 × 1,40 m",
            "yes": "Recibe la escalera cerrada (puerta verde SALIDA) y el ascensor MRL en línea recta hacia el Lobby y la calle. Puerta cortafuego RFID al costado derecho para ingreso directo desde el garaje.",
            "no": "Libre de mobiliario o bodegaje: es la ruta principal de evacuación del edificio.",
            "ops": "Señalización fotoluminiscente, luces de emergencia y tablero RETIE empotrado. Caseta hidroneumática en patio posterior."
          },
          {
            "id": "e1-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "kicker": "NIVEL 1 · NÚCLEO VERTICAL FIJO (P1→P5)",
            "name": "Escalera U Cerrada (Izq.) + Ascensor MRL PMR (Der.)",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Caja de escalera cerrada de 2,50 × 4,60 m: 2 tramos de 1,20 m (NSR-10 K.3.8.3.3), descanso intermedio de 1,20 m al fondo, tramos de ~2,24 m (contrahuella ≤ 0,18 m y huella 0,28 m con P1 de 3,20 m, sin duplicadores) y rellano de piso de 1,20 m frente a la puerta cortafuego. Ascensor MRL de 1,80 m con ductos técnicos atrás.",
            "no": "El ascensor abre al piso, nunca dentro de la caja de escalera. Sin cuarto de máquinas sobre cubierta.",
            "ops": "Ruta principal de evacuación de P2–P5: puerta siempre destrabada en sentido de salida. Confirmar con el diseñador de incendios si NSR-10 exige presurización o vestíbulo previo."
          },
          {
            "id": "e1-garaje",
            "x": 6.1,
            "y": 6,
            "w": 5.9,
            "h": 5,
            "kind": "garage_2bay",
            "kicker": "NIVEL 1 · GARAJE CUBIERTO PRIVADO (PORTÓN NEGRO PERFORADO)",
            "name": "Garaje Cubierto 2 Cupos Reales (1 PMR 3,50 m + 1 SUV 2,40 m)",
            "short": "Garaje 2 Cupos (5,9m)",
            "area": "29,5 m²",
            "dims": "5,90 × 5,00 m",
            "yes": "Portón motorizado elegante en acero perforado negro mate a la calle, piso epóxico gris oscuro y techo plano de 3,20 m. Dos cupos amplios e independientes lado a lado: izquierda Cupo PMR reglamentario (3,50 × 5,00 m = carro + franja libre de 1,20 m para transferencia y paso de bicis/motos) y derecha Cupo estándar amplio (2,40 × 5,00 m) para SUV de HQ o clínica.",
            "no": "Sin duplicadores hidráulicos (permite techo normal de 3,20 m para que la escalera U quepa según norma) y sin carros bloqueados atrás.",
            "ops": "Comodidad privada para directivos y pacientes con movilidad reducida; ingreso directo al ascensor por puerta RFID sin salir a la calle."
          },
          {
            "id": "e1-vest-gar",
            "x": 7.3,
            "y": 4.6,
            "w": 4.7,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · CONEXIÓN GARAJE → BICIS / DUCHAS / ASCENSOR",
            "name": "Paso Interno Garaje a Bicicletas, Motos, Duchas y Ascensor",
            "short": "Paso Garaje/Bicis",
            "area": "6,6 m²",
            "dims": "4,70 × 1,40 m",
            "yes": "Conecta directamente la franja libre de 1,20 m del garaje con la zona posterior de 20 bicicletas/4 motos, las 2 duchas ciclistas, el cargador EV en muro y la puerta RFID de acceso al ascensor.",
            "no": "Sin carros estacionados en esta franja de maniobra peatonal y de bicicletas.",
            "ops": "Mantiene las bicicletas y motos completamente separadas del Lobby Boutique."
          },
          {
            "id": "e1-p2",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "parking_bikes",
            "kicker": "NIVEL 1 · ZONA POSTERIOR BICICLETAS, MOTOS & EV",
            "name": "Cuarto de 20 Bicicletas, 4 Motos & Cargador EV",
            "short": "20 Bicis + 4 Motos",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "20 ganchos verticales en muro para bicicletas, 4 puestos alineados para motos, cargador EV de pared y acceso directo a las 2 duchas ciclistas con lockers.",
            "no": "Sin automóviles atrás (acceso completamente libre y conducible).",
            "ops": "Supera la cuota de bicicletas del POT Decreto 555 y resuelve estacionamiento de motos del equipo."
          },
          {
            "id": "e1-duch",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "showers",
            "tone": "core",
            "kicker": "NIVEL 1 · BIENESTAR CICLISTAS",
            "name": "Duchas Ciclistas (2) + Lockers",
            "short": "Duchas + Lockers",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "2 duchas en fila con piso antideslizante R11, banca de cambio y 10 lockers ventilados; acceso desde el garaje/bicicletas.",
            "no": "Sardinel impermeable hacia la zona de bicicletas.",
            "ops": "Inicio de la columna sanitaria B (x 7,3–9,0 m), alineada hasta el Nivel 5."
          }
        ]
      },
      "2": {
        "title": "Nivel 2 · Clínica Res. 3100/2019: 4 Consultorios con Ventana + Espera Lineal + 2 Baños PMR por Sexo (9 Espacios)",
        "sub": "V14-RC: Los 4 consultorios tienen ventana (3 a la calle, 1 al patio) · Banda de 2,40 m = sala de espera + corredor clínico · Baño PMR Mujeres y Baño PMR Hombres (Res. 3100/2019 pide baños por sexo con más de 2 consultorios) · Cuarto de aseo + residuos (Res. 591/2024)",
        "botSub": "CONS. 201–203 A LA CALLE · CONS. 204 AL PATIO · ESPERA 2,40 M · BAÑOS PMR M/H · ASEO + RESIDUOS",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            0,
            7,
            12,
            7
          ],
          [
            4,
            7,
            4,
            11
          ],
          [
            8,
            7,
            8,
            11
          ],
          [
            1.75,
            0,
            1.75,
            4.6
          ],
          [
            3,
            0,
            3,
            4.6
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            9,
            0,
            9,
            4.6
          ]
        ],
        "doors": [
          [
            0.875,
            4.6,
            "h"
          ],
          [
            2.375,
            4.6,
            "h"
          ],
          [
            4.25,
            4.6,
            "h"
          ],
          [
            6.4,
            4.6,
            "h"
          ],
          [
            8.15,
            4.6,
            "h"
          ],
          [
            10.5,
            4.6,
            "h"
          ],
          [
            2,
            7,
            "h"
          ],
          [
            6,
            7,
            "h"
          ],
          [
            10,
            7,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "e2-rec",
            "x": 0,
            "y": 4.6,
            "w": 12,
            "h": 2.4,
            "kind": "clinic_rec",
            "kicker": "NIVEL 2 · BIENVENIDA CLÍNICA (RES. 3100/2019)",
            "name": "Recepción + Sala de Espera Lineal + Corredor Clínico (2,40 m)",
            "short": "Recepción + Espera",
            "area": "28,8 m²",
            "dims": "12,00 × 2,40 m",
            "yes": "Banda de 2,40 m: counter no poroso junto al ascensor, 8 sillas en vinilo antifluido contra el muro del núcleo (entre puertas), 1,50 m libres para silla de ruedas y camilla, carro de paro en nicho y pantalla de turnos. Piso vinílico continuo con media caña.",
            "no": "Sin telas, sin tapetes y sin vidrio transparente hacia los consultorios.",
            "ops": "Reparte a los 4 consultorios, los 2 baños PMR, el cuarto de aseo, la escalera y el ascensor."
          },
          {
            "id": "e2-c1",
            "x": 0,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_prima",
            "kicker": "NIVEL 2 · CONSULTORIO PRINCIPAL (TU PRIMA)",
            "name": "Consultorio 201 — Medicina Estética",
            "short": "Cons. 201 (Tu Prima)",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle (mínimo 10 m² con examen físico, Res. 3100 crit. 28.1), muros sólidos y puerta sólida 0,95 m, área de entrevista separada del área de examen por barrera física, camilla eléctrica, nevera de cadena de frío con termohigrómetro y lavamanos manos libres.",
            "no": "Sueroterapia solo con indicación médica y validada con asesor de habilitación (Minsalud ha advertido sobre su uso estético o de bienestar).",
            "ops": "Habilitable en REPS como consulta externa."
          },
          {
            "id": "e2-c2",
            "x": 4,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_spec",
            "kicker": "NIVEL 2 · CONSULTORIO EN RENTA",
            "name": "Consultorio 202 — Especialistas",
            "short": "Consultorio 202",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle, escritorio, camilla de exploración, área de examen separada por barrera física y lavamanos manos libres.",
            "no": "Solo consulta externa. Los procedimientos menores exigen habilitar aparte una sala de procedimientos.",
            "ops": "Renta fija mensual o por franjas mañana/tarde."
          },
          {
            "id": "e2-c3",
            "x": 8,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_std",
            "kicker": "NIVEL 2 · CONSULTORIO EN RENTA",
            "name": "Consultorio 203 — Equipado Llave en Mano",
            "short": "Consultorio 203",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle (ya no queda encerrado), área de examen separada, lavamanos con sensor, escritorio, camilla y fibra dedicada.",
            "no": "Cada consultorio tiene su propia puerta a la espera.",
            "ops": "Listo para que un médico empiece a facturar el día 1."
          },
          {
            "id": "e2-c4",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "consult_func",
            "kicker": "NIVEL 2 · CONSULTORIO SILENCIOSO AL PATIO",
            "name": "Consultorio 204 — Medicina Funcional / Nutrición / Psicología",
            "short": "Consultorio 204",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "13,8 m² con ventana al patio posterior, área de entrevista y área de examen separadas, escritorio, camilla y lavamanos manos libres.",
            "no": "Sin esterilización dentro del consultorio: material desechable o esterilización contratada afuera.",
            "ops": "El consultorio más silencioso del piso."
          },
          {
            "id": "e2-bpmr",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 4.6,
            "kind": "wc_pmr_clinic",
            "tone": "core",
            "kicker": "NIVEL 2 · BAÑO PACIENTES MUJERES (RES. 3100 CRIT. 38)",
            "name": "Baño PMR Mujeres (Pacientes y Personal)",
            "short": "Baño PMR Mujeres",
            "area": "8,0 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "1,75 m a eje (≈1,60 m libres, giro de 1,50 m), puerta que abre hacia afuera, barras abatibles inox, lavamanos con sensor y alarma de llamado.",
            "no": "Nunca guardar traperos ni residuos aquí.",
            "ops": "Lo comparten pacientes y personal (permitido en consulta externa)."
          },
          {
            "id": "e2-pgir",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 4.6,
            "kind": "pgirasa",
            "tone": "core",
            "kicker": "NIVEL 2 · ASEO + RESIDUOS (RES. 591/2024)",
            "name": "Cuarto de Aseo + Almacenamiento de Residuos",
            "short": "Aseo + Residuos",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Poceta de aseo adelante y, al fondo, canecas roja/verde/negra con guardián de cortopunzantes, piso lavable con sifón y ventilación al patio.",
            "no": "Las bolsas solo cruzan la espera cerradas y fuera de horario de consulta (ruta y horario fijados en el plan de residuos).",
            "ops": "Bajan por el ascensor al cierre; recolección por gestor autorizado."
          },
          {
            "id": "e2-bh",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_pmr_clinic",
            "tone": "core",
            "kicker": "NIVEL 2 · BAÑO PACIENTES HOMBRES (RES. 3100 CRIT. 38)",
            "name": "Baño PMR Hombres (Pacientes y Personal)",
            "short": "Baño PMR Hombres",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "1,70 m a eje (≈1,55 m libres), puerta que abre hacia afuera, barras abatibles, lavamanos con sensor y alarma de llamado.",
            "no": "Sin uso como depósito.",
            "ops": "Sobre la columna sanitaria B (x 7,3–9,0 m)."
          },
          {
            "id": "e2-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "kicker": "NIVEL 2 · NÚCLEO VERTICAL FIJO",
            "name": "Escalera U Cerrada + Ascensor MRL PMR",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Puerta cortafuego de la escalera: abre siempre en sentido de salida; de noche no permite reingreso desde la escalera (se libera con la alarma). El ascensor abre a la espera.",
            "no": "Sin acceso de visitantes nocturnos a la clínica; el ascensor solo para aquí con credencial fuera de horario.",
            "ops": "Alineado P1→P5."
          }
        ]
      },
      "3": {
        "title": "Nivel 3 · Open Coworking 24 Puestos + Sala de Juntas al Patio + 4 Cabinas + 4 Sanitarios (10 Espacios)",
        "sub": "V14-RC: Columna sanitaria A de 3,0 m (antebaño + Baño PMR + Baño Hombres) y Baño Mujeres de 2 cabinas en columna B · Sala de Juntas de 13,8 m² (6–8 pers.) con ventana al patio · 2 Cabinas PC a la calle + 2 Cabinas Zoom + antesala · Coffee point y lockers integrados",
        "botSub": "OPEN COWORK 24P · SALA JUNTAS 6–8P · 2 CABINAS PC · 2 ZOOM · 4 SANITARIOS",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            0,
            3.4,
            3,
            3.4
          ],
          [
            1.75,
            0,
            1.75,
            3.4
          ],
          [
            3,
            0,
            3,
            4.6
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            9,
            0,
            9,
            4.6
          ],
          [
            9.8,
            6,
            9.8,
            11
          ],
          [
            9.8,
            6,
            12,
            6
          ]
        ],
        "doors": [
          [
            1.5,
            4.6,
            "h"
          ],
          [
            0.875,
            3.4,
            "h"
          ],
          [
            2.375,
            3.4,
            "h"
          ],
          [
            4.25,
            4.6,
            "h"
          ],
          [
            6.4,
            4.6,
            "h"
          ],
          [
            8.15,
            4.6,
            "h"
          ],
          [
            10.5,
            4.6,
            "h"
          ],
          [
            9.8,
            6.6,
            "v"
          ],
          [
            9.8,
            7.8,
            "v"
          ],
          [
            9.8,
            9.05,
            "v"
          ],
          [
            9.8,
            10.35,
            "v"
          ]
        ],
        "zones": [
          {
            "id": "e3-open",
            "x": 0,
            "y": 4.6,
            "w": 9.8,
            "h": 6.4,
            "kind": "cowork_open",
            "kicker": "NIVEL 3 · PLANTA ABIERTA SIN MESAS FIJAS",
            "name": "Zona Open Coworking — Libre Rotación (24 Puestos)",
            "short": "Open Coworking (24p)",
            "area": "62,7 m²",
            "dims": "9,80 × 6,40 m",
            "yes": "4 mesas largas de 6 puestos en roble/acero con canaleta eléctrica + USB-C + Ethernet, 24 sillas ergonómicas, bafles acústicos, ventanal a la calle de 9,80 m, coffee point con agua/café, 16 lockers e impresora contra el muro del núcleo. Política clear-desk diaria.",
            "no": "Sin mesas reservadas fijas (≈2,6 m² por puesto: mantener tope de 24).",
            "ops": "Atiende 45–55 miembros híbridos activos entre P3 y P4."
          },
          {
            "id": "e3-sala",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "boardroom_p3",
            "kicker": "NIVEL 3 · SALA JUNTAS 6–8 PERS. (RESERVA APP 1–2 H)",
            "name": "Sala de Juntas P3 (6–8p · Pantalla 75\" 4K + Mesón Auxiliar)",
            "short": "Sala P3 (6–8p AV)",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Mesa principal cómoda para 6 personas + mesón rectangular auxiliar lateral para 2 puestos adicionales (máx. 8), ventana al patio, pantalla profesional TV 75\" 4K (o proyector láser tiro corto con telón 100\" a elección, sin duplicar sistemas), hub HDMI/USB-C, acústica STC ≥ 42 dB y cerradura PIN conectada a la App.",
            "no": "Solo con reserva previa en la App en bloques de 1 h o 2 h (liberación automática por no-show a los 15 min). No saturar el muro corto con doble pantalla innecesaria.",
            "ops": "Atiende juntas medianas sin bloquear la Gran Sala de P4; incluida por créditos en todos los planes."
          },
          {
            "id": "e3-lob",
            "x": 9.8,
            "y": 4.6,
            "w": 2.2,
            "h": 1.4,
            "kind": "corridor",
            "kicker": "NIVEL 3 · ANTESALA",
            "name": "Antesala de la Sala de Juntas",
            "short": "Antesala Sala",
            "area": "3,1 m²",
            "dims": "2,20 × 1,40 m",
            "yes": "Abierta al open: da la puerta de la Sala de Juntas sin que se abra contra una cabina.",
            "no": "Sin mobiliario.",
            "ops": "Pantalla de reserva de la sala junto a la puerta."
          },
          {
            "id": "e3-pods",
            "x": 9.8,
            "y": 6,
            "w": 2.2,
            "h": 2.4,
            "kind": "zoom_pods",
            "kicker": "NIVEL 3 · LLAMADAS EN SILENCIO (APP 30 / 60 / 90 MIN)",
            "name": "2 Cabinas Acústicas Zoom (Bloques 30 / 60 / 90 min)",
            "short": "2 Cabinas Zoom",
            "area": "5,3 m²",
            "dims": "2 × (2,20 × 1,20 m)",
            "yes": "2 cabinas individuales insonorizadas (vidrio laminado 5+5 y madera acústica, STC ≥ 42 dB), repisa para laptop, luz frontal y extractor silencioso.",
            "no": "No se arriendan como puestos fijos; rotación ágil para videollamadas confidenciales.",
            "ops": "Fabricación local con vidriero acústico (~$22M–$28M las 4 cabinas de P3 vs. >$75M importadas)."
          },
          {
            "id": "e3-pc",
            "x": 9.8,
            "y": 8.4,
            "w": 2.2,
            "h": 2.6,
            "kind": "pc_cubicles",
            "kicker": "NIVEL 3 · CABINAS CERRADAS CON MONITOR (RESERVA APP + PIN)",
            "name": "2 Cabinas Cerradas con PC / Monitor 27\" (PIN App)",
            "short": "2 Cabinas PC (PIN)",
            "area": "5,7 m²",
            "dims": "2 × (2,20 × 1,30 m)",
            "yes": "2 cabinas cerradas con ventana a la calle y cerradura PIN que solo se abre con reserva en la App; escritorio, monitor 27\" + dock USB-C y silla ergonómica.",
            "no": "Ninguna cabina pertenece a un solo usuario; son amenidad compartida rotativa por créditos de plan u horas extra.",
            "ops": "Protege los equipos de cómputo y genera ingresos adicionales por horas extra en App."
          },
          {
            "id": "e3-bpmr",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_women_corp",
            "tone": "core",
            "kicker": "NIVEL 3 · BAÑO ACCESIBLE (NTC 6047)",
            "name": "Baño PMR Mixto Piso 3",
            "short": "Baño PMR P3",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "1,75 m a eje (≈1,60 m libres, giro 1,50 m), puerta 0,95 m desde el antebaño, sanitario con barras abatibles y ventilación al patio.",
            "no": "Sin materiales porosos.",
            "ops": "Columna sanitaria A, alineada P1→P5."
          },
          {
            "id": "e3-bh",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_men_corp",
            "tone": "core",
            "kicker": "NIVEL 3 · SANITARIO HOMBRES",
            "name": "Baño Hombres Piso 3 (1 sanitario + 1 orinal)",
            "short": "Baño Hombres P3",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "1,25 m a eje (≈1,10 m libres): sanitario ahorrador al fondo y orinal con sensor; lavamanos en el antebaño.",
            "no": "Sin cruce con la escalera.",
            "ops": "Columna sanitaria A."
          },
          {
            "id": "e3-bm",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_women_corp",
            "tone": "core",
            "kicker": "NIVEL 3 · BAÑO MUJERES (COLUMNA B)",
            "name": "Baño Mujeres Piso 3 (2 cabinas + lavamanos)",
            "short": "Baño Mujeres P3",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "Pasillo de 0,90 m con lavamanos y espejo a la entrada y 2 cabinas de 0,80 × 1,50 m con puerta piso-techo al fondo.",
            "no": "Sin materiales porosos.",
            "ops": "Con la columna A suma 4 sanitarios + 1 orinal para ~40 personas (Res. 2400/1979, art. 17: 1 por cada 15)."
          },
          {
            "id": "e3-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 3 · ANTEBAÑO",
            "name": "Antebaño con 2 Lavamanos y Espejo",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Mesón con 2 lavamanos de pulsador temporizado y espejo; reparte a los 2 baños de la columna A y deja la fila fuera de la circulación.",
            "no": "Sin almacenamiento.",
            "ops": "Ventilación mecánica a cubierta."
          },
          {
            "id": "e3-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "kicker": "NIVEL 3 · NÚCLEO VERTICAL FIJO",
            "name": "Escalera U Cerrada + Ascensor MRL",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Acceso RFID diurno. Puerta cortafuego de escalera con salida libre siempre y reingreso controlado de noche (se libera con la alarma).",
            "no": "Sin acceso de visitantes nocturnos.",
            "ops": "Alineado P1→P5."
          }
        ]
      },
      "4": {
        "title": "Nivel 4 · 3 Oficinas en Renta + Nuestra HQ a la Calle + Gran Sala 10–12p al Patio (10 Espacios)",
        "sub": "V14-RC: 3 oficinas en renta + HQ a la calle (13,2 m² c/u) · Gran Sala de 21,6 m² (10–12 puestos cómodos, máx. 14 con apoyo) con ventana al patio · Hall Ejecutivo de 2,0 m sin cruces internos",
        "botSub": "OF. 401–403 + HQ A LA CALLE · HALL EJECUTIVO 2,0 M · GRAN SALA 10–12P · BAÑOS EJECUTIVOS",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            0,
            3.4,
            3,
            3.4
          ],
          [
            1.75,
            0,
            1.75,
            3.4
          ],
          [
            3,
            0,
            3,
            4.6
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            0,
            6.6,
            12,
            6.6
          ],
          [
            3,
            6.6,
            3,
            11
          ],
          [
            6,
            6.6,
            6,
            11
          ],
          [
            9,
            6.6,
            9,
            11
          ]
        ],
        "doors": [
          [
            1.5,
            4.6,
            "h"
          ],
          [
            0.875,
            3.4,
            "h"
          ],
          [
            2.375,
            3.4,
            "h"
          ],
          [
            4.25,
            4.6,
            "h"
          ],
          [
            6.4,
            4.6,
            "h"
          ],
          [
            9.5,
            4.6,
            "h"
          ],
          [
            1.5,
            6.6,
            "h"
          ],
          [
            4.5,
            6.6,
            "h"
          ],
          [
            7.5,
            6.6,
            "h"
          ],
          [
            10.5,
            6.6,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "e4-of1",
            "x": 0,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "office_unit",
            "kicker": "NIVEL 4 · OFICINA PRIVADA 401",
            "name": "Oficina 401 — Gerencia / Empresa Inquilina",
            "short": "Oficina 401",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta PIN propia al Hall Ejecutivo, escritorio gerencial + 3 puestos, credenza con llave y VLAN dedicada.",
            "no": "Tabique en drywall doble acústico hasta la placa (permite unir 2 oficinas).",
            "ops": "Renta todo incluido con acceso a la Gran Sala por créditos."
          },
          {
            "id": "e4-of2",
            "x": 3,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "office_unit",
            "kicker": "NIVEL 4 · OFICINA PRIVADA 402",
            "name": "Oficina 402 — RRHH / Admin Inquilina",
            "short": "Oficina 402",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta PIN propia al Hall Ejecutivo, escritorio gerencial + 3 puestos, credenza con llave y VLAN dedicada.",
            "no": "Tabique en drywall doble acústico hasta la placa (permite unir 2 oficinas).",
            "ops": "Ideal para RRHH o administración de una empresa inquilina."
          },
          {
            "id": "e4-of3",
            "x": 6,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "office_unit",
            "kicker": "NIVEL 4 · OFICINA PRIVADA 403",
            "name": "Oficina 403 — Equipo Comercial / Legal",
            "short": "Oficina 403",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta PIN propia al Hall Ejecutivo, escritorio gerencial + 3 puestos, credenza con llave y VLAN dedicada.",
            "no": "Tabique en drywall doble acústico hasta la placa (permite unir 2 oficinas).",
            "ops": "Contrato flexible todo incluido."
          },
          {
            "id": "e4-hq",
            "x": 9,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "hq_office",
            "kicker": "NIVEL 4 · NUESTRA SEDE PRIVADA",
            "name": "Nuestra Oficina Privada HQ (Holding)",
            "short": "Nuestra HQ",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "Esquinera a la calle con ventanal, puerta biométrica exclusiva desde el Hall Ejecutivo, despacho de dirección en nogal, 2 puestos administrativos y archivo con caja fuerte.",
            "no": "Ningún inquilino ni visitante entra sin tu huella.",
            "ops": "Centro de mando privado de La Guarida Café, Clínica, Fundación y La Guarida Bar/Rooftop."
          },
          {
            "id": "e4-corr",
            "x": 0,
            "y": 4.6,
            "w": 12,
            "h": 2,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · HALL EJECUTIVO (2,0 m)",
            "name": "Hall Ejecutivo + Pasillo (Oficinas, Gran Sala, Baños)",
            "short": "Hall Ejecutivo",
            "area": "24,0 m²",
            "dims": "12,00 × 2,00 m",
            "yes": "Sales del ascensor a un hall de 2,0 m con 2 sillones de espera y estación de agua; reparte a las 4 oficinas, la Gran Sala, los baños y la escalera.",
            "no": "Nadie atraviesa una sala ni una oficina para llegar a otra.",
            "ops": "Privacidad ejecutiva real."
          },
          {
            "id": "e4-sala",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 4.6,
            "kind": "boardroom",
            "kicker": "NIVEL 4 · LA SALA PRINCIPAL DEL EDIFICIO (APP 1–2 H)",
            "name": "Gran Sala Corporativa (10–12p · Pantalla 85\" 4K o Proyección 120\")",
            "short": "Gran Sala (12p AV)",
            "area": "21,6 m²",
            "dims": "4,70 × 4,60 m",
            "yes": "21,6 m² con ventana al patio: mesa ovalada de nogal cómoda para 10–12 personas (+ credenza auxiliar lateral para apoyo o hasta 14 en sesiones especiales), elegir un sistema principal limpio (pantalla 85\" 4K de alto brillo o proyector láser 4.500 lm con telón 120\"), cámara 4K con seguimiento de voz, micrófonos de techo y cerradura PIN (App, bloques 1–2 h).",
            "no": "Nadie atraviesa la sala para ir a otro espacio; sin cables sueltos ni doble sistema redundante en el mismo muro.",
            "ops": "Incluida por créditos en planes Empresa Suite / Ágil + alquiler externo ($150K–$190K/h)."
          },
          {
            "id": "e4-bh",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_exec_shower",
            "tone": "core",
            "kicker": "NIVEL 4 · BAÑO EJECUTIVO PMR + DUCHA",
            "name": "Baño Ejecutivo 1 (PMR + Ducha Privada)",
            "short": "Baño Ejec. + Ducha",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "1,75 m a eje (≈1,60 m libres, giro 1,50 m), puerta desde el antebaño, sanitario con barras abatibles y ducha a ras de piso con cortina de vidrio.",
            "no": "Columna sanitaria A, alineada P1→P5.",
            "ops": "Servicio ejecutivo del piso y de la HQ."
          },
          {
            "id": "e4-bm",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_women_corp",
            "tone": "core",
            "kicker": "NIVEL 4 · BAÑO EJECUTIVO 2",
            "name": "Baño Ejecutivo 2 (Visitas Juntas)",
            "short": "Baño Ejec. 2",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "1,25 m a eje (≈1,10 m libres), puerta desde el antebaño, sanitario con sensor; lavamanos en el antebaño.",
            "no": "Acabados ejecutivos.",
            "ops": "Para visitantes de la Gran Sala y las oficinas."
          },
          {
            "id": "e4-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · ANTEBAÑO",
            "name": "Antebaño con 2 Lavamanos y Espejo",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Mesón con 2 lavamanos de pulsador temporizado y espejo; reparte a los 2 baños de la columna A y deja la fila fuera de la circulación.",
            "no": "Sin almacenamiento.",
            "ops": "Ventilación mecánica a cubierta."
          },
          {
            "id": "e4-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "kicker": "NIVEL 4 · NÚCLEO VERTICAL FIJO",
            "name": "Escalera U Cerrada + Ascensor MRL",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Acceso RFID diurno. Puerta cortafuego de escalera con salida libre siempre y reingreso controlado de noche (se libera con la alarma).",
            "no": "Sin acceso de visitantes nocturnos.",
            "ops": "Abre directo al Hall Ejecutivo."
          }
        ]
      },
      "5": {
        "title": "Nivel 5 · La Guarida Rooftop — Club Carnet Corporativo (9 Espacios · Aforo ≤ 75)",
        "sub": "V14-RC: La escalera cerrada llega al P5 como salida de evacuación · Aforo controlado ≤ 75 (≈45 sentados) · 5 sanitarios (PMR + Hombres + Mujeres 2 cabinas) · Barra con bodega · Fuego de bioetanol (validar con Bomberos)",
        "botSub": "LA GUARIDA ROOFTOP · AFORO ≤ 75 · VIDRIO 2,10 M + JARDINERA 1 M · 5 SANITARIOS",
        "walls": [
          [
            0,
            4.6,
            9,
            4.6
          ],
          [
            0,
            3.4,
            3,
            3.4
          ],
          [
            1.75,
            0,
            1.75,
            3.4
          ],
          [
            3,
            0,
            3,
            4.6
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            9,
            0,
            9,
            4.6
          ]
        ],
        "doors": [
          [
            1.5,
            4.6,
            "h"
          ],
          [
            0.875,
            3.4,
            "h"
          ],
          [
            2.375,
            3.4,
            "h"
          ],
          [
            4.25,
            4.6,
            "h"
          ],
          [
            6.4,
            4.6,
            "h"
          ],
          [
            8.15,
            4.6,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "e5-perg",
            "x": 0,
            "y": 6,
            "w": 6,
            "h": 5,
            "kind": "rooftop_pergola",
            "kicker": "NIVEL 5 · ZONA CUBIERTA + FUEGO BIOETANOL",
            "name": "Pérgola Fija Acero+WPC + Lounge + Fuego de Bioetanol",
            "short": "Pérgola + Fuego",
            "area": "30,0 m²",
            "dims": "6,00 × 5,00 m",
            "yes": "Pérgola fija de acero negro + WPC + policarbonato transparente, sofás bajos verde botella, fuego de bioetanol certificado lejos del WPC y, en el borde, jardinera de 1 m + vidrio laminado de 2,10 m.",
            "no": "Sin gas en cubierta ni llama abierta bajo la pérgola sin concepto de Bomberos; sin muebles de tela ni sillas altas junto al borde.",
            "ops": "L–Mié 8 a.m.–6 p.m. y Jue–Vie 8 a.m.–3 p.m.: Lounge gratuito para miembros (sujeto a aseo/mantenimiento/eventos); L–Mié noche y Dom: Eventos privados con catering obligatorio contigo; Jue–Sáb 4:30–11:30 p.m.: La Guarida Rooftop."
          },
          {
            "id": "e5-mir",
            "x": 6,
            "y": 6,
            "w": 6,
            "h": 5,
            "kind": "rooftop_deck",
            "kicker": "NIVEL 5 · MIRADOR ANTI-CAÍDAS (2,10 M)",
            "name": "Terraza Mesas Bajas + Jardinera 1 m + Vidrio 2,10 m",
            "short": "Terraza Segura",
            "area": "30,0 m²",
            "dims": "6,00 × 5,00 m",
            "yes": "Doble barrera continua: jardinera pesada de ladrillo de 1,00 × 0,90 m + vidrio templado laminado 10+10 mm de 2,10 m, mesas bajas (75 cm) con sillas cómodas y deck WPC.",
            "no": "Sin butacos altos pegados al borde ni parlantes apuntando hacia vecinos (DSP direccionado adentro).",
            "ops": "Aforo autorizado máx. 75 personas en TODO el rooftop (≈53 m² útiles tras jardineras: 75 de pie o ≈45 sentados). Con ≤ 100 basta 1 salida (NSR-10 Tabla K.3.4-1); conteo en puerta por el host."
          },
          {
            "id": "e5-hall",
            "x": 0,
            "y": 4.6,
            "w": 12,
            "h": 1.4,
            "kind": "corridor",
            "kicker": "NIVEL 5 · LLEGADA ESCALERA + ASCENSOR (1,80 m)",
            "name": "Hall de Llegada + Frente de Barra",
            "short": "Hall + Frente Barra",
            "area": "16,8 m²",
            "dims": "12,00 × 1,40 m",
            "yes": "Recibe la escalera (salida de evacuación) y el ascensor, y abre a la Pérgola, la Terraza, el Antebaño, el Baño de Mujeres y el frente de la Barra.",
            "no": "Nada de mesas ni bodegaje frente a la puerta de la escalera: debe quedar libre siempre.",
            "ops": "Punto de conteo de aforo (host con contador) en horario La Guarida Rooftop."
          },
          {
            "id": "e5-bar",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "rooftop_bar",
            "kicker": "NIVEL 5 · BARRA LA GUARIDA CUBIERTA",
            "name": "Barra Cubierta + Bodega (Torres de Barril, POS, DSP)",
            "short": "Barra + Bodega",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Barra de 3,0 m frente al hall y la terraza: mesón granito/concreto, torre de cerveza de barril, enfriadores bajo barra, cámara cenital sobre caja, consola DSP, bodega con llave al fondo y persiana metálica de cierre.",
            "no": "Sin clientes detrás de la barra ni botellas expuestas de domingo a miércoles.",
            "ops": "Misma disciplina anti-merma que los bares La Guarida."
          },
          {
            "id": "e5-bano",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_vandal",
            "tone": "core",
            "kicker": "NIVEL 5 · BAÑO ACCESIBLE (NTC 6047)",
            "name": "Baño PMR Mixto Antivandálico P5",
            "short": "Baño PMR",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "1,75 m a eje (≈1,60 m libres, giro 1,50 m), puerta desde el antebaño, piso R11 con sifón y sanitario fluxómetro con barras abatibles.",
            "no": "Prohibido bajar a baños de pisos inferiores.",
            "ops": "Columna sanitaria A, alineada P1→P5."
          },
          {
            "id": "e5-bh",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_vandal",
            "tone": "core",
            "kicker": "NIVEL 5 · BAÑO HOMBRES",
            "name": "Baño Hombres P5 (1 sanitario + 2 orinales)",
            "short": "Baño Hombres",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "2 orinales antivandálicos en el muro largo y cabina de sanitario al fondo; piso R11 con sifón. Lavamanos en el antebaño.",
            "no": "Sin lavamanos adentro.",
            "ops": "Columna sanitaria A."
          },
          {
            "id": "e5-bm",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_vandal",
            "tone": "core",
            "kicker": "NIVEL 5 · BAÑO MUJERES (COLUMNA B)",
            "name": "Baño Mujeres P5 (2 cabinas + lavamanos)",
            "short": "Baño Mujeres",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "Pasillo de 0,90 m con lavamanos de pulsador y espejo anclado + 2 cabinas reforzadas con gancho para bolsos; piso R11 con sifón.",
            "no": "Sin accesorios rompibles.",
            "ops": "Mujeres: 3 sanitarios (2 + PMR); hombres: 1 + 2 orinales, para 75 personas (ref. IPC 2018: 1 por cada 40 por sexo)."
          },
          {
            "id": "e5-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 5 · ANTEBAÑO",
            "name": "Antebaño con 2 Lavamanos y Espejo",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Mesón con 2 lavamanos de pulsador temporizado y espejo; reparte a los 2 baños de la columna A y deja la fila fuera de la circulación.",
            "no": "No abre a la Pérgola: se entra solo desde el Hall.",
            "ops": "Ventilación mecánica a cubierta."
          },
          {
            "id": "e5-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "kicker": "NIVEL 5 · LLEGADA ESCALERA + ASCENSOR",
            "name": "Llegada Escalera (Salida de Evacuación) + 5ta Parada Ascensor",
            "short": "Esc. + Asc. + Tanques",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "La escalera cerrada llega al P5 con puerta que abre siempre hacia ella: es la salida de evacuación del rooftop. Ascensor por credencial: desde las 5 p.m. los invitados solo marcan P1 ↔ P5.",
            "no": "Nunca depender del ascensor para evacuar ni bloquear la escalera.",
            "ops": "Validar con el diseñador si NSR-10 K.3.15 (lugares de reunión) exige 2ª salida; alternativa: escalera metálica exterior en el patio posterior."
          }
        ]
      }
    }
  },
  "fund": {
    "wM": 12,
    "levels": {
      "1": {
        "hM": 18,
        "topLabel": "PATIO POSTERIOR TERAPÉUTICO DE MARCHA & ACTIVACIÓN (48 m² · piso EPDM antideslizante · salida desde Rehabilitación y Corredor)",
        "botLabel": "FACHADA FUNDACIÓN ALAS Y RAÍCES · BOSA / SUR (12,00 m FRENTE)",
        "title": "Piso 1 Fundación · Rehabilitación Multi-Etaria + Sala de Espera + La Guarida Café Interno (15 Espacios · Planta Plana)",
        "sub": "V14-RC: Acceso a nivel de andén · Plataforma elevadora P1↔P2 · Sala de Espera + Banco de Ayudas en frente derecho (21 m²) · Consultorios 2,80 m · Cuarto de residuos con puerta propia al patio · IDs depurados",
        "botSub": "ESCALERA + PLATAFORMA P2 | RECEPCIÓN A NIVEL | SALA DE ESPERA + AYUDAS TÉCNICAS",
        "walls": [
          [
            5.25,
            0,
            5.25,
            14
          ],
          [
            6.75,
            0,
            6.75,
            14
          ],
          [
            2.5,
            14,
            2.5,
            18
          ],
          [
            0,
            14,
            12,
            14
          ],
          [
            6.75,
            14,
            6.75,
            18
          ],
          [
            2.5,
            15.6,
            4.2,
            15.6
          ],
          [
            4.2,
            14,
            4.2,
            15.6
          ]
        ],
        "doors": [
          [
            4.6,
            18,
            "h"
          ],
          [
            2.5,
            16.8,
            "v"
          ],
          [
            3.35,
            15.6,
            "h"
          ],
          [
            6,
            14,
            "h"
          ],
          [
            6,
            0,
            "h"
          ],
          [
            6.75,
            16.8,
            "v"
          ],
          [
            9.4,
            14,
            "h"
          ],
          [
            5.25,
            10.8,
            "v"
          ],
          [
            5.25,
            6.2,
            "v"
          ],
          [
            5.25,
            3.4,
            "v"
          ],
          [
            5.25,
            1,
            "v"
          ],
          [
            6.75,
            12.4,
            "v"
          ],
          [
            6.75,
            9.8,
            "v"
          ],
          [
            6.75,
            7.1,
            "v"
          ],
          [
            6.75,
            3.4,
            "v"
          ],
          [
            6.75,
            0.75,
            "v"
          ],
          [
            9.4,
            0,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "f1-corr",
            "x": 5.25,
            "y": 0,
            "w": 1.5,
            "h": 14,
            "kind": "corridor",
            "tone": "core",
            "kicker": "PISO 1 CENTRO · EJE SEGURO PMR + VISIBILIDAD TOTAL (1,50 m)",
            "name": "Corredor Central Accesible (1,50 m — Planta Plana)",
            "short": "Corredor 1,50 m",
            "area": "21,0 m²",
            "dims": "1,50 × 14,00 m",
            "yes": "Eje plano sin escalones de 1,50 m con CCTV y puertas con visor de vidrio hacia todas las salas y consultorios (regla de cero atención 1-a-1 a puerta cerrada). Conecta la recepción con todas las salas y, al fondo, con el Patio Terapéutico de 48 m².",
            "no": "Sin escalones, sin pasillos angostos ni cuartos cerrados sin visibilidad.",
            "ops": "Habilitable como IPS ambulatoria de rehabilitación (Res. 3100/2019, baja complejidad)."
          },
          {
            "id": "f1-rehab",
            "x": 0,
            "y": 7.6,
            "w": 5.25,
            "h": 6.4,
            "kind": "rehab_gym",
            "kicker": "PISO 1 IZQ. · REHABILITACIÓN INFANTIL (CON ACUDIENTE)",
            "name": "Gimnasio Terapéutico Pediátrico & Sensorial",
            "short": "Rehab. Infantil",
            "area": "33,6 m²",
            "dims": "5,25 × 6,40 m",
            "yes": "33,6 m²: puerta doble de 1,50 m con visor, piso continuo amortiguador lavable, barras paralelas pediátricas con espejo postural, rampa/escalera de marcha infantil, colchonetas Bobath, espaldera, columpio sensorial y banca para el acudiente.",
            "no": "Sin niños sin acudiente (sin custodia de 8 horas); sin máquinas de gimnasio comercial.",
            "ops": "1ra valoración gratis + becas Sisbén A/B financiadas por subsidio cruzado y convenios EPS/donantes."
          },
          {
            "id": "f1-c1",
            "x": 0,
            "y": 4.8,
            "w": 5.25,
            "h": 2.8,
            "kind": "fund_consult",
            "kicker": "PISO 1 IZQ. · CONSULTORIO 1 (RES. 3100/2019)",
            "name": "Consultorio 1 — Valoración Gratuita & Fisioterapia",
            "short": "Cons. 1 (Valoración)",
            "area": "14,7 m²",
            "dims": "5,25 × 2,80 m",
            "yes": "14,7 m² (mín. 10 m² con examen, Res. 3100 crit. 28.1), puerta 0,95 m con visor, área de entrevista y de examen separadas por barrera, camilla, escritorio, ultrasonido/TENS, lavamanos manos libres y silla para acompañante.",
            "no": "Nunca puerta opaca cerrada en citas con menores.",
            "ops": "Valoraciones gratuitas. Si la valoración la hace un médico, habilitar también medicina general."
          },
          {
            "id": "f1-c2",
            "x": 0,
            "y": 2,
            "w": 5.25,
            "h": 2.8,
            "kind": "fund_consult_psy",
            "kicker": "PISO 1 IZQ. · CONSULTORIO 2 (RES. 3100/2019)",
            "name": "Consultorio 2 — Fonoaudiología & Psicología Clínica",
            "short": "Cons. 2 (Fono/Psico)",
            "area": "14,7 m²",
            "dims": "5,25 × 2,80 m",
            "yes": "14,7 m², puerta 0,95 m con visor (protección de menores) y muros con aislamiento acústico real, mesa terapéutica con espejo didáctico, escritorio y lavamanos.",
            "no": "Sin atención de menores sin acudiente en sala o a la vista.",
            "ops": "Lenguaje, neurodesarrollo infantil y salud mental de jóvenes y cuidadores."
          },
          {
            "id": "f1-bpmr",
            "x": 0,
            "y": 0,
            "w": 5.25,
            "h": 2,
            "kind": "wc_pmr_ped",
            "tone": "core",
            "kicker": "PISO 1 IZQ. · BAÑO ACCESIBLE MUJERES",
            "name": "Baño PMR Mujeres / Niñas + Cambiador",
            "short": "Baño PMR Mujeres",
            "area": "10,5 m²",
            "dims": "5,25 × 2,00 m",
            "yes": "Puerta 0,95 m al corredor, giro de 1,50 m, barras abatibles a doble altura (niño/adulto), lavamanos con sensor, cambiador y alarma de llamado.",
            "no": "Sin barreras arquitectónicas.",
            "ops": "Res. 3100: las terapias exigen baños separados por sexo."
          },
          {
            "id": "f1-pgir",
            "x": 6.75,
            "y": 0,
            "w": 5.25,
            "h": 1.5,
            "kind": "pgirasa",
            "tone": "core",
            "kicker": "PISO 1 DER. · RESIDUOS + ASEO (RES. 591/2024)",
            "name": "Cuarto de Aseo + Almacenamiento de Residuos",
            "short": "Aseo + Residuos",
            "area": "7,9 m²",
            "dims": "5,25 × 1,50 m",
            "yes": "Puerta propia al corredor y puerta de servicio al patio, poceta de aseo, canecas roja/verde/negra, piso lavable con sifón y ventilación natural.",
            "no": "Los residuos nunca pasan por un baño ni por la sala de espera.",
            "ops": "Recolección por gestor autorizado según plan de residuos."
          },
          {
            "id": "f1-rehab-adult",
            "x": 6.75,
            "y": 1.5,
            "w": 5.25,
            "h": 3.9,
            "kind": "rehab_adult",
            "kicker": "PISO 1 DER. · REHABILITACIÓN JÓVENES & ADULTO MAYOR",
            "name": "Sala Rehabilitación Física (Jóvenes & Adultos Mayores)",
            "short": "Rehab. Adulto/Joven",
            "area": "20,5 m²",
            "dims": "5,25 × 3,90 m",
            "yes": "20,5 m²: barras paralelas de adulto de 3 m, escalera de reeducación de marcha, 2 camillas, bicicleta estática reclinada, poleas de hombro y electroterapia; el patio terapéutico queda a 5 m por el corredor.",
            "no": "Sin pesas libres de riesgo; equipamiento estrictamente orientado a rehabilitación física clínica.",
            "ops": "Atiende lesiones deportivas en jóvenes, post-ACV, prótesis y movilidad en adultos mayores (Sisbén becado + tarifa solidaria / SOAT / ARL / EPS como potencial)."
          },
          {
            "id": "f1-to",
            "x": 6.75,
            "y": 5.4,
            "w": 5.25,
            "h": 3.4,
            "kind": "ot_room",
            "kicker": "PISO 1 DER. · TERAPIA OCUPACIONAL & COGNITIVA",
            "name": "Sala Terapia Ocupacional & Motricidad Fina",
            "short": "Terapia Ocupacional",
            "area": "17,9 m²",
            "dims": "5,25 × 3,40 m",
            "yes": "17,9 m²: mesas regulables para silla de ruedas, tableros de motricidad fina, estimulación cognitiva y entrenamiento de autonomía diaria.",
            "no": "Sin hacinamiento; circulación libre para sillas de ruedas y caminadores.",
            "ops": "Complementa fisioterapia para reinserción laboral y escolar real."
          },
          {
            "id": "f1-bano-h",
            "x": 6.75,
            "y": 8.8,
            "w": 5.25,
            "h": 2,
            "kind": "wc_child",
            "tone": "core",
            "kicker": "PISO 1 DER. · BAÑO ACCESIBLE HOMBRES",
            "name": "Baño PMR Hombres / Niños + Ducha de Paciente",
            "short": "Baño PMR Hombres",
            "area": "10,5 m²",
            "dims": "5,25 × 2,00 m",
            "yes": "Baño accesible amplio con giro de 1,50 m, barras abatibles, lavamanos con sensor y ducha a ras de piso para pacientes de rehabilitación (vestier).",
            "no": "Totalmente separado del cuarto de residuos.",
            "ops": "Res. 3100/2019: baños separados por sexo para terapias."
          },
          {
            "id": "f1-cafe",
            "x": 6.75,
            "y": 10.8,
            "w": 5.25,
            "h": 3.2,
            "kind": "kitchen_bpm",
            "kicker": "PISO 1 DER. · SOLO CONSUMO INTERNO (SIN PUERTA A CALLE · SIN COCINA CALIENTE)",
            "name": "La Guarida Café Interno (Saludable + Copias + Espera)",
            "short": "La Guarida Café + Copias",
            "area": "16,8 m²",
            "dims": "5,25 × 3,20 m",
            "yes": "Punto interno de la familia La Guarida: barra compacta con cafetera + vitrina fría de productos ya listos (bebidas sin alcohol, frutas y snacks saludables económicos), 3–4 mesitas, fotocopiadora para jóvenes y apoyo a acompañantes. Abre al corredor y a la Sala de Espera.",
            "no": "Sin venta a la calle, sin alcohol, sin imagen de bar ni marcas de licor, sin estufa ni cocina caliente.",
            "ops": "Atendido por 1 persona (o practicante SENA); las ventas a precios populares ayudan a cubrir servicios y aseo de la sede."
          },
          {
            "id": "f1-esc",
            "x": 0,
            "y": 14,
            "w": 2.5,
            "h": 4,
            "kind": "stair_only",
            "tone": "core",
            "kicker": "PISO 1 FRENTE IZQ. · NÚCLEO VERTICAL P1→P2",
            "name": "Escalera Segura a Piso 2 (Hub Juventud & Empleo)",
            "short": "Escalera P1→P2",
            "area": "10,0 m²",
            "dims": "2,50 × 4,00 m",
            "yes": "Caja de escalera alineada verticalmente con Piso 2, pasamanos doble altura y acceso directo desde Recepción hacia el Hub de Juventud, SENA y Primer Empleo arriba.",
            "no": "Junto a ella, la plataforma elevadora lleva a P2 a quien no pueda usar escaleras.",
            "ops": "Separa el flujo médico de P1 del flujo educativo/laboral de P2."
          },
          {
            "id": "f1-lift",
            "x": 2.5,
            "y": 14,
            "w": 1.7,
            "h": 1.6,
            "kind": "lift_platform",
            "tone": "core",
            "kicker": "PISO 1 FRENTE · ACCESO PMR A P2 (LEY 1618/2013)",
            "name": "Plataforma Elevadora Vertical Cerrada P1 ↔ P2",
            "short": "Plataforma PMR",
            "area": "2,7 m²",
            "dims": "1,70 × 1,60 m",
            "yes": "Plataforma cerrada para silla de ruedas + acompañante (cabina ≈ 1,10 × 1,40 m), puertas en caras opuestas: en P1 sale a la Recepción y en P2 al corredor. Mando autónomo, uso seguro y no interfiere con la escalera.",
            "no": "Una rampa no cabe: subir 3 m al 8% exige ~42 m de recorrido con descansos (NTC 4143).",
            "ops": "Costo aprox. $60–110M. Así el Hub de Juventud del P2 queda accesible para jóvenes con discapacidad."
          },
          {
            "id": "f1-hall",
            "x": 4.2,
            "y": 14,
            "w": 2.55,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "kicker": "PISO 1 FRENTE · PASO AL CORREDOR",
            "name": "Paso Recepción → Corredor Central",
            "short": "Paso al Corredor",
            "area": "4,1 m²",
            "dims": "2,55 × 1,60 m",
            "yes": "Une la Recepción con el Corredor Central de 1,50 m.",
            "no": "Sin mobiliario.",
            "ops": "Punto de control CCTV de entrada."
          },
          {
            "id": "f1-rec",
            "x": 2.5,
            "y": 15.6,
            "w": 4.25,
            "h": 2.4,
            "kind": "fund_rec",
            "kicker": "PISO 1 FRENTE · RECEPCIÓN & CITA GRATIS",
            "name": "Recepción & Agendamiento (Acceso a Nivel de Andén)",
            "short": "Recepción",
            "area": "10,2 m²",
            "dims": "4,25 × 2,40 m",
            "yes": "Acceso a nivel de andén (máx. 2 cm), counter de ingreso a doble altura, registro de 1ra cita gratuita, clasificación Sisbén / tarifa solidaria / EPS y control CCTV de entradas.",
            "no": "Sin rampa interior: si el levantamiento topográfico muestra desnivel, se resuelve en el umbral exterior.",
            "ops": "Reparte a la escalera, la plataforma, la sala de espera y el corredor."
          },
          {
            "id": "f1-espera",
            "x": 6.75,
            "y": 14,
            "w": 5.25,
            "h": 4,
            "kind": "fund_wait",
            "kicker": "PISO 1 FRENTE DER. · SALA DE ESPERA (RES. 3100/2019)",
            "name": "Sala de Espera + Banco de Ayudas Técnicas",
            "short": "Sala de Espera",
            "area": "21,0 m²",
            "dims": "5,25 × 4,00 m",
            "yes": "Ventanal a la calle, 10 sillas (2 con brazos para adultos mayores), espacio para 2 sillas de ruedas y coches, rincón infantil lavable y estantería del Banco de Ayudas Técnicas (sillas, caminadores, muletas en préstamo). Conecta con La Guarida Café Interno.",
            "no": "Reemplaza la bahía de ambulancia anterior (4,0 m no alcanzaban para una ambulancia de 6–6,5 m y no es obligatoria en IPS ambulatoria).",
            "ops": "El descenso de sillas de ruedas se realiza en el andén a nivel frente al acceso."
          }
        ]
      },
      "2": {
        "hM": 15,
        "topLabel": "VACÍO SOBRE PATIO TERAPÉUTICO POSTERIOR (iluminación y ventilación natural cruzada)",
        "botLabel": "FACHADA PISO 2 FUNDACIÓN ALAS Y RAÍCES · HUB JUVENTUD, PRIMER EMPLEO Y UNIVERSIDAD",
        "title": "Piso 2 Fundación · Hub Juventud, Primer Empleo, SENA y Acceso a Universidad (11 Espacios · Accesible)",
        "sub": "V14-RC: Llegan la escalera y la plataforma elevadora · Baño PMR + batería de 2 cabinas · Aula SENA/Pre-ICFES (52 m²), Lab Digital 12 PCs, Oficina Primer Empleo y Dirección",
        "botSub": "ESCALERA + PLATAFORMA · CORREDOR 1,50 M · AULA SENA · LAB 12 PCS · BAÑO PMR + 2 CABINAS",
        "walls": [
          [
            0,
            9.5,
            12,
            9.5
          ],
          [
            0,
            11,
            2.5,
            11
          ],
          [
            6,
            11,
            12,
            11
          ],
          [
            2.5,
            12.6,
            6,
            12.6
          ],
          [
            4.2,
            11,
            4.2,
            12.6
          ],
          [
            8.5,
            11,
            8.5,
            15
          ],
          [
            10.25,
            11,
            10.25,
            15
          ]
        ],
        "doors": [
          [
            1.25,
            11,
            "h"
          ],
          [
            3.35,
            11,
            "h"
          ],
          [
            5.1,
            12.6,
            "h"
          ],
          [
            7.25,
            11,
            "h"
          ],
          [
            9.4,
            11,
            "h"
          ],
          [
            11.1,
            11,
            "h"
          ],
          [
            2.75,
            9.5,
            "h"
          ],
          [
            7.5,
            9.5,
            "h"
          ],
          [
            10.75,
            9.5,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "f2-corr",
            "x": 0,
            "y": 9.5,
            "w": 12,
            "h": 1.5,
            "kind": "corridor",
            "tone": "core",
            "kicker": "PISO 2 · CIRCULACIÓN CENTRAL (1,50 m)",
            "name": "Corredor Distribuidor Hub Juventud (1,50 m)",
            "short": "Corredor P2 (1,50 m)",
            "area": "18,0 m²",
            "dims": "12,00 × 1,50 m",
            "yes": "Recibe la escalera y la plataforma elevadora y da acceso independiente a aula, laboratorio, bodega, oficinas y baños.",
            "no": "Nadie cruza bodegas ni oficinas para entrar a clases.",
            "ops": "Evacuación rápida NSR-10."
          },
          {
            "id": "f2-tall",
            "x": 0,
            "y": 0,
            "w": 5.5,
            "h": 9.5,
            "kind": "fund_taller",
            "kicker": "PISO 2 · FORMACIÓN SENA & PRE-ICFES GRATUITO",
            "name": "Aula Polivalente SENA, Pre-ICFES & Escuela Laboral",
            "short": "Aula SENA / Pre-ICFES",
            "area": "52,3 m²",
            "dims": "5,50 × 9,50 m",
            "yes": "36–40 cupos con mesas modulares, TV 75\" + Video Beam, tablero y ventilación cruzada. Convenio SENA (el SENA pone instructores GRATIS en cursos técnicos y complementarios), simulacros Saber 11 y talleres de entrevistas/habilidades blandas para jóvenes.",
            "no": "Sin columnas intermedias.",
            "ops": "Multiplica el impacto con costo operativo casi cero gracias a instructores SENA y voluntarios."
          },
          {
            "id": "f2-lab",
            "x": 5.5,
            "y": 0,
            "w": 4,
            "h": 9.5,
            "kind": "fund_ludo",
            "kicker": "PISO 2 · TECNOLOGÍA, HOJAS DE VIDA & BECAS",
            "name": "Laboratorio Digital — Primer Empleo & Universidad (12 PCs)",
            "short": "Lab Digital 12 PCs",
            "area": "38,0 m²",
            "dims": "4,00 × 9,50 m",
            "yes": "12 computadores (instalables en 2 fases de 6 para cuidar el tope presupuestal) con fibra óptica dedicada para que jóvenes de Bosa elaboren su hoja de vida, presenten entrevistas virtuales, tomen cursos de programación/inglés/Excel y se postulen a becas distritales ('Jóvenes a la E' — Atenea) e ICETEX.",
            "no": "Uso gratuito agendado con mentoría; control de equipos.",
            "ops": "Rompe la brecha digital y conecta talento joven con vacantes reales."
          },
          {
            "id": "f2-bod",
            "x": 9.5,
            "y": 0,
            "w": 2.5,
            "h": 9.5,
            "kind": "donation_store",
            "tone": "core",
            "kicker": "PISO 2 · LOGÍSTICA SOCIAL",
            "name": "Bodega Donaciones, Insumos Clínicos & Kits Escolares",
            "short": "Bodega Donaciones",
            "area": "23,8 m²",
            "dims": "2,50 × 9,50 m",
            "yes": "Puerta doble con llave al Corredor 1,50 m, estantería metálica pesada para donaciones en especie, kits universitarios, insumos de fisioterapia y archivo.",
            "no": "Inventario auditado para transparencia RTE.",
            "ops": "Soporta campañas de donación empresarial."
          },
          {
            "id": "f2-esc",
            "x": 0,
            "y": 11,
            "w": 2.5,
            "h": 4,
            "kind": "stair_only",
            "tone": "core",
            "kicker": "PISO 2 · ESCALERA ALINEADA CON P1",
            "name": "Llegada Escalera P1→P2",
            "short": "Escalera P1→P2",
            "area": "10,0 m²",
            "dims": "2,50 × 4,00 m",
            "yes": "Alineada verticalmente sobre P1, desembocando de frente al Corredor 1,50 m del Hub de Juventud.",
            "no": "Pasamanos reglamentario NSR-10.",
            "ops": "Estructura vertical alineada entre P1 y P2."
          },
          {
            "id": "f2-lift",
            "x": 2.5,
            "y": 11,
            "w": 1.7,
            "h": 1.6,
            "kind": "lift_platform",
            "tone": "core",
            "kicker": "PISO 2 · LLEGADA PLATAFORMA PMR",
            "name": "Llegada Plataforma Elevadora (sale al corredor)",
            "short": "Plataforma PMR",
            "area": "2,7 m²",
            "dims": "1,70 × 1,60 m",
            "yes": "Cara de salida hacia el corredor de 1,50 m, con espacio de giro frente a la puerta.",
            "no": "No reemplaza la escalera como salida de evacuación.",
            "ops": "Alineada con P1."
          },
          {
            "id": "f2-hall",
            "x": 4.2,
            "y": 11,
            "w": 1.8,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "kicker": "PISO 2 · ANTESALA DIRECCIÓN",
            "name": "Antesala de Dirección",
            "short": "Antesala",
            "area": "2,9 m²",
            "dims": "1,80 × 1,60 m",
            "yes": "Pequeña antesala abierta al corredor con puerta a la Oficina de Dirección.",
            "no": "Sin mobiliario fijo.",
            "ops": "Espera de visitantes y aliados."
          },
          {
            "id": "f2-coord",
            "x": 2.5,
            "y": 12.6,
            "w": 3.5,
            "h": 2.4,
            "kind": "office_unit",
            "kicker": "PISO 2 · DIRECCIÓN & GESTIÓN DE RECURSOS",
            "name": "Oficina Dirección Sede & Convenios (EPS / Gobierno / RTE)",
            "short": "Of. Dirección & Alianzas",
            "area": "8,4 m²",
            "dims": "3,50 × 2,40 m",
            "yes": "Oficina con ventana a la calle para la coordinación de sede: proyectos ante la Alcaldía Local de Bosa, Secretaría de Salud y Atenea, contratos EPS y certificados de donación (Art. 257 E.T.).",
            "no": "Dirección estratégica del Holding sigue en el Edificio Corporativo.",
            "ops": "Motor de sostenibilidad financiera de la Fundación."
          },
          {
            "id": "f2-psico",
            "x": 6,
            "y": 11,
            "w": 2.5,
            "h": 4,
            "kind": "mini_cowork",
            "kicker": "PISO 2 · EMPLEABILIDAD & ACCESO UNIVERSIDAD",
            "name": "Oficina Primer Empleo, Orientación Universitaria & Trabajo Social",
            "short": "Of. Primer Empleo",
            "area": "10,0 m²",
            "dims": "2,50 × 4,00 m",
            "yes": "2 módulos de atención 1-a-1 con ventana a la calle para orientadores vocacionales y gestores de empleo: puente entre jóvenes de Bosa y vacantes en las empresas del Edificio Corporativo (incentivo Crea Empleo, Ley 2466/2025).",
            "no": "Sin cobrar jamás un peso al joven por conseguir empleo o beca.",
            "ops": "Genera empleabilidad real y abre patrocinios corporativos."
          },
          {
            "id": "f2-bpmr",
            "x": 8.5,
            "y": 11,
            "w": 1.75,
            "h": 4,
            "kind": "wc_pmr_corp",
            "tone": "core",
            "kicker": "PISO 2 · BAÑO ACCESIBLE (DECRETO 1077/2015)",
            "name": "Baño PMR Mixto Piso 2",
            "short": "Baño PMR P2",
            "area": "7,0 m²",
            "dims": "1,75 × 4,00 m",
            "yes": "1,75 m a eje (≈1,60 m libres, giro 1,50 m), puerta 0,95 m al corredor, barras abatibles y lavamanos con sensor.",
            "no": "Sin barreras.",
            "ops": "Ahora que llega la plataforma, el P2 necesita su propio baño accesible."
          },
          {
            "id": "f2-banos",
            "x": 10.25,
            "y": 11,
            "w": 1.75,
            "h": 4,
            "kind": "wc_dual_adult",
            "tone": "core",
            "kicker": "PISO 2 · SANITARIOS HUB JUVENTUD",
            "name": "Batería 2 Cabinas + Lavamanos (Piso 2)",
            "short": "Baños 2 Cabinas",
            "area": "7,0 m²",
            "dims": "1,75 × 4,00 m",
            "yes": "Pasillo de 0,90 m con lavamanos a la entrada y 2 cabinas de 0,85 × 1,40 m con puerta piso-techo al fondo.",
            "no": "Separados de los baños clínicos del P1.",
            "ops": "Con el PMR suma 3 sanitarios para ~60 personas (aula 40 + lab 12 + equipo). Bajantes por la sala de espera de P1."
          }
        ]
      }
    }
  },
  "bar": {
    "wM": 10,
    "hM": 14,
    "levels": {
      "1": {
        "topLabel": "MURO POSTERIOR DE SERVICIOS (KEG ROOM TRAS BARRA · 3 BAÑOS INDEPENDIENTES AL SALÓN)",
        "botLabel": "FACHADA CALLE · ACCESO PLANO SIN ESCALONES (10,00 m)",
        "title": "Prototipo Local Bar La Guarida — Planta Optimizada (11 Espacios · 140 m² · Aforo ≤ 85)",
        "sub": "V14-RC: Esclusa acústica reducida de 28,0 m² a 8,4 m² (+19,6 m² ganados para mesas frontales) · Cabina DJ modular fija/ocultable (6,0 m²) en muro acústico derecho · 3 baños amplios (H 2,10 m · M 2,90 m · PMR 1,80 m) y Keg Room tras la barra",
        "botSub": "MESAS VENTANAL IZQ. (9,8 m²)  |  ESCLUSA ACÚSTICA 8,4 m² (RES. 0627/2006)  |  MESAS VENTANAL DER. (9,8 m²)",
        "walls": [
          [
            0,
            2.5,
            10,
            2.5
          ],
          [
            3.2,
            0,
            3.2,
            2.5
          ],
          [
            5.3,
            0,
            5.3,
            2.5
          ],
          [
            8.2,
            0,
            8.2,
            2.5
          ],
          [
            3.5,
            11.2,
            6.5,
            11.2
          ],
          [
            3.5,
            11.2,
            3.5,
            14
          ],
          [
            6.5,
            11.2,
            6.5,
            14
          ]
        ],
        "doors": [
          [
            5,
            14,
            "h"
          ],
          [
            5,
            11.2,
            "h"
          ],
          [
            1.6,
            2.5,
            "h"
          ],
          [
            4.25,
            2.5,
            "h"
          ],
          [
            6.75,
            2.5,
            "h"
          ],
          [
            9.1,
            2.5,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "b-barra",
            "x": 0,
            "y": 2.5,
            "w": 3.2,
            "h": 8.7,
            "kind": "bar_counter",
            "kicker": "BARRA BAVARIA + CONTROL POS",
            "name": "Barra Principal 6,5 m (Torres Barril + Coctelería)",
            "short": "BARRA BAVARIA",
            "area": "27,8 m²",
            "dims": "3,20 × 8,70 m",
            "yes": "Mesón en granito negro/concreto sellado, torres de barril Bavaria y enfriadores bajo barra en comodato, conexión directa atrás al Keg Room (<2 m de manguera fría), 8 sillas cómodas con espaldar, tira LED 2200K, 2 cámaras cenitales sobre caja/servido y báscula de inventario.",
            "no": "Sin madera blanda, sin ángulos muertos y sin circulación de clientes detrás de barra.",
            "ops": "Control de inventario por pesaje diario, jiggers obligatorios y POS con PIN para anulaciones."
          },
          {
            "id": "b-bod",
            "x": 0,
            "y": 0,
            "w": 3.2,
            "h": 2.5,
            "kind": "keg_room",
            "tone": "core",
            "kicker": "REQUISITO BAVARIA (DETRÁS DE LA BARRA)",
            "name": "Cuarto Frío Barriles (Keg Room + CO₂) + Bodega Licor",
            "short": "Keg Room Bavaria",
            "area": "8,0 m²",
            "dims": "3,20 × 2,50 m",
            "yes": "Ubicado directamente detrás de la Barra (puerta interna con llave maestra para bartender), barriles Bavaria + cilindros CO₂ con recorrido corto a las torres + estación compacta de pasabocas.",
            "no": "Sin acceso de clientes ni cocina pesada de restaurante.",
            "ops": "Cumple el requerimiento técnico del comodato Bavaria y reduce merma por espuma."
          },
          {
            "id": "b-fut",
            "x": 3.2,
            "y": 2.5,
            "w": 6.8,
            "h": 5.7,
            "kind": "bar_main",
            "kicker": "SOLO BAR · SILLAS CÓMODAS + DEPORTES 360°",
            "name": "Salón Principal — Mesas Cómodas, Spots 2200K y 5 TVs",
            "short": "Salón Bar + 5 TVs",
            "area": "38,8 m²",
            "dims": "6,80 × 5,70 m",
            "yes": "Sillas metálicas soldadas con espaldar y cojín en vinilo (60% mesas 75 cm + 40% pub 105 cm), spots 2200K, 1 TV 85\" + 4 TVs 60\" a 2,40 m, 8 cabinas + 2 subwoofers DSP y porcelanato antideslizante R11.",
            "no": "Sin butacos sin espaldar ni columnas bloqueando pantallas.",
            "ops": "Acceso directo al fondo a los 3 baños sin cruzar detrás de la barra."
          },
          {
            "id": "b-bancas",
            "x": 3.2,
            "y": 8.2,
            "w": 4.8,
            "h": 3,
            "kind": "bar_booths",
            "kicker": "GRUPOS & BOTELLAS",
            "name": "Zona Lounge — Bancas Ergonómicas Verde Botella (D30)",
            "short": "Bancas Verde Botella",
            "area": "14,4 m²",
            "dims": "4,80 × 3,00 m",
            "yes": "Bancas de espuma alta densidad D30 con espaldar ergonómico en vinilo náutico verde botella (#233B2E) de fácil limpieza, LED cálido en zócalo y mesas pesadas redondeadas para grupos de 6–10 personas.",
            "no": "Sin telas absorbentes ni mesas livianas inestables.",
            "ops": "Zona de mayor consumo grupal por botella y cubetazos."
          },
          {
            "id": "b-dj",
            "x": 8,
            "y": 8.2,
            "w": 2,
            "h": 3,
            "kind": "dj_booth",
            "kicker": "MÚSICA FIN DE SEMANA · CONSOLA OCULTABLE",
            "name": "Cabina DJ Modular Ocultable (Muro Acústico Derecho)",
            "short": "Cabina DJ Ocultable",
            "area": "6,0 m²",
            "dims": "2,00 × 3,00 m",
            "yes": "Ubicada al interior contra muro lateral aislado (alejada de la puerta a la calle), tomas XLR/energía empotradas en piso, tapa abatible en madera/acero y control DMX integrado.",
            "no": "Sin cables expuestos; no bloquea puertas de baños ni la salida de evacuación.",
            "ops": "De domingo a miércoles permanece cerrada como consola sobria; de jueves a sábado opera como cabina DJ completa."
          },
          {
            "id": "b-lounge-izq",
            "x": 0,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "kicker": "ÁREA GANADA AL REDUCIR ESCLUSA (+9,8 m²)",
            "name": "Zona Mesas Frente Izquierdo (Ventanal Acústico)",
            "short": "Mesas Ventanal Izq.",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "3 mesas bajas con sillas cómodas detrás de ventanal fijo en vidrio laminado acústico, integradas a la barra principal (ganadas al compactar la esclusa de 28 a 8,4 m²).",
            "no": "El ventanal permanece cerrado desde las 9 p.m. para cumplir la Res. 0627 de 2006.",
            "ops": "Aporta 10–12 puestos adicionales con excelente visibilidad desde la calle."
          },
          {
            "id": "b-acc",
            "x": 3.5,
            "y": 11.2,
            "w": 3,
            "h": 2.8,
            "kind": "bar_entry",
            "kicker": "RUIDO: RES. 0627/2006 + LEY 2450/2025",
            "name": "Esclusa Acústica Compacta de Doble Puerta + Control Aforo",
            "short": "Esclusa Acústica",
            "area": "8,4 m²",
            "dims": "3,00 × 2,80 m",
            "yes": "Vestíbulo acústico compacto de 8,4 m² (reducido desde 28 m²) con doble puerta batiente hacia afuera con brazo hidráulico y sello perimetral, acceso plano sin escalones y punto de control de aforo del host.",
            "no": "No dejar ambas puertas abiertas en simultáneo con música después de las 9 p.m.",
            "ops": "Mitiga fuga de sonido (límite nocturno 60/55 dB, Res. 0627/2006) y controla aforo ≤ 85 personas para 1 sola salida (NSR-10 Tabla K.3.4-1)."
          },
          {
            "id": "b-lounge-der",
            "x": 6.5,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "kicker": "ÁREA GANADA AL REDUCIR ESCLUSA (+9,8 m²)",
            "name": "Zona Mesas Frente Derecho (Ventanal Acústico)",
            "short": "Mesas Ventanal Der.",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "Banca baja y 3 mesas para parejas/grupos pequeños detrás de vidrio laminado acústico, conectadas al salón lounge.",
            "no": "Sin parlantes apuntando hacia el vidrio frontal.",
            "ops": "Junto con el costado izquierdo recupera 19,6 m² productivos para clientes."
          },
          {
            "id": "b-bh",
            "x": 3.2,
            "y": 0,
            "w": 2.1,
            "h": 2.5,
            "kind": "wc_bar_men",
            "tone": "core",
            "kicker": "ALTA DURABILIDAD · HOMBRES",
            "name": "Baño Hombres Antivandálico",
            "short": "Baño Hombres Bar",
            "area": "5,3 m²",
            "dims": "2,10 × 2,50 m",
            "yes": "2,10 m de ancho: 2 orinales antivandálicos con divisor de acero, 1 cabina con fluxómetro, lavamanos en concreto con pulsador temporizado y sifón central.",
            "no": "Sin llaves giratorias ni espejos frágiles.",
            "ops": "Lavado rápido a manguera al cierre."
          },
          {
            "id": "b-bm",
            "x": 5.3,
            "y": 0,
            "w": 2.9,
            "h": 2.5,
            "kind": "wc_bar_women",
            "tone": "core",
            "kicker": "ALTA DURABILIDAD · MUJERES",
            "name": "Baño Mujeres Antivandálico (2 Cabinas · Luz Cálida)",
            "short": "Baño Mujeres Bar",
            "area": "7,3 m²",
            "dims": "2,90 × 2,50 m",
            "yes": "2,90 m de ancho: 2 cabinas reforzadas de 0,90 × 1,40 m con gancho para bolsos + circulación cómoda, lavamanos doble con pulsador y espejo retroiluminado anclado.",
            "no": "Sin dispensadores plásticos frágiles.",
            "ops": "Baño cómodo y bien iluminado que mejora la permanencia de grupos."
          },
          {
            "id": "b-bpmr",
            "x": 8.2,
            "y": 0,
            "w": 1.8,
            "h": 2.5,
            "kind": "wc_vandal",
            "tone": "core",
            "kicker": "ACCESIBILIDAD NTC 6047 + ASEO",
            "name": "Baño PMR Universal (1,80 m) + Aseo Bar",
            "short": "Baño PMR Bar",
            "area": "4,5 m²",
            "dims": "1,80 × 2,50 m",
            "yes": "1,80 m a eje (≈1,65 m libres para giro de 1,50 m NTC 6047), puerta 0,95 m directa al salón, barras abatibles inox, sanitario y lavamanos temporizado, nicho con llave para manguera de lavado.",
            "no": "Sin escalones ni dimensiones reducidas.",
            "ops": "Accesibilidad universal y punto de lavado nocturno."
          }
        ]
      }
    }
  },
  "res": {
    "wM": 12,
    "hM": 11,
    "topLabel": "PATIO POSTERIOR VERDE (3,5 m aislamiento · silencio para alcobas y ventilación natural)",
    "botLabel": "FACHADA MIXTA BOGOTÁ · 12,00 m FRENTE + 1,5 m ANTEJARDÍN",
    "levels": {
      "1": {
        "title": "Nivel 1 · 2 Negocios a la Calle (La Guarida Café + Local 2) + Lobby Digital y Bicis (11 Espacios)",
        "sub": "Sin sótano ni parqueadero masivo (POT Decreto 555 no exige cupos): 2 locales independientes de alto valor en P1 financian el OpEx del edificio · Lobby Digital 2,20 m con conserje diurno + monitoreo 24/7 nocturno · Opción de sacrificar 3 m del Local 2 si deseas 1 garaje privado",
        "botSub": "4,90 m LOCAL 1 LA GUARIDA CAFÉ  |  2,20 m LOBBY DIGITAL  |  4,90 m LOCAL 2 ARRENDABLE (O 1 GARAJE + LOCAL 3 m)",
        "walls": [
          [0, 4.6, 12, 4.6],
          [1.75, 0, 1.75, 4.6],
          [3, 0, 3, 6],
          [7.3, 0, 7.3, 4.6],
          [10.25, 0, 10.25, 4.6],
          [9.4, 4.6, 9.4, 6],
          [0, 6, 12, 6],
          [4.9, 6, 4.9, 11],
          [7.1, 6, 7.1, 11]
        ],
        "doors": [
          [2.45, 11, "h"],
          [6, 11, "h"],
          [9.55, 11, "h"],
          [1.5, 6, "h"],
          [0.875, 4.6, "h"],
          [2.375, 4.6, "h"],
          [2.375, 0, "h"],
          [6, 6, "h"],
          [4.25, 4.6, "h"],
          [6.4, 4.6, "h"],
          [8.35, 4.6, "h"],
          [10.7, 6, "h"],
          [11.125, 4.6, "h"]
        ],
        "zones": [
          {
            "id": "r1-cafe",
            "x": 0, "y": 6, "w": 4.9, "h": 5,
            "kind": "cafeto",
            "kicker": "NIVEL 1 · LOCAL COMERCIAL 1 (~37 M² CON TRASTIENDA/WC)",
            "name": "Local 1 · La Guarida Café (Abierto a la Calle)",
            "short": "LOCAL 1 · CAFÉ",
            "area": "24,5 m²",
            "dims": "4,90 × 5,00 m",
            "yes": "Puerta propia a calle, barra concreto/madera, espresso 2 grupos, vitrina fría/neutra, horno convector eléctrico, 16–20 puestos y acceso privado por trastienda a su Baño PMR y basuras. Cero cruce con el Lobby de apartamentos.",
            "no": "Sin cocina pesada de gas, sin frituras ni bar nocturno debajo de las viviendas (evita olores y malas reseñas en Airbnb).",
            "ops": "Operación propia (~$5,0M/mes neto) o arriendo a tercero (~$4,8M/mes). Verificar uso de suelo comercial en SINUPOT."
          },
          {
            "id": "r1-serv1",
            "x": 0, "y": 4.6, "w": 3, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIO LOCAL 1",
            "name": "Trastienda Café (Paso a Baño PMR y Basuras)",
            "short": "Trastienda Café",
            "area": "4,2 m²",
            "dims": "3,00 × 1,40 m",
            "yes": "Paso higiénico privado del Café hacia su Baño PMR (1,75 m) y hacia el cuarto de basuras ventilado.",
            "no": "Sin acceso al vestíbulo residencial del edificio.",
            "ops": "Separa clientes del café de los residentes y huéspedes de P2–P5."
          },
          {
            "id": "r1-bano1",
            "x": 0, "y": 0, "w": 1.75, "h": 4.6,
            "kind": "wc_pmr",
            "tone": "core",
            "kicker": "NIVEL 1 · BAÑO ACCESIBLE LOCAL 1",
            "name": "Baño PMR Exclusivo Local 1 (NTC 6047)",
            "short": "Baño PMR Café",
            "area": "8,1 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "Giro libre Ø 1,50 m, barras abatibles inox, lavamanos suspendido y nicho de aseo propio del Café.",
            "no": "Sin paso hacia las viviendas.",
            "ops": "Cumple accesibilidad de local comercial al público."
          },
          {
            "id": "r1-bas",
            "x": 1.75, "y": 0, "w": 1.25, "h": 4.6,
            "kind": "trash",
            "tone": "core",
            "kicker": "NIVEL 1 · SHUT / BASURAS + MEDIDORES",
            "name": "Cuarto de Basuras Ventilado + 11 Medidores",
            "short": "Basuras + Med.",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Separación orgánicos/reciclables con desagüe, ventilación al patio trasero y tablero de 11 medidores independientes (2 locales + 8 aptos + Penthouse + zonas comunes).",
            "no": "Sin acumulación en corredor ni frente de fachada.",
            "ops": "Permite facturación exacta de servicios por apartamento y local."
          },
          {
            "id": "r1-lobby",
            "x": 4.9, "y": 6, "w": 2.2, "h": 5,
            "kind": "lobby",
            "kicker": "NIVEL 1 · ACCESO RESIDENCIAL & AIRBNB",
            "name": "Lobby Digital + Conserjería Diurna + Lockers Paquetes",
            "short": "Lobby Digital",
            "area": "11,0 m²",
            "dims": "2,20 × 5,00 m",
            "yes": "Puerta de vidrio blindado con cerradura facial/PIN (auto check-in Airbnb 24h), escritorio compacto para 1 Conserje/Anfitrión diurno (42h/sem L–S, ~$2,8M/mes), casilleros inteligentes de domicilios y citófono IP ligado a monitoreo remoto 24/7.",
            "no": "Sin puesto 24h de empresa de vigilancia ($20M/mes rompería la rentabilidad del edificio).",
            "ops": "Conserje diurno apoya paquetes, aseo liviano y visibilidad frente a los locales; de noche opera completamente digital con alarma y reacción."
          },
          {
            "id": "r1-vest",
            "x": 3, "y": 4.6, "w": 6.4, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · EVACUACIÓN & ACCESO INTERNO",
            "name": "Vestíbulo Evacuación + Paso a Bicicletas/Bodega",
            "short": "Vestíbulo P1",
            "area": "9,0 m²",
            "dims": "6,40 × 1,40 m",
            "yes": "Recibe descarga directa de escalera cerrada NSR-10 y ascensor MRL 5 paradas hacia el Lobby/calle, más puerta controlada hacia el bicicletero y bodega de ropa blanca Airbnb.",
            "no": "Sin obstáculos ni puertas bloqueadas hacia la calle.",
            "ops": "Evacuación limpia independiente de los 2 locales comerciales."
          },
          {
            "id": "r1-core",
            "x": 3, "y": 0, "w": 4.3, "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NÚCLEO VERTICAL P1 → P5",
            "name": "Escalera U Cerrada (2,50 m) + Ascensor MRL 5 Paradas",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "1 solo ascensor MRL (6–8 pers.) suficiente para 5 pisos y 9 unidades, con lectura de PIN/tag que bloquea el acceso al Piso 5 (solo propietario). Escalera U con dos tramos de 1,20 m.",
            "no": "Sin segundo ascensor innecesario ni escaleras sin descanso.",
            "ops": "Mantenimiento mensual compartido en el OpEx común."
          },
          {
            "id": "r1-bici",
            "x": 7.3, "y": 0, "w": 2.95, "h": 4.6,
            "kind": "bikes_motos",
            "tone": "core",
            "kicker": "NIVEL 1 · MOVILIDAD + LOGÍSTICA AIRBNB",
            "name": "Cuarto 14 Bicicletas + Bodega Lencería y Aseo",
            "short": "14 Bicis + Bod.",
            "area": "13,6 m²",
            "dims": "2,95 × 4,60 m",
            "yes": "Ganchos verticales para 14 bicicletas/scooters eléctricos (con tomas 110V) + estantería cerrada con llave para insumos de limpieza, toallas y maletero temporal de huéspedes Airbnb.",
            "no": "Sin almacenamiento de químicos inflamables.",
            "ops": "Clave para ofrecer guarda-equipaje a huéspedes antes del check-in."
          },
          {
            "id": "r1-loc2",
            "x": 7.1, "y": 6, "w": 4.9, "h": 5,
            "kind": "local_comercial",
            "kicker": "NIVEL 1 · LOCAL COMERCIAL 2 (~36 M² CON TRASTIENDA/WC)",
            "name": "Local 2 Arrendable (Droguería / Óptica / Minimarket)",
            "short": "LOCAL 2 · RENTA",
            "area": "24,5 m²",
            "dims": "4,90 × 5,00 m",
            "yes": "Vitrina completa de 4,90 m a la calle, punto hidráulico, acometida trifásica independiente, acceso por trastienda a su Baño PMR privado. Alternativa opcional: destinar 2,90 m a 1 garaje privado tuyo y arrendar un local más compacto (~15 m²).",
            "no": "Sin venta de licor nocturna ni restaurantes de fritura debajo de las viviendas.",
            "ops": "Arriendo estimado $5,0M–$6,0M/mes en corredor comercial-mixto (o ~$3,8M si reduces frente por 1 garaje propio)."
          },
          {
            "id": "r1-serv2",
            "x": 9.4, "y": 4.6, "w": 2.6, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIO LOCAL 2",
            "name": "Trastienda Local 2 (Depósito + Paso a Baño PMR)",
            "short": "Trastienda L2",
            "area": "3,6 m²",
            "dims": "2,60 × 1,40 m",
            "yes": "Pequeña bodega de inventario y acceso privado al Baño PMR del Local 2.",
            "no": "Sin conexión con el área residencial.",
            "ops": "Independencia total para el arrendatario del Local 2."
          },
          {
            "id": "r1-bano2",
            "x": 10.25, "y": 0, "w": 1.75, "h": 4.6,
            "kind": "wc_pmr",
            "tone": "core",
            "kicker": "NIVEL 1 · BAÑO ACCESIBLE LOCAL 2",
            "name": "Baño PMR Privado Local 2 (NTC 6047)",
            "short": "Baño PMR Loc.2",
            "area": "8,1 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "Baño accesible independiente para empleados y clientes del Local 2 + cuarto de aseo.",
            "no": "Sin compartir sanitario entre los 2 locales.",
            "ops": "Maximiza el valor de arriendo comercial del Local 2."
          }
        ]
      },
      "2": {
        "title": "Niveles 2 y 3 (Planta Tipo) · 3 Apartaestudios Airbnb / Estancia Media por Piso = 6 Unidades (5 Espacios)",
        "sub": "Eficiencia arquitectónica del 80,5% (106,2 m² rentables por piso, solo 6,0 m² de hall): 1 Loft doble fachada (33 m²) + 1 Suite 1 alcoba a la calle (45 m²) + 1 Estudio silencioso al patio verde (28,2 m²) · Todas las unidades con luz natural directa y cerraduras PIN",
        "botSub": "PLANTA TIPO PISOS 2 Y 3 (6 UNIDADES TOTAL) · CERO PASILLOS PERDIDOS · RNT + PÓLIZA + USO MIXTO SINUPOT",
        "walls": [
          [3, 0, 3, 11],
          [3, 4.6, 7.3, 4.6],
          [7.3, 0, 7.3, 6],
          [3, 6, 12, 6]
        ],
        "doors": [
          [4.25, 4.6, "h"],
          [6.4, 4.6, "h"],
          [3, 5.3, "v"],
          [5.15, 6, "h"],
          [7.3, 5.3, "v"]
        ],
        "zones": [
          {
            "id": "r2-e1",
            "x": 0, "y": 0, "w": 3, "h": 11,
            "kind": "apt_studio",
            "kicker": "PISOS 2 Y 3 · AIRBNB / ESTANCIA MEDIA (201 y 301)",
            "name": "Loft Apartaestudio 201 / 301 (Doble Fachada Calle + Patio)",
            "short": "Loft 201 / 301",
            "area": "33,0 m²",
            "dims": "3,00 × 11,00 m",
            "yes": "Doble ventilación natural: cama Queen hacia el patio verde silencioso, baño completo + cocina lineal eléctrica (inducción 2 puestos + microondas + nevera) en la franja central y sala/escritorio con ventanal a la calle. Cerradura PIN TTLock.",
            "no": "Sin red de gas en los estudios Airbnb (inducción + calentador eléctrico reducen riesgo y mantenimiento).",
            "ops": "Tarifa proyectada: ~$2,8M netos/mes en Airbnb (~65% ocup.) o $1,9M/mes tradicional."
          },
          {
            "id": "r2-core",
            "x": 3, "y": 0, "w": 4.3, "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NÚCLEO VERTICAL P2–P3",
            "name": "Escalera U Cerrada + Ascensor MRL",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Acceso controlado con cámara HD en hall de ascensor y puerta cortafuego hacia la escalera.",
            "no": "Sin bloqueo de salida hacia P1.",
            "ops": "Flujo silencioso hacia las 3 unidades de cada piso."
          },
          {
            "id": "r2-hall",
            "x": 3, "y": 4.6, "w": 4.3, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "PISOS 2 Y 3 · DISTRIBUIDOR SIN DESPERDICIO",
            "name": "Hall Distribuidor Silencioso (Puertas Acústicas + PIN)",
            "short": "Hall P2 / P3",
            "area": "6,0 m²",
            "dims": "4,30 × 1,40 m",
            "yes": "Solo 6,0 m² conectan directamente los 3 apartamentos con puertas acústicas de cierre suave, piso antiruido y señalización minimalista.",
            "no": "Sin pasillos largos que desperdicien área arrendable.",
            "ops": "Permite auto check-in 24/7 con código temporal que vence al checkout."
          },
          {
            "id": "r2-e3",
            "x": 7.3, "y": 0, "w": 4.7, "h": 6,
            "kind": "apt_studio",
            "kicker": "PISOS 2 Y 3 · AIRBNB EJECUTIVO (203 y 303)",
            "name": "Estudio Ejecutivo 203 / 303 (Vista al Patio Verde)",
            "short": "Estudio 203/303",
            "area": "28,2 m²",
            "dims": "4,70 × 6,00 m",
            "yes": "Planta cuadrada súper aprovechable: cama Queen, escritorio para trabajo remoto, cocina compacta de inducción, baño completo con ducha de vidrio y ventanal de 4,70 m hacia el patio verde tranquilo.",
            "no": "Sin parqueadero asignado (público viajero corporativo / nómada digital).",
            "ops": "La unidad con mayor rotación y mejores reseñas por silencio nocturno."
          },
          {
            "id": "r2-e2",
            "x": 3, "y": 6, "w": 9, "h": 5,
            "kind": "apt_suite",
            "kicker": "PISOS 2 Y 3 · SUITE 1 ALCOBA FRENTE CALLE (202 y 302)",
            "name": "Suite 1 Alcoba Independiente 202 / 302 (Con Balcón)",
            "short": "Suite 202 / 302",
            "area": "45,0 m²",
            "dims": "9,00 × 5,00 m",
            "yes": "Alcoba independiente cerrada con vestier y baño, sala-comedor con sofá-cama, cocina abierta con barra, zona de estudio y ventanal/balcón de 9,00 m con vidrio termoacústico hacia la calle.",
            "no": "Sin ventanería sencilla que deje entrar ruido de tráfico.",
            "ops": "Ideal parejas o ejecutivos de estancia media (1–6 meses): ~$3,1M netos/mes Airbnb o $2,4M tradicional."
          }
        ]
      },
      "4": {
        "title": "Nivel 4 · 2 Apartamentos Arriendo Tradicional (Colchón Acústico) + Lavandería Operativa (6 Espacios)",
        "sub": "Estrategia de calidad de vida: inquilinos fijos a 12 meses justo debajo de tu Penthouse P5 (cero rotación de maletas nocturnas) + Lavandería interna de 13,8 m² para procesar la ropa blanca de los 6 Airbnb en sitio",
        "botSub": "APTO 401 (36,5 m² · 1 ALCOBA + ESTUDIO)  |  APTO 402 (51,7 m² · 2 ALCOBAS DOBLE FACHADA)  |  LAVANDERÍA PROPIA",
        "walls": [
          [0, 4.6, 7.3, 4.6],
          [3, 0, 3, 6],
          [7.3, 0, 7.3, 11],
          [0, 6, 7.3, 6]
        ],
        "doors": [
          [4.25, 4.6, "h"],
          [6.4, 4.6, "h"],
          [3, 5.3, "v"],
          [1.5, 4.6, "h"],
          [5.15, 6, "h"],
          [7.3, 5.3, "v"]
        ],
        "zones": [
          {
            "id": "r4-a1",
            "x": 0, "y": 6, "w": 7.3, "h": 5,
            "kind": "apt_suite",
            "kicker": "NIVEL 4 · ARRIENDO TRADICIONAL 12 MESES",
            "name": "Apartamento 401 · 1 Alcoba + Estudio (Frente Calle)",
            "short": "Apto 401 (1H+E)",
            "area": "36,5 m²",
            "dims": "7,30 × 5,00 m",
            "yes": "Alcoba independiente, espacio de estudio/home office, cocina abierta con estufa y barra, baño completo con ducha, zona de ropas compacta y ventanería termoacústica a la calle.",
            "no": "Sin subarriendo por días (contrato residencial tradicional para mantener silencio bajo el P5).",
            "ops": "Arriendo tradicional estimado: $2,3M–$2,6M/mes."
          },
          {
            "id": "r4-a2",
            "x": 7.3, "y": 0, "w": 4.7, "h": 11,
            "kind": "apt_2bed",
            "kicker": "NIVEL 4 · ARRIENDO TRADICIONAL 12 MESES",
            "name": "Apartamento 402 · 2 Habitaciones Doble Fachada",
            "short": "Apto 402 (2 Hab)",
            "area": "51,7 m²",
            "dims": "4,70 × 11,00 m",
            "yes": "Alcoba principal con baño privado hacia el patio verde, segunda alcoba/estudio hacia la calle, sala-comedor central iluminada, cocina abierta integral, baño social completo y zona de ropas.",
            "no": "Sin rotación turística (inquilino estable de largo plazo).",
            "ops": "Arriendo tradicional estimado: $3,1M–$3,5M/mes."
          },
          {
            "id": "r4-lav",
            "x": 0, "y": 0, "w": 3, "h": 4.6,
            "kind": "laundry",
            "tone": "core",
            "kicker": "NIVEL 4 · OPERACIÓN INTERNA AIRBNB + RESIDENTES",
            "name": "Lavandería Central Operativa (3 Torres Lavado/Secado)",
            "short": "Lavandería",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "3 torres de lavadora/secadora de carga comercial (gas o eléctricas con ventilación directa al patio verde), mesón de doblado y almacenamiento de sábanas/toallas para rotación rápida de los 6 Airbnb.",
            "no": "Sin operación después de las 7 p.m. (protege silencio de P4 y P5).",
            "ops": "Ahorra >$1,2M/mes en lavandería externa y acelera entregas de Airbnb."
          },
          {
            "id": "r4-bod",
            "x": 0, "y": 4.6, "w": 3, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · ANTESALA SERVICIO",
            "name": "Paso Lavandería + Rack CCTV / Internet Edificio",
            "short": "Paso + Rack",
            "area": "4,2 m²",
            "dims": "3,00 × 1,40 m",
            "yes": "Acceso con llave exclusiva de personal de aseo hacia la lavandería + gabinete ventilado de fibra óptica y NVR de cámaras.",
            "no": "Sin acceso de huéspedes Airbnb.",
            "ops": "Centraliza toda la infraestructura tecnológica del edificio."
          },
          {
            "id": "r4-core",
            "x": 3, "y": 0, "w": 4.3, "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NÚCLEO VERTICAL P4",
            "name": "Escalera U Cerrada + Ascensor MRL",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Misma columna estructural P1→P5; aislamiento acústico en puerta del ascensor.",
            "no": "Sin cambios de eje estructural.",
            "ops": "Circulación tranquila solo para 2 apartamentos + personal de aseo diurno."
          },
          {
            "id": "r4-hall",
            "x": 3, "y": 4.6, "w": 4.3, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · DISTRIBUIDOR",
            "name": "Hall Privado Nivel 4",
            "short": "Hall Nivel 4",
            "area": "6,0 m²",
            "dims": "4,30 × 1,40 m",
            "yes": "Acceso directo a Aptos 401, 402 y puerta oculta hacia Lavandería.",
            "no": "Sin ruido ni tránsito de huéspedes cortos.",
            "ops": "Mantiene el Piso 4 silencioso debajo de tu vivienda."
          }
        ]
      },
      "5": {
        "title": "Nivel 5 · Tu Penthouse Privado Completo (86,2 m² Cubiertos + 20,0 m² Terraza Semicubierta · 7 Espacios)",
        "sub": "Piso completamente exclusivo para ti: ascensor bloqueado con llave/biometría solo P5 · Gran sala-comedor con cocina de isla (40 m²) integrada a terraza privada con pérgola (20 m²) · Alcoba principal suite al patio silencioso (28,2 m²) + Alcoba 2/Estudio",
        "botSub": "TU PENTHOUSE PRIVADO P5 · ASCENSOR CON PIN EXCLUSIVO · 86,2 M² CUBIERTOS + 20,0 M² TERRAZA PRIVADA",
        "walls": [
          [0, 4.6, 7.3, 4.6],
          [3, 0, 3, 6],
          [7.3, 0, 7.3, 6],
          [0, 6, 12, 6],
          [8, 6, 8, 11]
        ],
        "doors": [
          [4.25, 4.6, "h"],
          [6.4, 4.6, "h"],
          [3, 5.3, "v"],
          [1.5, 4.6, "h"],
          [5.15, 6, "h"],
          [7.3, 5.3, "v"],
          [8, 8.5, "v"]
        ],
        "zones": [
          {
            "id": "r5-social",
            "x": 0, "y": 6, "w": 8, "h": 5,
            "kind": "penthouse_social",
            "kicker": "NIVEL 5 · TU VIVIENDA PRIVADA (ZONA SOCIAL)",
            "name": "Gran Sala-Comedor + Cocina Abierta con Isla",
            "short": "Sala + Cocina Isla",
            "area": "40,0 m²",
            "dims": "8,00 × 5,00 m",
            "yes": "Espacio panorámico de 8 m de frente con ventanería piso-techo termoacústica, cocina abierta con isla en piedra sinterizada, torre de hornos, cava de vinos, comedor 6–8 puestos, sala amplia y puerta-ventana corrediza que abre por completo hacia tu terraza de 20 m².",
            "no": "Sin columnas atravesadas en el salón ni acceso de inquilinos.",
            "ops": "Corazón social de tu vivienda en piso alto con vista despejada."
          },
          {
            "id": "r5-terr",
            "x": 8, "y": 6, "w": 4, "h": 5,
            "kind": "rooftop_terrace",
            "kicker": "NIVEL 5 · TERRAZA PRIVADA DEL PENTHOUSE",
            "name": "Terraza Privada Semicubierta (Pérgola + BBQ)",
            "short": "Terraza Privada",
            "area": "20,0 m²",
            "dims": "4,00 × 5,00 m",
            "yes": "Deck exterior WPC sobre losa impermeabilizada, pérgola bioclimática liviana, mueble BBQ con punto de gas/agua, sala exterior y baranda de vidrio templado laminado 10+10 mm de 1,40–1,60 m.",
            "no": "Sin sobrecarga no calculada (jacuzzi pesado requiere verificación estructural previa).",
            "ops": "Espacio exterior totalmente privado integrado a la sala-comedor."
          },
          {
            "id": "r5-ppal",
            "x": 7.3, "y": 0, "w": 4.7, "h": 6,
            "kind": "penthouse_master",
            "kicker": "NIVEL 5 · SUITE PRINCIPAL (AL PATIO VERDE)",
            "name": "Alcoba Principal Suite + Walk-in Closet + Baño Doble",
            "short": "Alcoba Principal",
            "area": "28,2 m²",
            "dims": "4,70 × 6,00 m",
            "yes": "Cama King mirando hacia el patio posterior silencioso (lejos del ruido de la calle), blackout motorizado, walk-in closet completo en madera nogal y baño privado con lavamanos doble y ducha amplia.",
            "no": "Sin contacto con el ruido frontal de los locales del P1.",
            "ops": "Máxima privacidad y descanso garantizado."
          },
          {
            "id": "r5-alc2",
            "x": 0, "y": 0, "w": 3, "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 5 · ALCOBA DE INVITADOS / ESTUDIO",
            "name": "Alcoba 2 / Home Office Privado + Baño Completo",
            "short": "Alcoba 2 / Estudio",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Habitación independiente con ventana al patio verde, cama doble o escritorio gerencial, clóset y baño completo auxiliar que sirve también a visitas.",
            "no": "Sin sacrificar iluminación natural.",
            "ops": "Versátil como oficina privada o habitación de huéspedes."
          },
          {
            "id": "r5-ropas",
            "x": 0, "y": 4.6, "w": 3, "h": 1.4,
            "kind": "laundry",
            "tone": "core",
            "kicker": "NIVEL 5 · SERVICIO PRIVADO",
            "name": "Zona de Ropas Privada + Paso Alcoba 2",
            "short": "Ropas Privadas",
            "area": "4,2 m²",
            "dims": "3,00 × 1,40 m",
            "yes": "Torre lavadora/secadora propia independiente de la lavandería de P4, lavadero compacto y clóset de linos.",
            "no": "Sin compartir lavandería con el edificio.",
            "ops": "Autonomía completa para tu apartamento."
          },
          {
            "id": "r5-hall",
            "x": 3, "y": 4.6, "w": 4.3, "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 5 · ACCESO PRIVADO",
            "name": "Hall Privado Penthouse + Puerta de Seguridad",
            "short": "Hall Privado P5",
            "area": "6,0 m²",
            "dims": "4,30 × 1,40 m",
            "yes": "Llegada directa del ascensor (habilitada solo con tu PIN/huella) + puerta de seguridad hacia escalera de evacuación.",
            "no": "Sin acceso libre desde los pisos inferiores.",
            "ops": "Privacidad de casa independiente en el último piso."
          },
          {
            "id": "r5-core",
            "x": 3, "y": 0, "w": 4.3, "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NÚCLEO VERTICAL P5",
            "name": "Escalera de Emergencia + Ascensor PIN Exclusivo P5",
            "short": "Esc. + Ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Puerta de escalera con barra antipánico (permite bajar en emergencia, bloqueada desde afuera para que nadie suba al P5).",
            "no": "Sin acceso de huéspedes Airbnb al último nivel.",
            "ops": "Seguridad total y cumplimiento NSR-10."
          }
        ]
      }
    }
  }
};
