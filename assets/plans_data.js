// ============================================================================
// MASTER DATA — V15 (Proyecto 04 Casa-Renta 4P) · Anteproyecto Técnico en Revisión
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
        "title": "Nivel 1 · La Guarida Café + Lobby Boutique + Garaje 5,90 m (2 Cupos) + 2 Motos, 8 Bicis y Cuarto de Basuras (12 Espacios)",
        "sub": "Café con puerta propia a la calle · lobby con torniquetes y evacuación directa · garaje de 2 cupos independientes (1 PMR 3,50 m con franja libre de 1,20 m + 1 SUV 2,40 m) · por la franja del garaje entran motos, bicis, basuras y proveedores del rooftop sin cruzar el lobby ni el café · el administrador llega al patio técnico por el cuarto de bicis",
        "botSub": "3,90 m LA GUARIDA CAFÉ  |  2,20 m LOBBY → EVACUACIÓN  |  5,90 m GARAJE (1 PMR + 1 SUV) · ATRÁS 2 MOTOS, 8 BICIS Y BASURAS",
        "walls": [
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
          ],
          [
            0,
            4.6,
            9,
            4.6
          ],
          [
            7.3,
            2.4,
            12,
            2.4
          ],
          [
            9,
            2.4,
            9,
            4.6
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
            11.45,
            2.4,
            "h"
          ],
          [
            11.45,
            0,
            "h"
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
            "name": "Cuarto de Basuras y Aseo del Café",
            "short": "Basuras Café",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Cuarto de basuras y aseo con poceta, piso lavable con sifón, ventilación al patio y puerta de servicio al patio posterior.",
            "no": "Las basuras no cruzan por el baño.",
            "ops": "Exclusivo del café: sus bolsas salen por la puerta del café antes de abrir o al cerrar. La basura del edificio tiene su propio cuarto junto al garaje."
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
            "yes": "Portón motorizado elegante en acero perforado negro mate a la calle, piso epóxico gris oscuro y techo plano de 3,20 m. Dos cupos amplios e independientes lado a lado: izquierda Cupo PMR reglamentario (3,50 × 5,00 m = carro + franja libre de 1,20 m para transferencia y paso de motos, bicis, basuras y proveedores) y derecha Cupo estándar amplio (2,40 × 5,00 m) para SUV de HQ o clínica.",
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
            "name": "Paso de Servicio: Garaje → Ascensor, Basuras, Motos y Bicis",
            "short": "Paso de Servicio",
            "area": "6,6 m²",
            "dims": "4,70 × 1,40 m",
            "yes": "Une la franja libre de 1,20 m del garaje con la puerta RFID del ascensor, el cuarto de basuras, las 2 motos y el cuarto de bicicletas.",
            "no": "Sin carros estacionados en esta franja de maniobra peatonal y de bicicletas.",
            "ops": "Ruta de servicio del edificio: basuras, residuos de la clínica y proveedores del rooftop (barriles, hielo) entran y salen por aquí, nunca por el lobby ni el café."
          },
          {
            "id": "e1-resid",
            "x": 7.3,
            "y": 2.4,
            "w": 1.7,
            "h": 2.2,
            "kind": "trash_store",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIO DEL EDIFICIO",
            "name": "Cuarto de Basuras del Edificio + Residuos de la Clínica",
            "short": "Basuras Edificio",
            "yes": "Dos compartimentos con llave: reciclables y ordinarios de oficinas y rooftop, y una jaula aparte para los residuos biosanitarios de la clínica (almacenamiento central PGIRASA). Piso lavable con sifón, punto de agua y extracción mecánica a cubierta por el ducto.",
            "no": "Nunca pasan por el café ni por el lobby: bajan por el ascensor en horario de servicio, cruzan el vestíbulo y el paso de servicio.",
            "ops": "Recolección por el garaje: el carro de basuras sale por la franja de 1,20 m hasta la calle. Residuos de la clínica: bajan al cierre de la consulta; envases y canecas del rooftop: domingo por la mañana.",
            "area": "3,7 m²",
            "dims": "1,70 × 2,20 m"
          },
          {
            "id": "e1-moto",
            "x": 9,
            "y": 2.4,
            "w": 3,
            "h": 2.2,
            "kind": "parking_bikes",
            "tone": "core",
            "kicker": "NIVEL 1 · MOTOS",
            "name": "Puesto de 2 Motos (abierto al paso de servicio)",
            "short": "2 Motos",
            "yes": "2 cupos de moto de 0,80 × 2,00 m, de frente al paso. Cada moto entra y sale en línea recta por la franja de 1,20 m del garaje, sin mover la otra ni ningún carro. A la derecha queda libre una franja de 1,10 m hacia el cuarto de bicicletas.",
            "no": "Las motos entran empujadas y con el motor apagado (sin gases dentro del edificio).",
            "ops": "Reja metálica perforada hacia el paso; el cargador EV de pared queda aquí.",
            "area": "6,6 m²",
            "dims": "3,00 × 2,20 m"
          },
          {
            "id": "e1-p2",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 2.4,
            "kind": "parking_bikes",
            "tone": "core",
            "kicker": "NIVEL 1 · BICICLETAS",
            "name": "Cuarto de 8 Bicicletas + Salida al Patio Técnico",
            "short": "8 Bicis",
            "yes": "8 ganchos verticales contra el muro del patio (salen 1,20 m) y un pasillo libre de 1,20 m por delante para descolgarlas. Ventana al patio y puerta de servicio al patio técnico (tanque e hidroneumático) para el administrador, sin pasar por el café.",
            "no": "Sin carros ni motos adentro: se llega por la franja libre junto a las motos.",
            "ops": "Las duchas para ciclistas se eliminaron para que cupieran el cuarto de basuras y las motos; el baño ejecutivo del P4 tiene ducha.",
            "area": "11,3 m²",
            "dims": "4,70 × 2,40 m"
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
            "ops": "Al cierre de la consulta bajan por el ascensor al cuarto central del P1 (junto al garaje), sin pasar por el lobby ni el café; de ahí los recoge el gestor autorizado."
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
          ],
          [
            9.8,
            8.4,
            12,
            8.4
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
            "yes": "Pérgola fija de acero negro + WPC + policarbonato transparente, sofás de exterior verde botella con asiento a 42–45 cm (no tan bajos que cueste pararse), espaldar alto y cojines de tela para exterior que seca rápido, fuego de bioetanol certificado lejos del WPC y, en el borde, jardinera de 1 m + vidrio laminado de 2,10 m. Bajo la pérgola, calentadores eléctricos infrarrojos y mantas: en Bogotá de noche hace 8–12 °C y sin calor la gente se va temprano.",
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
            "yes": "Doble barrera continua: jardinera pesada de ladrillo de 1,00 × 0,90 m + vidrio templado laminado 10+10 mm de 2,10 m, mesas de 75 cm con pedestal central y sillas de exterior con brazos, asiento a 45 cm y cojín de 6 cm y deck WPC. El vidrio de 2,10 m corta el viento.",
            "no": "Sin butacos altos pegados al borde ni parlantes apuntando hacia vecinos (DSP direccionado adentro).",
            "ops": "Aforo autorizado máx. 75 personas en TODO el rooftop (≈53 m² útiles tras jardineras: 75 de pie o ≈45 sentados). La tabla general K.3.4-1 permite 1 salida hasta 100 personas, pero para lugares de reunión la K.3.15.1.3 pide salidas adicionales alejadas de la principal: validar con Bomberos y curaduría; si no aceptan la escalera única, aforo ≤ 49 o escalera exterior de emergencia; conteo en puerta por el host."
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
        "topLabel": "PATIO TERAPÉUTICO DE MARCHA (12 × 4 m · piso antideslizante · salida desde las 2 salas de rehabilitación y el corredor)",
        "botLabel": "FACHADA FUNDACIÓN PASOS FUTUROS · BOSA / SUR (12,00 m FRENTE)",
        "title": "Piso 1 Fundación · Rehabilitación de Niños, Jóvenes y Adultos + La Guarida Café + 2 Torniquetes + Parqueo (18 Espacios)",
        "sub": "V15: Entrada → recepción única para los 2 pisos y espera → café interno al fondo (no se ve desde la calle) → torniquete derecho al centro de rehabilitación o torniquete izquierdo a la subida al piso 2 · Sin bahía de ambulancia (no hay urgencias) · 2 carros en fila + motos y bicis de empleados con reja propia · Residuos por el garaje",
        "botSub": "VIDRIO ESMERILADO + ENTRADA + RECEPCIÓN  |  REJA MOTOS Y BICIS  |  GARAJE 2 CARROS EN FILA",
        "walls": [
          [
            2.8,
            13.6,
            2.8,
            15.8
          ],
          [
            0,
            13.6,
            2.8,
            13.6
          ],
          [
            6.75,
            13.6,
            6.75,
            15.8
          ],
          [
            5.25,
            13.6,
            6.75,
            13.6
          ],
          [
            2.8,
            13.6,
            5.25,
            13.6
          ],
          [
            6.75,
            15.8,
            6.75,
            18
          ],
          [
            9.3,
            13.6,
            9.3,
            18
          ],
          [
            6.75,
            13.6,
            9.3,
            13.6
          ],
          [
            9.3,
            8,
            12,
            8
          ],
          [
            9.3,
            8,
            9.3,
            9.2
          ],
          [
            9.3,
            9.2,
            9.3,
            10.6
          ],
          [
            9.3,
            10.6,
            9.3,
            13.6
          ],
          [
            5.25,
            11.4,
            5.25,
            13.6
          ],
          [
            5.25,
            9.6,
            5.25,
            11.4
          ],
          [
            5.25,
            7.4,
            5.25,
            9.6
          ],
          [
            5.25,
            5.2,
            5.25,
            7.4
          ],
          [
            5.25,
            0,
            5.25,
            5.2
          ],
          [
            6.75,
            0,
            6.75,
            5.4
          ],
          [
            6.75,
            5.4,
            6.75,
            8
          ],
          [
            6.75,
            8,
            6.75,
            9.2
          ],
          [
            6.75,
            9.2,
            6.75,
            10.6
          ],
          [
            6.75,
            10.6,
            6.75,
            13.6
          ],
          [
            2.8,
            11.4,
            5.25,
            11.4
          ],
          [
            2.8,
            11.4,
            2.8,
            13.6
          ],
          [
            2.8,
            9.6,
            2.8,
            11.4
          ],
          [
            2.8,
            9.6,
            5.25,
            9.6
          ],
          [
            0,
            9.6,
            2.8,
            9.6
          ],
          [
            0,
            7.4,
            5.25,
            7.4
          ],
          [
            0,
            5.2,
            5.25,
            5.2
          ],
          [
            9.3,
            5.4,
            12,
            5.4
          ],
          [
            6.75,
            5.4,
            9.3,
            5.4
          ],
          [
            9.3,
            5.4,
            9.3,
            8
          ],
          [
            6.75,
            8,
            9.3,
            8
          ],
          [
            6.75,
            9.2,
            9.3,
            9.2
          ],
          [
            6.75,
            10.6,
            9.3,
            10.6
          ]
        ],
        "doors": [
          [
            3.4,
            18,
            "h"
          ],
          [
            8,
            18,
            "h"
          ],
          [
            10.65,
            18,
            "h"
          ],
          [
            6,
            13.6,
            "h"
          ],
          [
            4,
            13.6,
            "h"
          ],
          [
            2.8,
            12.5,
            "v"
          ],
          [
            4,
            11.4,
            "h"
          ],
          [
            5.25,
            2.6,
            "v"
          ],
          [
            5.25,
            6.3,
            "v"
          ],
          [
            5.25,
            8.5,
            "v"
          ],
          [
            6.75,
            2.6,
            "v"
          ],
          [
            6.75,
            6.7,
            "v"
          ],
          [
            6.75,
            8.6,
            "v"
          ],
          [
            6.75,
            9.9,
            "v"
          ],
          [
            9.3,
            9.9,
            "v"
          ],
          [
            6.75,
            12.1,
            "v"
          ],
          [
            10.65,
            5.4,
            "h"
          ],
          [
            6,
            0,
            "h"
          ],
          [
            2.6,
            0,
            "h"
          ],
          [
            9.4,
            0,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "f1-cafe",
            "x": 0,
            "y": 13.6,
            "w": 2.8,
            "h": 2.2,
            "kind": "kitchen_bpm",
            "kicker": "PISO 1 · ZONA COMÚN INTERNA (NO SE VE DESDE LA CALLE)",
            "name": "La Guarida Café Interno + Copias",
            "short": "La Guarida Café",
            "yes": "Barra de 1,80 m con vitrina de pan, máquina de café, nevera de bebidas y punto de copias. Está al fondo de la zona común, detrás de la sala de espera: la usan las familias de terapia y los estudiantes del piso 2 antes o después de pasar los torniquetes.",
            "no": "Sin puerta, vitrina ni letrero a la calle; nadie de afuera llega sin pasar por recepción. Sin licor, sin cocina caliente, solo café, bebidas no alcohólicas, snacks y copias.",
            "ops": "Lo atiende un joven del programa de Primer Empleo; los ingresos van a la Fundación.",
            "area": "6,2 m²",
            "dims": "2,80 × 2,20 m"
          },
          {
            "id": "f1-acceso",
            "x": 2.8,
            "y": 13.6,
            "w": 3.95,
            "h": 2.2,
            "kind": "corridor",
            "kicker": "PISO 1 · CONTROL DE ACCESO",
            "name": "Antesala de los 2 Torniquetes",
            "short": "2 Torniquetes",
            "tone": "core",
            "yes": "2 torniquetes trípode con puerta batiente de 0,90 m para silla de ruedas y lector de carné. Izquierdo: PISO 2 · AULAS (escalera + plataforma). Derecho: REHABILITACIÓN (corredor de terapias). La recepción los ve a los dos.",
            "no": "Nadie pasa a terapias ni sube al piso 2 sin registro.",
            "ops": "Se liberan solos con la alarma de incendio (salida libre).",
            "area": "8,7 m²",
            "dims": "3,95 × 2,20 m"
          },
          {
            "id": "f1-espera",
            "x": 0,
            "y": 15.8,
            "w": 6.75,
            "h": 2.2,
            "kind": "fund_wait",
            "kicker": "PISO 1 FRENTE · ENTRADA, RECEPCIÓN Y ESPERA (ATIENDE LOS 2 PISOS)",
            "name": "Entrada + Recepción Única + Sala de Espera",
            "short": "Recepción + Espera",
            "yes": "Puerta de vidrio a nivel del andén. A la derecha, el counter de recepción con parte rebajada PMR: es el único punto de atención de los 2 pisos (citas de terapia, inscripciones SENA y cursos, visitas a las oficinas). A la izquierda, 6 sillas y un rincón infantil. La fachada de este frente es vidrio esmerilado: desde la calle no se ve el interior.",
            "no": "Sin vitrina abierta a la calle.",
            "ops": "El recepcionista entrega carné y libera el torniquete que corresponde. Los 2 baños accesibles del piso 1 están detrás del torniquete derecho: recepción lo abre a quien espera o compra en el café.",
            "area": "14,9 m²",
            "dims": "6,75 × 2,20 m"
          },
          {
            "id": "f1-moto",
            "x": 6.75,
            "y": 13.6,
            "w": 2.55,
            "h": 4.4,
            "kind": "parking_bikes",
            "kicker": "PISO 1 FRENTE · EMPLEADOS",
            "name": "Motos y Bicicletas de los Empleados",
            "short": "Motos + Bicis",
            "tone": "core",
            "yes": "Reja propia de 2,20 m a la calle. 2 motos al fondo (entran de frente y salen en reversa por el paso central) y 4 bicis en soportes de 2 niveles contra los muros laterales (2 por muro). Queda un paso libre de 1,30 m por el centro: cada una sale sin mover otra.",
            "no": "No pasa por el garaje ni junto a los carros.",
            "ops": "Llave o control solo para empleados.",
            "area": "11,2 m²",
            "dims": "2,55 × 4,40 m"
          },
          {
            "id": "f1-gar",
            "x": 9.3,
            "y": 8,
            "w": 2.7,
            "h": 10,
            "kind": "garage_2bay",
            "kicker": "PISO 1 DER. · 2 CARROS EN FILA",
            "name": "Garaje de 2 Carros en Fila",
            "short": "Garaje 2 Carros",
            "tone": "core",
            "yes": "2 cupos uno detrás del otro (2,70 × 10,00 m, cada uno de 5,00 m): el de adelante sale primero. Carros de hasta 1,80 m de ancho pegados al muro derecho, para dejar 0,80 m libres al lado del conductor. Portón de 2,50 m con rebaje del andén.",
            "no": "Sin bahía de ambulancia: la Fundación no presta urgencias.",
            "ops": "Los residuos salen por aquí desde el cuarto de residuos (puerta corrediza), por la franja libre de 0,80 m, sin pasar por la sala de espera.",
            "area": "27,0 m²",
            "dims": "2,70 × 10,00 m"
          },
          {
            "id": "f1-corr",
            "x": 5.25,
            "y": 0,
            "w": 1.5,
            "h": 13.6,
            "kind": "corridor",
            "kicker": "PISO 1 CENTRO · DESPUÉS DEL TORNIQUETE",
            "name": "Corredor del Centro de Rehabilitación (1,50 m)",
            "short": "Corredor 1,50 m",
            "tone": "core",
            "yes": "Corredor de 1,50 m libre, con pasamanos a los dos lados, que reparte a las 2 salas de rehabilitación, los 2 consultorios, los 2 baños y el aseo. Al fondo sale al patio terapéutico.",
            "no": "Sin sillas ni equipos en el pasillo.",
            "ops": "Solo se entra por el torniquete de la derecha.",
            "area": "20,4 m²",
            "dims": "1,50 × 13,60 m"
          },
          {
            "id": "f1-sub",
            "x": 2.8,
            "y": 11.4,
            "w": 2.45,
            "h": 2.2,
            "kind": "corridor",
            "kicker": "PISO 1 · DESPUÉS DEL TORNIQUETE IZQUIERDO",
            "name": "Hall de Subida al Piso 2",
            "short": "Subida P2",
            "tone": "core",
            "yes": "Después del torniquete izquierdo: aquí están la escalera y la plataforma elevadora. Quien va a las aulas o a las oficinas no cruza el centro de rehabilitación.",
            "no": "Sin puerta hacia el corredor de terapias.",
            "ops": "Estudiantes y personal suben con su carné.",
            "area": "5,4 m²",
            "dims": "2,45 × 2,20 m"
          },
          {
            "id": "f1-lift",
            "x": 2.8,
            "y": 9.6,
            "w": 2.45,
            "h": 1.8,
            "kind": "lift_platform",
            "kicker": "PISO 1 · ACCESO PMR AL PISO 2",
            "name": "Plataforma Elevadora P1 → P2",
            "short": "Plataforma PMR",
            "tone": "core",
            "yes": "Plataforma de cabina cerrada de 1,10 × 1,40 m para silla de ruedas y acompañante.",
            "no": "No baja al centro de terapias: sale al hall de subida.",
            "ops": "Ley 1618 de 2013: el piso 2 es accesible desde el día 1.",
            "area": "4,4 m²",
            "dims": "2,45 × 1,80 m"
          },
          {
            "id": "f1-esc",
            "x": 0,
            "y": 9.6,
            "w": 2.8,
            "h": 4,
            "kind": "stair_only",
            "kicker": "PISO 1 · ESCALERA AL PISO 2",
            "name": "Escalera en U al Piso 2",
            "short": "Escalera",
            "tone": "core",
            "yes": "Escalera en U de 2 tramos de 1,20 m con pasamanos a los dos lados y bordes de huella contrastados.",
            "no": "No sale al café: sale al hall de subida.",
            "ops": "Ruta de evacuación del piso 2: hall → torniquete libre → espera → calle.",
            "area": "11,2 m²",
            "dims": "2,80 × 4,00 m"
          },
          {
            "id": "f1-c1",
            "x": 0,
            "y": 7.4,
            "w": 5.25,
            "h": 2.2,
            "kind": "fund_consult",
            "kicker": "PISO 1 IZQ. · CONSULTORIO (RES. 3100/2019)",
            "name": "Consultorio de Valoración y Fisiatría",
            "short": "Cons. Valoración",
            "yes": "Escritorio, camilla, lavamanos y báscula. Aquí se valora a cada niño, joven o adulto antes de su plan de terapia.",
            "no": "Sin ventana: ventilación mecánica.",
            "ops": "Primera cita gratuita.",
            "area": "11,6 m²",
            "dims": "5,25 × 2,20 m"
          },
          {
            "id": "f1-bpmr",
            "x": 0,
            "y": 5.2,
            "w": 5.25,
            "h": 2.2,
            "kind": "wc_pmr_ped",
            "kicker": "PISO 1 IZQ. · BAÑO ACCESIBLE",
            "name": "Baño Accesible Mujeres + Cambiador Familiar",
            "short": "Baño PMR Mujeres",
            "tone": "core",
            "yes": "Baño accesible con giro de 1,50 m, barras, lavamanos a 0,80 m y un cambiador para niños grandes con discapacidad.",
            "no": "",
            "ops": "Puerta corrediza de 1,00 m.",
            "area": "11,6 m²",
            "dims": "5,25 × 2,20 m"
          },
          {
            "id": "f1-rehab",
            "x": 0,
            "y": 0,
            "w": 5.25,
            "h": 5.2,
            "kind": "rehab_gym",
            "kicker": "PISO 1 IZQ. AL PATIO · NIÑOS",
            "name": "Sala de Rehabilitación Infantil",
            "short": "Rehab. Niños",
            "yes": "Colchonetas, barras paralelas bajas, escalera de marcha, pelotas y espejo. Ventanal y salida al patio terapéutico; claraboyas en los 3 m de atrás (no hay piso 2 encima).",
            "no": "El niño siempre va con su acudiente.",
            "ops": "Horario escolar de la mañana para adultos; tarde para niños.",
            "area": "27,3 m²",
            "dims": "5,25 × 5,20 m"
          },
          {
            "id": "f1-rehab-adult",
            "x": 6.75,
            "y": 0,
            "w": 5.25,
            "h": 5.4,
            "kind": "rehab_adult",
            "kicker": "PISO 1 DER. AL PATIO · JÓVENES Y ADULTOS",
            "name": "Sala de Rehabilitación Jóvenes y Adultos + Terapia Ocupacional",
            "short": "Rehab. Jóvenes/Adultos",
            "yes": "Barras paralelas de 3 m, 2 camillas, bicicleta estática, mesa de terapia ocupacional y espalderas. Ventanal y salida al patio de marcha; claraboyas atrás.",
            "no": "",
            "ops": "Al fondo, el depósito de equipos.",
            "area": "28,4 m²",
            "dims": "5,25 × 5,40 m"
          },
          {
            "id": "f1-dep",
            "x": 9.3,
            "y": 5.4,
            "w": 2.7,
            "h": 2.6,
            "kind": "donation_store",
            "kicker": "PISO 1 DER. · DEPÓSITO",
            "name": "Depósito de Equipos y Banco de Ayudas Técnicas",
            "short": "Depósito",
            "tone": "core",
            "yes": "Sillas de ruedas, caminadores y muletas del banco de ayudas, y equipos de terapia.",
            "no": "",
            "ops": "Se entra desde la sala de jóvenes y adultos.",
            "area": "7,0 m²",
            "dims": "2,70 × 2,60 m"
          },
          {
            "id": "f1-bano-h",
            "x": 6.75,
            "y": 5.4,
            "w": 2.55,
            "h": 2.6,
            "kind": "wc_child",
            "kicker": "PISO 1 DER. · BAÑO ACCESIBLE",
            "name": "Baño Accesible Hombres",
            "short": "Baño PMR Hombres",
            "tone": "core",
            "yes": "Baño accesible con giro de 1,50 m, barras y lavamanos a 0,80 m.",
            "no": "",
            "ops": "",
            "area": "6,6 m²",
            "dims": "2,55 × 2,60 m"
          },
          {
            "id": "f1-aseo",
            "x": 6.75,
            "y": 8,
            "w": 2.55,
            "h": 1.2,
            "kind": "pgirasa",
            "kicker": "PISO 1 DER. · CUARTO DE ASEO (RES. 3100/2019)",
            "name": "Cuarto de Aseo",
            "short": "Aseo",
            "tone": "core",
            "yes": "Poceta con agua, estante de insumos y carro de aseo. Separado del cuarto de residuos, como pide la habilitación.",
            "no": "No guarda residuos.",
            "ops": "Puerta al corredor.",
            "area": "3,1 m²",
            "dims": "2,55 × 1,20 m"
          },
          {
            "id": "f1-res",
            "x": 6.75,
            "y": 9.2,
            "w": 2.55,
            "h": 1.4,
            "kind": "pgirasa",
            "kicker": "PISO 1 DER. · ALMACENAMIENTO DE RESIDUOS (RES. 591/2024)",
            "name": "Cuarto de Residuos",
            "short": "Residuos",
            "tone": "core",
            "yes": "Canecas por color y guardián de cortopunzantes, piso y muros lavables, rejilla de ventilación y sifón. Una puerta al corredor (entra el personal) y una puerta corrediza al garaje (sale el gestor).",
            "no": "Los residuos no cruzan la sala de espera ni la recepción: salen por el garaje.",
            "ops": "Recolección por gestor autorizado, con los carros afuera o antes de abrir.",
            "area": "3,6 m²",
            "dims": "2,55 × 1,40 m"
          },
          {
            "id": "f1-c2",
            "x": 6.75,
            "y": 10.6,
            "w": 2.55,
            "h": 3,
            "kind": "fund_consult_psy",
            "kicker": "PISO 1 DER. · CONSULTORIO (RES. 3100/2019)",
            "name": "Consultorio de Psicología y Fonoaudiología",
            "short": "Cons. Psico/Fono",
            "yes": "Mesa redonda baja para niños, 3 sillas y espejo para terapia de lenguaje.",
            "no": "Sin ventana: ventilación mecánica y aislamiento acústico.",
            "ops": "",
            "area": "7,7 m²",
            "dims": "2,55 × 3,00 m"
          }
        ]
      },
      "2": {
        "hM": 15,
        "topLabel": "CUBIERTA CON CLARABOYAS SOBRE LOS 3 m DE ATRÁS DE LAS SALAS DE REHABILITACIÓN + PATIO",
        "botLabel": "FACHADA PISO 2 FUNDACIÓN PASOS FUTUROS · AULAS, SALA DE ESTUDIO Y OFICINAS",
        "title": "Piso 2 Fundación · Aula SENA + Aula de Cursos + Sala de Estudio + Oficinas Privadas (14 Espacios)",
        "sub": "V15: Se llega por escalera o plataforma después del torniquete izquierdo · Corredor de estudiantes a 2 aulas, sala de estudio y baños · Al fondo, puerta con lector a la zona privada: dirección, coordinación del piso y aseo",
        "botSub": "SALA DE ESTUDIO  |  ZONA PRIVADA: DIRECCIÓN + COORDINACIÓN",
        "walls": [
          [
            5.25,
            0,
            5.25,
            6.6
          ],
          [
            0,
            6.6,
            2.8,
            6.6
          ],
          [
            2.8,
            6.6,
            5.25,
            6.6
          ],
          [
            6.75,
            0,
            6.75,
            6.6
          ],
          [
            6.75,
            6.6,
            10.5,
            6.6
          ],
          [
            10.5,
            6.6,
            12,
            6.6
          ],
          [
            5.25,
            6.6,
            5.25,
            8.4
          ],
          [
            6.75,
            6.6,
            6.75,
            8.3
          ],
          [
            6.75,
            8.3,
            6.75,
            9.45
          ],
          [
            6.75,
            9.45,
            6.75,
            10.6
          ],
          [
            5.25,
            10.6,
            6.75,
            10.6
          ],
          [
            2.8,
            6.6,
            2.8,
            8.4
          ],
          [
            2.8,
            8.4,
            2.8,
            10.6
          ],
          [
            0,
            10.6,
            2.8,
            10.6
          ],
          [
            2.8,
            8.4,
            5.25,
            8.4
          ],
          [
            2.8,
            10.6,
            5.25,
            10.6
          ],
          [
            5.25,
            10.6,
            5.25,
            11.8
          ],
          [
            5.25,
            11.8,
            5.25,
            15
          ],
          [
            6.75,
            8.3,
            10.5,
            8.3
          ],
          [
            10.5,
            6.6,
            10.5,
            8.3
          ],
          [
            6.75,
            9.45,
            10.5,
            9.45
          ],
          [
            10.5,
            8.3,
            10.5,
            9.45
          ],
          [
            10.5,
            9.45,
            10.5,
            10.6
          ],
          [
            6.75,
            10.6,
            10.5,
            10.6
          ],
          [
            10.5,
            10.6,
            12,
            10.6
          ],
          [
            5.25,
            11.8,
            8.6,
            11.8
          ],
          [
            8.6,
            11.8,
            12,
            11.8
          ],
          [
            8.6,
            11.8,
            8.6,
            15
          ]
        ],
        "doors": [
          [
            2.8,
            9.5,
            "v"
          ],
          [
            4,
            8.4,
            "h"
          ],
          [
            4,
            10.6,
            "h"
          ],
          [
            5.25,
            4,
            "v"
          ],
          [
            6.75,
            4,
            "v"
          ],
          [
            6.75,
            7.85,
            "v"
          ],
          [
            6.75,
            8.875,
            "v"
          ],
          [
            6.75,
            10.025,
            "v"
          ],
          [
            6,
            10.6,
            "h"
          ],
          [
            11.25,
            10.6,
            "h"
          ],
          [
            6.9,
            11.8,
            "h"
          ],
          [
            10.3,
            11.8,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "f2-tall",
            "x": 0,
            "y": 0,
            "w": 5.25,
            "h": 6.6,
            "kind": "fund_taller",
            "kicker": "PISO 2 IZQ. AL PATIO · SENA",
            "name": "Aula SENA (20 puestos)",
            "short": "Aula SENA",
            "yes": "20 puestos en 10 mesas de 2 (1,7 m² por estudiante, NTC 4595), tablero, TV de 75\" y video beam. Ventanal al patio.",
            "no": "",
            "ops": "Cursos SENA y Pre-ICFES en jornada diurna (la sede cierra a las 6 p.m.).",
            "area": "34,7 m²",
            "dims": "5,25 × 6,60 m"
          },
          {
            "id": "f2-lab",
            "x": 6.75,
            "y": 0,
            "w": 5.25,
            "h": 6.6,
            "kind": "fund_ludo",
            "kicker": "PISO 2 DER. AL PATIO · CURSOS",
            "name": "Aula de Cursos + Lab Digital (12 PCs)",
            "short": "Aula Cursos + PCs",
            "yes": "12 computadores contra los muros y mesa central para talleres: hojas de vida, inglés, Excel, emprendimiento.",
            "no": "",
            "ops": "Fase 1 con 6 PCs; la Fase 2 completa los 12.",
            "area": "34,7 m²",
            "dims": "5,25 × 6,60 m"
          },
          {
            "id": "f2-corr",
            "x": 5.25,
            "y": 0,
            "w": 1.5,
            "h": 10.6,
            "kind": "corridor",
            "kicker": "PISO 2 · CORREDOR DE ESTUDIANTES",
            "name": "Corredor Central (1,50 m)",
            "short": "Corredor 1,50 m",
            "tone": "core",
            "yes": "Reparte a las 2 aulas, los baños y la sala de estudio.",
            "no": "No entra a las oficinas: la puerta del fondo es solo para el personal.",
            "ops": "",
            "area": "15,9 m²",
            "dims": "1,50 × 10,60 m"
          },
          {
            "id": "f2-esc",
            "x": 0,
            "y": 6.6,
            "w": 2.8,
            "h": 4,
            "kind": "stair_only",
            "kicker": "PISO 2 · ESCALERA",
            "name": "Llegada de la Escalera",
            "short": "Escalera",
            "tone": "core",
            "yes": "Alineada con la del piso 1.",
            "no": "",
            "ops": "",
            "area": "11,2 m²",
            "dims": "2,80 × 4,00 m"
          },
          {
            "id": "f2-lift",
            "x": 2.8,
            "y": 6.6,
            "w": 2.45,
            "h": 1.8,
            "kind": "lift_platform",
            "kicker": "PISO 2 · PLATAFORMA PMR",
            "name": "Llegada de la Plataforma Elevadora",
            "short": "Plataforma PMR",
            "tone": "core",
            "yes": "Llega al hall, frente a la sala de estudio.",
            "no": "",
            "ops": "",
            "area": "4,4 m²",
            "dims": "2,45 × 1,80 m"
          },
          {
            "id": "f2-hall",
            "x": 2.8,
            "y": 8.4,
            "w": 2.45,
            "h": 2.2,
            "kind": "corridor",
            "kicker": "PISO 2 · LLEGADA",
            "name": "Hall de Llegada",
            "short": "Hall",
            "tone": "core",
            "yes": "Aquí llegan la escalera y la plataforma; se abre al corredor y a la sala de estudio.",
            "no": "",
            "ops": "",
            "area": "5,4 m²",
            "dims": "2,45 × 2,20 m"
          },
          {
            "id": "f2-bib",
            "x": 0,
            "y": 10.6,
            "w": 5.25,
            "h": 4.4,
            "kind": "fund_ludo",
            "kicker": "PISO 2 FRENTE IZQ. · SALA DE ESTUDIO",
            "name": "Mini Biblioteca / Sala de Estudio",
            "short": "Sala de Estudio",
            "yes": "Estantería de libros donados contra el muro, 2 mesas de 4 puestos y una barra contra la ventana con 4 puestos más (12 en total). Ventanal a la calle.",
            "no": "Sala de silencio: no es aula.",
            "ops": "Abierta en las tardes para tareas y preparación del ICFES.",
            "area": "23,1 m²",
            "dims": "5,25 × 4,40 m"
          },
          {
            "id": "f2-bpmr",
            "x": 6.75,
            "y": 6.6,
            "w": 3.75,
            "h": 1.7,
            "kind": "wc_pmr_corp",
            "kicker": "PISO 2 · BAÑO ACCESIBLE",
            "name": "Baño Accesible Familiar",
            "short": "Baño PMR",
            "tone": "core",
            "yes": "Giro de 1,50 m, barras y lavamanos a 0,80 m. Lo puede usar cualquier persona.",
            "no": "",
            "ops": "Puerta corrediza de 1,00 m.",
            "area": "6,4 m²",
            "dims": "3,75 × 1,70 m"
          },
          {
            "id": "f2-wcm",
            "x": 6.75,
            "y": 8.3,
            "w": 3.75,
            "h": 1.15,
            "kind": "wc_dual_adult",
            "kicker": "PISO 2 · BAÑO MUJERES",
            "name": "Baño Mujeres",
            "short": "Baño Mujeres",
            "tone": "core",
            "yes": "Lavamanos junto a la puerta y sanitario en cabina al fondo.",
            "no": "",
            "ops": "",
            "area": "4,3 m²",
            "dims": "3,75 × 1,15 m"
          },
          {
            "id": "f2-wch",
            "x": 6.75,
            "y": 9.45,
            "w": 3.75,
            "h": 1.15,
            "kind": "wc_dual_adult",
            "kicker": "PISO 2 · BAÑO HOMBRES",
            "name": "Baño Hombres",
            "short": "Baño Hombres",
            "tone": "core",
            "yes": "Lavamanos junto a la puerta, orinal y sanitario en cabina al fondo.",
            "no": "",
            "ops": "",
            "area": "4,3 m²",
            "dims": "3,75 × 1,15 m"
          },
          {
            "id": "f2-aseo",
            "x": 10.5,
            "y": 6.6,
            "w": 1.5,
            "h": 4,
            "kind": "donation_store",
            "kicker": "PISO 2 · ZONA PRIVADA",
            "name": "Cuarto de Aseo + Bodega",
            "short": "Aseo + Bodega",
            "tone": "core",
            "yes": "Poceta, implementos de aseo y estantes de bodega (donaciones y papelería).",
            "no": "Solo personal: se entra desde el pasillo privado.",
            "ops": "",
            "area": "6,0 m²",
            "dims": "1,50 × 4,00 m"
          },
          {
            "id": "f2-priv",
            "x": 5.25,
            "y": 10.6,
            "w": 6.75,
            "h": 1.2,
            "kind": "corridor",
            "kicker": "PISO 2 · ZONA PRIVADA",
            "name": "Pasillo Privado de las Oficinas",
            "short": "Pasillo Privado",
            "tone": "core",
            "yes": "Puerta con lector (solo personal) al final del corredor. Reparte a la dirección, la coordinación y el aseo.",
            "no": "Los estudiantes no pasan por aquí.",
            "ops": "",
            "area": "8,1 m²",
            "dims": "6,75 × 1,20 m"
          },
          {
            "id": "f2-coord",
            "x": 5.25,
            "y": 11.8,
            "w": 3.35,
            "h": 3.2,
            "kind": "office_unit",
            "kicker": "PISO 2 FRENTE · ZONA PRIVADA",
            "name": "Oficina de la Dirección y Alianzas",
            "short": "Of. Dirección",
            "yes": "Escritorio, 2 sillas de visita y mesa pequeña de reuniones para 4. Ventana a la calle.",
            "no": "",
            "ops": "",
            "area": "10,7 m²",
            "dims": "3,35 × 3,20 m"
          },
          {
            "id": "f2-psico",
            "x": 8.6,
            "y": 11.8,
            "w": 3.4,
            "h": 3.2,
            "kind": "mini_cowork",
            "kicker": "PISO 2 FRENTE · ZONA PRIVADA",
            "name": "Coordinación del Piso + Primer Empleo",
            "short": "Coordinación",
            "yes": "2 puestos de trabajo (coordinador del piso y asesora de Primer Empleo) y archivo con llave. Ventana a la calle.",
            "no": "",
            "ops": "",
            "area": "10,9 m²",
            "dims": "3,40 × 3,20 m"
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
        "title": "Prototipo Local Bar La Guarida — Gastrobar de Día + Rumba Jue–Sáb (13 Espacios · 140 m² · 47 Puestos · Aforo ≤ 85)",
        "sub": "V15 con 2 formatos: de domingo a miércoles todo el día y de jueves a sábado hasta las 9 p.m. es gastrobar de tardeo para todo público (tapas frías, bebidas sin alcohol y cerveza; menores solo con un adulto y nunca se les vende licor) · Jueves a sábado desde las 9 p.m.: solo mayores de 18, se guardan las 2 mesas de 4 del centro y queda una pista de ≈ 13 m² frente a la cabina DJ hasta el cierre · Cocineta fría sin estufa al final de la barra · 47 puestos sentados de día y 39 con la pista abierta · 2 salidas de emergencia en las esquinas de la fachada (NSR-10 K.3.15)",
        "botSub": "BANCAS DEL VENTANAL IZQ. (6 PUESTOS)  |  ESCLUSA ACÚSTICA 8,4 m² (PUERTAS NO ALINEADAS)  |  BANCAS DEL VENTANAL DER. (6 PUESTOS)",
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
          ],
          [
            0,
            9.3,
            2.2,
            9.3
          ],
          [
            2.2,
            9.3,
            2.2,
            11.2
          ],
          [
            0,
            11.2,
            2.2,
            11.2
          ]
        ],
        "doors": [
          [
            5,
            14,
            "h"
          ],
          [
            3.95,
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
          ],
          [
            0.6,
            14,
            "h"
          ],
          [
            9.4,
            14,
            "h"
          ],
          [
            1,
            9.3,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "b-barra",
            "x": 0,
            "y": 2.5,
            "w": 3.2,
            "h": 6.8,
            "kind": "bar_counter",
            "kicker": "BARRA BAVARIA + CONTROL POS",
            "name": "Barra Principal 6,0 m (8 Butacos con Espaldar y Reposapiés)",
            "short": "BARRA · 8 BUTACOS",
            "area": "21,8 m²",
            "dims": "3,20 × 6,80 m",
            "yes": "Barra a 1,05 m de alto en granito negro con borde redondeado y frente de ladrillo; torres de barril y enfriadores en comodato, conexión directa al Keg Room. Barra de 6,0 m con 8 butacos a 0,80 m entre centros (nadie queda codo con codo): asiento tapizado de 42 cm a 0,75 m de alto, espaldar curvo hasta la mitad de la espalda, aro reposapiés en el butaco y tubo de latón corrido al pie de la barra a 20 cm del piso. Ganchos para bolso y chaqueta bajo la barra cada 0,75 m y tomas USB escondidas. Tira LED 2200K bajo el mesón y 2 cámaras cenitales sobre caja y servido.",
            "no": "Sin butacos sin espaldar ni de metal sin cojín; sin circulación de clientes detrás de la barra.",
            "ops": "Inventario por pesaje diario, jiggers obligatorios y POS con PIN para anulaciones. Agua gratis en jarra a quien la pida. Bebidas sin alcohol en la carta todo el día: limonadas, sodas italianas, cócteles sin alcohol, cerveza 0,0, gaseosas y jugos."
          },
          {
            "id": "b-coc",
            "kind": "kitchen_home",
            "tone": "core",
            "kicker": "LOCAL BAR · SOLO PERSONAL",
            "short": "COCINETA FRÍA",
            "name": "Cocineta Fría de Tapas (Sin Estufa ni Campana)",
            "yes": "Mesón de acero inoxidable en L con nevera bajo mesón, cortadora de embutidos, tablas de picar por color, hornito eléctrico de convección para gratinar nachos, lavaplatos de 2 pozos y lavamanos aparte con pedal. Entra solo el personal desde el paso detrás de la barra; los platos salen por la barra.",
            "no": "Sin estufa de gas ni freidora: así no se necesita campana industrial ni ducto a la cubierta. Sin clientes adentro.",
            "ops": "Carta fría: tablas de quesos, de salami y jamón, aceitunas, pan con tomate, nachos gratinados y paquetes de snacks. Requiere concepto sanitario (Res. 2674/2013) y personal con curso de manipulación de alimentos.",
            "x": 0,
            "y": 9.3,
            "w": 2.2,
            "h": 1.9,
            "area": "4,2 m²",
            "dims": "2,20 × 1,90 m"
          },
          {
            "id": "b-paso",
            "kind": "corridor",
            "tone": "core",
            "kicker": "LOCAL BAR · CIRCULACIÓN",
            "short": "PASO 1,00 m",
            "name": "Paso a la Salida de Emergencia Izquierda",
            "yes": "Paso libre de 1,00 m entre la cocineta y el reservado lounge que lleva del salón a las bancas del ventanal y a la salida de emergencia de la esquina izquierda.",
            "no": "Nunca se usa para guardar canecas, sillas ni la mesa del DJ.",
            "ops": "Señalización de salida iluminada y luz de emergencia.",
            "x": 2.2,
            "y": 9.3,
            "w": 1,
            "h": 1.9,
            "area": "1,9 m²",
            "dims": "1,00 × 1,90 m"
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
            "name": "Keg Room (Barriles + CO₂) + Bodega de Licor + Clóset de Mobiliario",
            "short": "Keg Room Bavaria",
            "area": "8,0 m²",
            "dims": "3,20 × 2,50 m",
            "yes": "Detrás de la barra con puerta y llave maestra del bartender: barriles y cilindros de CO₂ con recorrido corto a las torres, bodega de licor y clóset de 1,20 × 0,60 m para las 2 mesas abatibles y las 8 sillas apilables del modo rumba.",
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
            "name": "Salón Principal — 3 Reservados + 2 Mesas de 4 · Pista Jue–Sáb desde 9 p.m.",
            "short": "SALÓN · 20 PUESTOS",
            "area": "38,8 m²",
            "dims": "6,80 × 5,70 m",
            "yes": "20 puestos, todos a mesa de 75 cm. Contra el muro derecho, 3 reservados con banca tapizada de 1,40 m (2 en la banca + 2 sillas al frente); en el centro, 2 mesas de 4 de 0,80 × 0,80 m. Pasillo libre de 1,70 m junto a la barra hacia los baños, y 1,00 m frente a los baños sin mesas. Sillas tapizadas: asiento a 45 cm, 45 × 45 cm, espuma D30 de 8 cm, espaldar curvo hasta 80 cm con apoyo lumbar e inclinación de 100–105°, en cuero sintético microperforado que no suda. Mesas de madera maciza con pedestal central pesado y niveladores: no cojean ni golpean rodillas. 1 TV 85\" + 4 TVs 60\" a 2,40 m, visibles desde todas las mesas sin girar la silla más de 45°.",
            "no": "Sin mesas altas de 1,05 m ni sillas metálicas con cojín delgado; sin mesas a menos de 1,00 m de la puerta de un baño. Las 2 mesas del centro no se venden después de las 8 p.m. de jueves a sábado, para no levantar a nadie.",
            "ops": "Modo rumba (jue–sáb, 9 p.m.): las 2 mesas de 4 (tablero abatible) y sus 8 sillas apilables se guardan en el clóset del Keg Room y queda una pista de ≈ 13 m² frente a la cabina DJ, más el pasillo de 1,70 m. Los 3 reservados siguen para quien quiera sentarse. Acceso directo a los 3 baños sin cruzar detrás de la barra."
          },
          {
            "id": "b-bancas",
            "x": 3.2,
            "y": 8.2,
            "w": 4.8,
            "h": 3,
            "kind": "bar_booths",
            "kicker": "GRUPOS & BOTELLAS",
            "name": "Zona Lounge — Reservado en U para 7 (Zona de Volumen Bajo)",
            "short": "RESERVADO LOUNGE",
            "area": "14,4 m²",
            "dims": "4,80 × 3,00 m",
            "yes": "Reservado en U de 3,00 × 1,60 m para 7 personas contra el muro de la esclusa, con mesa de 1,80 × 0,75 m de pedestal central. Banca de asiento a 45 cm, fondo de 52 cm, espaldar capitoné de 1,00 m de alto inclinado 105–110°, espuma D30 de 10 cm en el asiento y D25 en el espaldar, en cuero sintético verde botella (#233B2E). Delante queda un pasillo de 1,40 m que une la entrada con el salón. Parlantes de esta zona a menor volumen (zona DSP propia) para conversar sin gritar.",
            "no": "Ninguna banca frente a la puerta interior de la esclusa (estaba sobre ella en V14); sin mesas livianas inestables.",
            "ops": "Se reserva para grupos y cumpleaños con consumo mínimo por botella."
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
            "short": "CABINA DJ",
            "area": "6,0 m²",
            "dims": "2,00 × 3,00 m",
            "yes": "Consola DJ de 0,60 m de fondo contra el muro derecho, con antepecho bajo y monitores mirando hacia el salón, nunca hacia el reservado ni hacia el ventanal. Tomas XLR y energía empotradas en piso, tapa abatible de madera y acero y control DMX. Queda un paso libre de 1,00 m entre el reservado lounge y la cabina hacia la salida de emergencia derecha.",
            "no": "Sin cables expuestos; no bloquea la puerta del baño ni el paso de 1,00 m hacia la salida de emergencia.",
            "ops": "Domingo a miércoles: cerrada, solo música ambiental de tardeo. Jueves a sábado: música de fondo hasta las 9 p.m.; desde las 9 p.m., DJ en vivo, subwoofers de la pista encendidos y escena de luces rumba hasta el cierre."
          },
          {
            "id": "b-lounge-izq",
            "x": 0,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "kicker": "ÁREA GANADA AL REDUCIR ESCLUSA (+9,8 m²)",
            "name": "Bancas del Ventanal Izquierdo (6 Puestos)",
            "short": "BANCAS VENTANAL",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "Banca tapizada de 2,20 m contra el ventanal acústico con 2 mesas de 75 cm y 2 sillas al frente: 6 puestos cómodos con vista a la calle. Queda un paso libre de 1,30 m hacia la salida de emergencia de la esquina.",
            "no": "El ventanal permanece cerrado desde las 9 p.m. para cumplir la Res. 0627 de 2006. La puerta de emergencia no se bloquea con mesas ni se cierra con llave en horario de atención.",
            "ops": "Puerta de emergencia de 0,90 m con barra antipánico que abre hacia afuera, señalizada e iluminada (NSR-10 K.3.15)."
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
            "yes": "Vestíbulo acústico de 8,4 m² con doble puerta y sello perimetral, acceso plano y punto de control de aforo. La puerta de la calle va al centro y la interior se corre a la izquierda, junto a la punta de la barra: el sonido no sale en línea recta a la calle y quien entra llega directo a la barra. Perchero para chaquetas y sombrillas.",
            "no": "No dejar ambas puertas abiertas en simultáneo con música después de las 9 p.m.",
            "ops": "Hasta las 9 p.m. entra todo público (menores solo con un adulto; pulsera para los mayores de 18 que pidan licor). Jueves a sábado desde las 9 p.m.: solo mayores de 18 con cédula revisada por el host, y aforo ≤ 85 contado en la esclusa (NSR-10 Tabla K.3.4-1). Mitiga la fuga de sonido (Res. 0627/2006)."
          },
          {
            "id": "b-lounge-der",
            "x": 6.5,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "kicker": "ÁREA GANADA AL REDUCIR ESCLUSA (+9,8 m²)",
            "name": "Bancas del Ventanal Derecho (6 Puestos)",
            "short": "BANCAS VENTANAL",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "Banca tapizada de 2,20 m contra el ventanal acústico con 2 mesas de 75 cm y 2 sillas al frente: 6 puestos para parejas y grupos pequeños. Paso libre de 1,30 m hacia la salida de emergencia de la esquina.",
            "no": "Sin parlantes apuntando hacia el vidrio frontal. La puerta de emergencia no se bloquea con mesas ni se cierra con llave en horario de atención.",
            "ops": "Puerta de emergencia de 0,90 m con barra antipánico que abre hacia afuera, señalizada e iluminada (NSR-10 K.3.15)."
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
            "yes": "2,10 m de ancho: 2 orinales antivandálicos con divisor de acero, 1 cabina con fluxómetro y gancho, lavamanos en concreto con pulsador temporizado y sifón central.",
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
            "yes": "2,90 m de ancho: 2 cabinas reforzadas de 0,90 × 1,40 m con gancho para bolso y repisa para el trago, lavamanos doble con pulsador, espejo retroiluminado de cuerpo entero y luz cálida que favorece. Junto con el baño accesible (mixto) las mujeres tienen 3 sanitarios, para no hacer fila larga.",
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
    "hM": 13,
    "topLabel": "PATIO POSTERIOR 12,00 × 3,90 m (aislamiento obligatorio · luz y ventilación de alcobas · tanque y equipos)",
    "botLabel": "FACHADA · LOTE 12,00 × 20,40 m (245 m²) · ANTEJARDÍN 3,5 m SIN PARQUEAR",
    "levels": {
      "1": {
        "title": "Nivel 1 · La Guarida Café + Entrada con Control + Paso Propio de Motos y Bicis + Garaje de 4 Carros (12 Espacios)",
        "sub": "4 puertas a la calle, cada una con su uso: La Guarida Café (puerta propia, sin conexión con el edificio) · entrada peatonal con citófono de pantalla, buzones y casilleros · paso de motos y bicicletas de 1,10 m con su propia reja, separado del garaje por un muro (nunca pasan junto a los carros) · garaje de 5,50 m con 2 plataformas de foso para 4 carros · Atrás: cuarto de 2 motos y 8 bicicletas, 6 depósitos, basuras y bombas · Todo el piso está construido",
        "botSub": "3,50 m CAFÉ  |  1,90 m ENTRADA PEATONAL  |  1,10 m MOTOS Y BICIS  |  5,50 m GARAJE 4 CARROS",
        "walls": [
          [
            0,
            4.6,
            5.4,
            4.6
          ],
          [
            4.3,
            0,
            4.3,
            4.6
          ],
          [
            5.4,
            0,
            5.4,
            13
          ],
          [
            5.4,
            2.6,
            12,
            2.6
          ],
          [
            6.5,
            2.6,
            6.5,
            13
          ],
          [
            6.5,
            7,
            12,
            7
          ],
          [
            0,
            6,
            5.4,
            6
          ],
          [
            3.5,
            6,
            3.5,
            13
          ],
          [
            0,
            8.4,
            3.5,
            8.4
          ],
          [
            1.75,
            6,
            1.75,
            8.4
          ],
          [
            3.5,
            11.2,
            5.4,
            11.2
          ]
        ],
        "doors": [
          [
            1.75,
            13,
            "h"
          ],
          [
            0.85,
            8.4,
            "h"
          ],
          [
            2.6,
            8.4,
            "h"
          ],
          [
            4.45,
            13,
            "h"
          ],
          [
            4.45,
            11.2,
            "h"
          ],
          [
            4.45,
            6,
            "h"
          ],
          [
            1.25,
            4.6,
            "h"
          ],
          [
            3.4,
            4.6,
            "h"
          ],
          [
            4.85,
            4.6,
            "h"
          ],
          [
            5.4,
            5.3,
            "v"
          ],
          [
            5.95,
            13,
            "h"
          ],
          [
            5.95,
            2.6,
            "h"
          ],
          [
            6.5,
            4.8,
            "v"
          ],
          [
            6.5,
            12.55,
            "v"
          ]
        ],
        "zones": [
          {
            "id": "r1-cafe",
            "x": 0,
            "y": 8.4,
            "w": 3.5,
            "h": 4.6,
            "kind": "cafeto",
            "kicker": "NIVEL 1 · LOCAL A LA CALLE",
            "name": "La Guarida Café · Salón y Barra (Puerta Propia a la Calle)",
            "short": "LA GUARIDA CAFÉ",
            "area": "16,1 m²",
            "dims": "3,50 × 4,60 m",
            "yes": "Barra de espresso con vitrina, 8 puestos (barra a la ventana + 2 mesas) y 2 mesas afuera en el antejardín; puerta de vidrio propia a la calle. Con baño y trastienda propios, el local completo mide 24,5 m².",
            "no": "Sin puerta hacia el lobby ni el garaje: los clientes nunca entran al edificio. Sin cocina de gas, frituras ni licor nocturno (olores y ruido bajo los apartamentos).",
            "ops": "Operación propia o arriendo a tercero (≈ $2,5M/mes). Verificar en SINUPOT que el predio permita comercio en primer piso."
          },
          {
            "id": "r1-cafe-b",
            "x": 0,
            "y": 6,
            "w": 1.75,
            "h": 2.4,
            "kind": "wc_pmr",
            "tone": "core",
            "kicker": "NIVEL 1 · CAFÉ",
            "name": "Baño Accesible del Café",
            "short": "BAÑO CAFÉ",
            "area": "4,2 m²",
            "dims": "1,75 × 2,40 m",
            "yes": "Inodoro, lavamanos y barras de apoyo, giro de silla de 1,50 m, puerta corrediza o que abre hacia afuera. Sirve a clientes y empleados.",
            "no": "No se comparte con el edificio.",
            "ops": "Ventilación mecánica al patio."
          },
          {
            "id": "r1-cafe-t",
            "x": 1.75,
            "y": 6,
            "w": 1.75,
            "h": 2.4,
            "kind": "storage",
            "tone": "core",
            "kicker": "NIVEL 1 · CAFÉ",
            "name": "Trastienda del Café (Insumos + Lavado)",
            "short": "TRASTIENDA",
            "area": "4,2 m²",
            "dims": "1,75 × 2,40 m",
            "yes": "Poceta, nevera vertical, estantería de insumos y casillero del personal.",
            "no": "Sin salida al hall del ascensor: la basura del café sale por la calle en el horario de recolección.",
            "ops": "Res. 2674/2013 (manipulación de alimentos)."
          },
          {
            "id": "r1-calle",
            "x": 3.5,
            "y": 11.2,
            "w": 1.9,
            "h": 1.8,
            "kind": "lobby",
            "kicker": "NIVEL 1 · PRIMERA PUERTA",
            "name": "Vestíbulo de Entrada · Citófono con Pantalla, Buzones y Casilleros",
            "short": "VESTÍBULO",
            "area": "3,4 m²",
            "dims": "1,90 × 1,80 m",
            "yes": "Pantalla táctil de videoportero: el visitante toca el apartamento, suena en el monitor de arriba y en el celular, y le abren sin bajar. Buzones para los 6 apartamentos y casilleros inteligentes para paquetes (Rappi, mensajería).",
            "no": "Desde aquí no se pasa sin llavero ni autorización: mensajeros y domiciliarios se quedan en esta zona.",
            "ops": "La puerta de la calle abre con llavero, clave o desde el apartamento; queda grabada por cámara."
          },
          {
            "id": "r1-lobby",
            "x": 3.5,
            "y": 6,
            "w": 1.9,
            "h": 5.2,
            "kind": "lobby",
            "kicker": "NIVEL 1 · SEGUNDA PUERTA",
            "name": "Lobby de Vivienda (Solo Residentes y Visitas Autorizadas)",
            "short": "LOBBY",
            "area": "9,9 m²",
            "dims": "1,90 × 5,20 m",
            "yes": "Segunda puerta con lector de llavero o reconocimiento facial. Banca, espejo, iluminación cálida y cámara.",
            "no": "Sin recepción ni portero fijo: no hace falta para 6 apartamentos y te ahorra la nómina.",
            "ops": "Monitoreo remoto 24/7 de cámaras y puertas (≈ $1,2M/mes)."
          },
          {
            "id": "r1-vest",
            "x": 0,
            "y": 4.6,
            "w": 5.4,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · CIRCULACIÓN",
            "name": "Hall del Ascensor (Lobby ↔ Escalera ↔ Basuras ↔ Paso de Servicio)",
            "short": "HALL ASC.",
            "area": "7,6 m²",
            "dims": "5,40 × 1,40 m",
            "yes": "Une el lobby con el ascensor, la escalera, el cuarto de basuras y la puerta al paso de servicio (garaje, depósitos y motos).",
            "no": "Sin conexión con el café.",
            "ops": "La puerta al paso de servicio abre solo con llavero."
          },
          {
            "id": "r1-core",
            "x": 0,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NIVEL 1 · PUNTO FIJO",
            "name": "Escalera U Cerrada 2,50 m + Ascensor 4 Paradas",
            "short": "ESC. + ASC.",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera en U de 2 tramos de 1,20 m con descanso, cerrada y con puerta cortafuego; ascensor sin cuarto de máquinas (MRL) para 6 personas, cabina 1,10 × 1,40 m apta silla de ruedas. ",
            "no": "La escalera no se usa como bodega ni se deja abierta al garaje; ningún equipo dentro del foso.",
            "ops": "El ascensor solo marca el piso de cada llavero o tarjeta. Mantenimiento ≈ $0,7M/mes."
          },
          {
            "id": "r1-bas",
            "x": 4.3,
            "y": 0,
            "w": 1.1,
            "h": 4.6,
            "kind": "trash",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIOS",
            "name": "Cuarto de Basuras + Medidores",
            "short": "BASURAS",
            "area": "5,1 m²",
            "dims": "1,10 × 4,60 m",
            "yes": "4 canecas de reciclaje en fila y, encima, los medidores de luz y agua de los 6 apartamentos y el café; ventila al patio.",
            "no": "Sin depósito de muebles ni trasteos.",
            "ops": "Los días de recolección las canecas salen por el paso de servicio y su reja a la calle, sin pasar por el lobby ni por el garaje."
          },
          {
            "id": "r1-garaje",
            "x": 6.5,
            "y": 7,
            "w": 5.5,
            "h": 6,
            "kind": "garage",
            "kicker": "NIVEL 1 · GARAJE CUBIERTO (SOLO CARROS)",
            "name": "Garaje: 2 Plataformas de Foso (4 Carros, Ninguno Bloquea a Otro)",
            "short": "GARAJE 4",
            "area": "33,0 m²",
            "dims": "5,50 × 6,00 m",
            "yes": "Dos plataformas de foso de 2,60 m de ancho, cada una con 2 bandejas: la de arriba a nivel de la calle y la de abajo en un foso de ≈ 2 m. Para sacar el carro de abajo se gira la llave del tablero, el marco sube ≈ 2 m (el de arriba sube con él, quieto) y el de abajo sale. Plataforma izquierda: 301 arriba y 302 abajo. Derecha: tus 2 carros. Portón motorizado de 4,80 m con control y cámara de placas; la entrada de carros cruza el antejardín.",
            "no": "Aquí solo entran carros: motos y bicicletas tienen su propio paso con muro de por medio. Carros de hasta 1,90 m de ancho sin espejos (compactos y SUV medianos). No se parquea en el antejardín.",
            "ops": "Entre los 2 carros quedan ≈ 0,75 m para abrir puertas. Costo ≈ $200M–$270M con el foso; mantenimiento ≈ $0,3M/mes. Necesita ≈ 3,50 m de altura libre y foso con desagüe y bomba. Cotizar con 2 proveedores."
          },
          {
            "id": "r1-paso",
            "x": 5.4,
            "y": 2.6,
            "w": 1.1,
            "h": 10.4,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 1 · PASO DE SERVICIO",
            "name": "Paso de Motos, Bicicletas y Servicio (Reja Propia a la Calle)",
            "short": "PASO",
            "area": "11,4 m²",
            "dims": "1,10 × 10,40 m",
            "yes": "Pasillo de 1,10 m con reja propia a la calle que abre con llavero: las motos entran empujadas con el motor apagado y las bicicletas rodando hasta su cuarto al fondo, sin cruzar el garaje. También lo usan los residentes para ir del ascensor al garaje y a los depósitos, y salen por aquí las canecas.",
            "no": "Muro completo hacia el garaje: ninguna moto ni bicicleta pasa junto a los carros. Sin parquear nada en el pasillo.",
            "ops": "Piso antideslizante, luz con sensor y cámara."
          },
          {
            "id": "r1-dep",
            "x": 6.5,
            "y": 2.6,
            "w": 5.5,
            "h": 4.4,
            "kind": "storage",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIOS",
            "name": "6 Depósitos + Cuarto de Bombas",
            "short": "DEPÓSITOS",
            "area": "24,2 m²",
            "dims": "5,50 × 4,40 m",
            "yes": "Un depósito con llave por unidad (≈ 3,3 m² c/u: 3 apartaestudios, 2 apartamentos y tu casa) y el cuarto de bombas del agua.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r1-bici",
            "x": 5.4,
            "y": 0,
            "w": 6.6,
            "h": 2.6,
            "kind": "bikes_motos",
            "tone": "core",
            "kicker": "NIVEL 1 · SERVICIOS",
            "name": "Cuarto de 2 Motos + 8 Bicicletas (al Fondo del Paso)",
            "short": "MOTOS + BICIS",
            "area": "17,2 m²",
            "dims": "6,60 × 2,60 m",
            "yes": "8 bicicletas colgadas en el muro del patio y 2 cupos de moto de 1,0 × 2,0 m al fondo, con pasillo de 1,40 m por delante para maniobrar. Sirve sobre todo a los apartaestudios, que no tienen carro.",
            "no": "Sin gasolina guardada ni carga de baterías sin tomacorriente protegido.",
            "ops": "Ventila al patio."
          }
        ]
      },
      "2": {
        "title": "Nivel 2 · 3 Apartaestudios en Arriendo (11 Espacios)",
        "sub": "Para una persona o pareja, arriendo ≈ $1,6M–$1,7M sin parqueadero · 201 y 202 (≈ 40 m²) a la calle; 203 (≈ 44 m²) al patio · Cada uno con cocineta, baño con ducha y un espacio de estar-dormir con ventana grande · Lavadora en la cocineta",
        "botSub": "6,00 m APARTAESTUDIO 201  |  6,00 m APARTAESTUDIO 202  ·  APARTAESTUDIO 203 AL PATIO",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            4.3,
            0,
            4.3,
            4.6
          ],
          [
            0,
            6.4,
            12,
            6.4
          ],
          [
            7,
            4.6,
            7,
            6.4
          ],
          [
            10,
            4.6,
            10,
            6.4
          ],
          [
            6,
            6.4,
            6,
            13
          ],
          [
            2,
            6.4,
            2,
            8.6
          ],
          [
            10,
            6.4,
            10,
            8.6
          ],
          [
            0,
            8.6,
            2,
            8.6
          ],
          [
            10,
            8.6,
            12,
            8.6
          ]
        ],
        "doors": [
          [
            1.25,
            4.6,
            "h"
          ],
          [
            3.4,
            4.6,
            "h"
          ],
          [
            4.8,
            6.4,
            "h"
          ],
          [
            6.5,
            6.4,
            "h"
          ],
          [
            7,
            5.5,
            "v"
          ],
          [
            2,
            8.05,
            "v"
          ],
          [
            10,
            8.05,
            "v"
          ],
          [
            11,
            4.6,
            "h"
          ],
          [
            8.5,
            4.6,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "r2-core",
            "x": 0,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NIVEL 2 · PUNTO FIJO",
            "name": "Escalera U Cerrada 2,50 m + Ascensor 4 Paradas",
            "short": "ESC. + ASC.",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera en U de 2 tramos de 1,20 m con descanso, cerrada y con puerta cortafuego; ascensor sin cuarto de máquinas (MRL) para 6 personas, cabina 1,10 × 1,40 m apta silla de ruedas. ",
            "no": "La escalera no se usa como bodega ni se deja abierta al garaje; ningún equipo dentro del foso.",
            "ops": "El ascensor solo marca el piso de cada llavero o tarjeta. Mantenimiento ≈ $0,7M/mes."
          },
          {
            "id": "r2-hall",
            "x": 0,
            "y": 4.6,
            "w": 7,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 2 · ZONA COMÚN",
            "name": "Hall del Piso (Ascensor, Escalera y 3 Puertas)",
            "short": "HALL",
            "area": "12,6 m²",
            "dims": "7,00 × 1,80 m",
            "yes": "Llegan el ascensor y la escalera; desde aquí entra cada apartaestudio por su puerta de seguridad con cerradura digital.",
            "no": "Sin muebles ni materas que estorben la evacuación.",
            "ops": "Luz con sensor y cámara en el monitoreo remoto."
          },
          {
            "id": "r2-a-coc",
            "x": 2,
            "y": 6.4,
            "w": 4,
            "h": 2.2,
            "kind": "kitchen_home",
            "kicker": "NIVEL 2 · APARTAESTUDIO 201 (≈ 40 m²)",
            "name": "Apartaestudio 201 · Entrada + Cocineta",
            "short": "COCINETA",
            "area": "8,8 m²",
            "dims": "4,00 × 2,20 m",
            "yes": "Se entra por aquí. Mesón de 2,2 m con lavaplatos, 2 puestos de inducción, horno microondas, nevera bajo mesón y lavadora-secadora; abierta al estar.",
            "no": "Sin gas.",
            "ops": "Arriendo ≈ $1,6M/mes, sin parqueadero."
          },
          {
            "id": "r2-a-bano",
            "x": 0,
            "y": 6.4,
            "w": 2,
            "h": 2.2,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 2 · APARTAESTUDIO 201",
            "name": "Apartaestudio 201 · Baño",
            "short": "BAÑO",
            "area": "4,4 m²",
            "dims": "2,00 × 2,20 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r2-a-estar",
            "x": 0,
            "y": 8.6,
            "w": 6,
            "h": 4.4,
            "kind": "apt_studio",
            "kicker": "NIVEL 2 · APARTAESTUDIO 201",
            "name": "Apartaestudio 201 · Estar-Dormir (Ventana a la Calle)",
            "short": "ESTAR-DORMIR",
            "area": "26,4 m²",
            "dims": "6,00 × 4,40 m",
            "yes": "Cama doble y clóset de 2 m de un lado; sofá, mesa para 2 y escritorio del otro, con ventana de 6 m a la calle.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r2-b-coc",
            "x": 6,
            "y": 6.4,
            "w": 4,
            "h": 2.2,
            "kind": "kitchen_home",
            "kicker": "NIVEL 2 · APARTAESTUDIO 202 (≈ 40 m²)",
            "name": "Apartaestudio 202 · Entrada + Cocineta",
            "short": "COCINETA",
            "area": "8,8 m²",
            "dims": "4,00 × 2,20 m",
            "yes": "Se entra por aquí. Mesón de 2,9 m con lavaplatos, 2 puestos de inducción, horno microondas, nevera bajo mesón y lavadora-secadora; abierta al estar.",
            "no": "Sin gas.",
            "ops": "Arriendo ≈ $1,6M/mes, sin parqueadero."
          },
          {
            "id": "r2-b-bano",
            "x": 10,
            "y": 6.4,
            "w": 2,
            "h": 2.2,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 2 · APARTAESTUDIO 202",
            "name": "Apartaestudio 202 · Baño",
            "short": "BAÑO",
            "area": "4,4 m²",
            "dims": "2,00 × 2,20 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r2-b-estar",
            "x": 6,
            "y": 8.6,
            "w": 6,
            "h": 4.4,
            "kind": "apt_studio",
            "kicker": "NIVEL 2 · APARTAESTUDIO 202",
            "name": "Apartaestudio 202 · Estar-Dormir (Ventana a la Calle)",
            "short": "ESTAR-DORMIR",
            "area": "26,4 m²",
            "dims": "6,00 × 4,40 m",
            "yes": "Cama doble y clóset de 2 m de un lado; sofá, mesa para 2 y escritorio del otro, con ventana de 6 m a la calle.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r2-c-coc",
            "x": 7,
            "y": 4.6,
            "w": 3,
            "h": 1.8,
            "kind": "kitchen_home",
            "kicker": "NIVEL 2 · APARTAESTUDIO 203 (≈ 44 m²)",
            "name": "Apartaestudio 203 · Entrada + Cocineta",
            "short": "COCINETA",
            "area": "5,4 m²",
            "dims": "3,00 × 1,80 m",
            "yes": "Se entra por aquí. Mesón de 2,0 m contra el muro con lavaplatos, 2 puestos de inducción, nevera bajo mesón y lavadora-secadora.",
            "no": "Sin gas.",
            "ops": "Arriendo ≈ $1,7M/mes, sin parqueadero (es el más silencioso)."
          },
          {
            "id": "r2-c-bano",
            "x": 10,
            "y": 4.6,
            "w": 2,
            "h": 1.8,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 2 · APARTAESTUDIO 203",
            "name": "Apartaestudio 203 · Baño",
            "short": "BAÑO",
            "area": "3,6 m²",
            "dims": "2,00 × 1,80 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire. Se entra desde el estar-dormir.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r2-c-estar",
            "x": 4.3,
            "y": 0,
            "w": 7.7,
            "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 2 · APARTAESTUDIO 203",
            "name": "Apartaestudio 203 · Estar-Dormir (Ventanal al Patio)",
            "short": "ESTAR-DORMIR",
            "area": "35,4 m²",
            "dims": "7,70 × 4,60 m",
            "yes": "Cama doble, clóset, sofá, mesa para 2 y escritorio, con ventanal de 7,7 m al patio verde: el más silencioso del edificio.",
            "no": "—",
            "ops": "—"
          }
        ]
      },
      "3": {
        "title": "Nivel 3 · 2 Apartamentos de 2 Habitaciones en Arriendo con Parqueadero (14 Espacios)",
        "sub": "Apto 301 (≈ 59 m²) adelante, versión de lujo: cocina blanco mate y nogal con barra de cuarzo, sala-comedor que se une al estudio por una corrediza de vidrio de 2,40 m (6,10 m de frente a la calle), alcoba principal con cabecero iluminado y clóset de nogal, y baño con ducha a ras · Apto 302 (≈ 69 m²) atrás y a la derecha: cocina con barra, sala al patio, 1 alcoba al patio y 1 a la calle · Cada uno con 1 baño, todas las alcobas con ventana y 1 parqueadero propio",
        "botSub": "3,20 m SALA + 2,90 m ESTUDIO 301  |  2,90 m ALCOBA 301  |  3,00 m ALCOBA 302  ·  SALA Y ALCOBA 302 AL PATIO",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            4.3,
            0,
            4.3,
            6.4
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            0,
            6.4,
            12,
            6.4
          ],
          [
            10,
            4.6,
            10,
            6.4
          ],
          [
            3.2,
            6.4,
            3.2,
            9.6
          ],
          [
            3.2,
            12,
            3.2,
            13
          ],
          [
            3.2,
            8.4,
            9,
            8.4
          ],
          [
            6.1,
            8.4,
            6.1,
            13
          ],
          [
            7,
            6.4,
            7,
            8.4
          ],
          [
            9,
            6.4,
            9,
            13
          ]
        ],
        "doors": [
          [
            1.25,
            4.6,
            "h"
          ],
          [
            3.4,
            4.6,
            "h"
          ],
          [
            2.65,
            6.4,
            "h"
          ],
          [
            4.3,
            5.5,
            "v"
          ],
          [
            3.2,
            7.4,
            "v"
          ],
          [
            4.6,
            8.4,
            "h"
          ],
          [
            6.55,
            8.4,
            "h"
          ],
          [
            7,
            7.4,
            "v"
          ],
          [
            5.8,
            4.6,
            "h"
          ],
          [
            7.75,
            4.6,
            "h"
          ],
          [
            10,
            5.5,
            "v"
          ],
          [
            9.5,
            6.4,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "r3-core",
            "x": 0,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NIVEL 3 · PUNTO FIJO",
            "name": "Escalera U Cerrada 2,50 m + Ascensor 4 Paradas",
            "short": "ESC. + ASC.",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera en U de 2 tramos de 1,20 m con descanso, cerrada y con puerta cortafuego; ascensor sin cuarto de máquinas (MRL) para 6 personas, cabina 1,10 × 1,40 m apta silla de ruedas. ",
            "no": "La escalera no se usa como bodega ni se deja abierta al garaje; ningún equipo dentro del foso.",
            "ops": "El ascensor solo marca el piso de cada llavero o tarjeta. Mantenimiento ≈ $0,7M/mes."
          },
          {
            "id": "r3-hall",
            "x": 0,
            "y": 4.6,
            "w": 4.3,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 3 · ZONA COMÚN",
            "name": "Hall del Piso (Ascensor, Escalera y 2 Puertas)",
            "short": "HALL",
            "area": "7,7 m²",
            "dims": "4,30 × 1,80 m",
            "yes": "Llegan el ascensor y la escalera; desde aquí entra cada apartamento por su puerta de seguridad con cerradura digital.",
            "no": "Sin muebles ni materas que estorben la evacuación.",
            "ops": "Luz con sensor y cámara en el monitoreo remoto."
          },
          {
            "id": "r3-a-coc",
            "x": 0,
            "y": 6.4,
            "w": 3.2,
            "h": 2.2,
            "kind": "kitchen_home",
            "kicker": "NIVEL 3 · APTO 301 (≈ 59 m²) · VERSIÓN DE LUJO",
            "name": "Apto 301 · Cocina Abierta con Barra (Entrada del Apartamento)",
            "short": "COCINA",
            "area": "7,0 m²",
            "dims": "3,20 × 2,20 m",
            "yes": "Se entra al apartamento por aquí. Cocina en L con muebles blanco mate sin manijas y torre de nogal, mesón y salpicadero de cuarzo blanco veteado, luz LED bajo las alacenas, estufa de inducción, horno empotrado, nevera panelada y alacenas hasta el techo. El mesón sigue como barra de desayuno para 2 con butacos tapizados en verde salvia, abierta a la sala.",
            "no": "Sin gas pesado; extractor con ducto a cubierta.",
            "ops": "Arriendo del apartamento completo ≈ $2,6M/mes con su parqueadero."
          },
          {
            "id": "r3-a-sala",
            "x": 0,
            "y": 8.6,
            "w": 3.2,
            "h": 4.4,
            "kind": "apt_social",
            "kicker": "NIVEL 3 · APTO 301",
            "name": "Apto 301 · Sala-Comedor Ampliable (Ventanal a la Calle)",
            "short": "SALA 301",
            "area": "14,1 m²",
            "dims": "3,20 × 4,40 m",
            "yes": "Comedor redondo de madera para 4 bajo una lámpara colgante de latón, y sala con sofá de lino, mesa de centro de piedra y butaca de lectura frente al ventanal de piso a techo con perfil negro. Con la corrediza de vidrio abierta, la sala se une al estudio y queda de 6,10 m de frente a la calle. Piso de roble claro en espiga, cielo raso con luz lineal cálida oculta y cortinas de lino.",
            "no": "Sin tapetes sueltos en el paso de la cocina a la sala: el tapete va fijo bajo la sala.",
            "ops": "—"
          },
          {
            "id": "r3-a-pas",
            "x": 3.2,
            "y": 6.4,
            "w": 3.8,
            "h": 2,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 3 · APTO 301",
            "name": "Apto 301 · Pasillo de Alcobas + Zona de Ropas",
            "short": "PASILLO",
            "area": "7,6 m²",
            "dims": "3,80 × 2,00 m",
            "yes": "Une la sala con el estudio, la alcoba principal y el baño. Clóset de lavadora-secadora apilada con puertas de nogal, piso de roble en espiga y luz de piso con sensor para la noche.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r3-a-bano",
            "x": 7,
            "y": 6.4,
            "w": 2,
            "h": 2,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 3 · APTO 301",
            "name": "Apto 301 · Baño con Ducha a Ras",
            "short": "BAÑO",
            "area": "4,0 m²",
            "dims": "2,00 × 2,00 m",
            "yes": "Ducha a ras de piso sin escalón al fondo, con vidrio fijo de perfil negro, rejilla lineal, ducha de techo y de mano, nicho iluminado y barra de apoyo. Mueble de lavamanos flotante de nogal con espejo redondo iluminado y sanitario suspendido. Porcelanato antideslizante tipo piedra y una pared en azulejo verde salvia.",
            "no": "Sin escalón ni puerta batiente en la ducha, para entrar sin tropezar.",
            "ops": "Extractor con sensor de humedad."
          },
          {
            "id": "r3-a-alc1",
            "x": 3.2,
            "y": 8.4,
            "w": 2.9,
            "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 3 · APTO 301",
            "name": "Apto 301 · Estudio / Alcoba de Huéspedes (Corrediza de Vidrio a la Sala)",
            "short": "ESTUDIO",
            "area": "13,3 m²",
            "dims": "2,90 × 4,60 m",
            "yes": "Sofá cama tapizado, escritorio de nogal contra la ventana con repisas flotantes y clóset. Hacia la sala tiene una puerta corrediza de vidrio de 2,40 m con perfil negro y cortina: abierta amplía la sala, cerrada es una alcoba con su puerta al pasillo y su ventana a la calle.",
            "no": "Sigue siendo una alcoba con ventana: el apartamento conserva sus 2 habitaciones para la venta.",
            "ops": "—"
          },
          {
            "id": "r3-a-alc2",
            "x": 6.1,
            "y": 8.4,
            "w": 2.9,
            "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 3 · APTO 301",
            "name": "Apto 301 · Alcoba Principal (Calle)",
            "short": "ALC. PRINCIPAL",
            "area": "13,3 m²",
            "dims": "2,90 × 4,60 m",
            "yes": "Cama queen con cabecero alto tapizado en lino contra el muro izquierdo y luz LED cálida detrás; mesas de noche flotantes de nogal con lámparas colgantes de vidrio ámbar. Clóset de piso a techo de 1,60 m en nogal sin manijas, a la derecha al entrar. Butaca de lectura junto al ventanal de piso a techo con cortina blackout y visillo; vidrio acústico. Queda un paso libre de 0,90 m al lado de la cama.",
            "no": "Sin mesas de noche de esquinas filosas ni tapetes que se doblen: tapete grande de lana bajo la cama.",
            "ops": "—"
          },
          {
            "id": "r3-b-pas",
            "x": 4.3,
            "y": 4.6,
            "w": 5.7,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 3 · APTO 302 (≈ 69 m²)",
            "name": "Apto 302 · Recibidor y Pasillo",
            "short": "RECIBIDOR",
            "area": "10,3 m²",
            "dims": "5,70 × 1,80 m",
            "yes": "Entrada del apartamento desde el hall; reparte a la sala, las 2 alcobas y el baño. Clóset de abrigos y de lavadora-secadora.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r3-b-bano",
            "x": 10,
            "y": 4.6,
            "w": 2,
            "h": 1.8,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 3 · APTO 302",
            "name": "Apto 302 · Baño",
            "short": "BAÑO",
            "area": "3,6 m²",
            "dims": "2,00 × 1,80 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r3-b-alc1",
            "x": 4.3,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 3 · APTO 302",
            "name": "Apto 302 · Alcoba 1 (Patio)",
            "short": "ALCOBA 1",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Cama doble, clóset y ventana al patio: la alcoba más silenciosa del piso.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r3-b-coc",
            "x": 7.3,
            "y": 2.6,
            "w": 4.7,
            "h": 2,
            "kind": "kitchen_home",
            "kicker": "NIVEL 3 · APTO 302",
            "name": "Apto 302 · Cocina con Barra (Abierta a la Sala)",
            "short": "COCINA",
            "area": "9,4 m²",
            "dims": "4,70 × 2,00 m",
            "yes": "Se entra desde el recibidor. Mesón de 3,0 m contra el muro del recibidor con lavaplatos, estufa de inducción y horno, nevera al final y barra para 3 hacia la sala.",
            "no": "Sin gas pesado; extractor con ducto a cubierta.",
            "ops": "Arriendo del apartamento completo ≈ $2,8M/mes con su parqueadero."
          },
          {
            "id": "r3-b-sala",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 2.6,
            "kind": "apt_social",
            "kicker": "NIVEL 3 · APTO 302",
            "name": "Apto 302 · Sala-Comedor (Ventanal al Patio)",
            "short": "SALA 302",
            "area": "12,2 m²",
            "dims": "4,70 × 2,60 m",
            "yes": "Sala y comedor para 4 con ventanal de 4,7 m al patio verde: el lado más silencioso.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r3-b-alc2",
            "x": 9,
            "y": 6.4,
            "w": 3,
            "h": 6.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 3 · APTO 302",
            "name": "Apto 302 · Alcoba 2 (Calle)",
            "short": "ALCOBA 2",
            "area": "19,8 m²",
            "dims": "3,00 × 6,60 m",
            "yes": "Alcoba amplia a la calle con clóset y escritorio; se llega por el pasillo del 302.",
            "no": "—",
            "ops": "—"
          }
        ]
      },
      "4": {
        "title": "Nivel 4 · Tu Casa: Suite Principal con Vestier y Baño + 2 Alcobas + Terraza (13 Espacios)",
        "sub": "≈ 138 m² cubiertos + 17,5 m² de terraza · Recibidor privado (el ascensor abre en tu casa) → zona social con cocina de isla, comedor para 6 y sala que abre a la terraza · Ala privada cerrada con puerta: suite principal al patio con vestier de paso y baño con doble lavamanos y ducha de 1,20 m; alcoba 2 a la calle y alcoba 3 / estudio al patio con baño compartido · Pisos de madera, ventanería de piso a techo y techo de 2,70 m · 2 parqueaderos tuyos",
        "botSub": "7,30 m TERRAZA + COCINA + SALA-COMEDOR  |  4,70 m ALCOBA 2  ·  SUITE PRINCIPAL Y ALCOBA 3 AL PATIO",
        "walls": [
          [
            0,
            4.6,
            12,
            4.6
          ],
          [
            4.3,
            0,
            4.3,
            4.6
          ],
          [
            7.3,
            0,
            7.3,
            4.6
          ],
          [
            4.3,
            4.6,
            4.3,
            6.2
          ],
          [
            4.3,
            6.2,
            7.3,
            6.2
          ],
          [
            7.3,
            4.6,
            7.3,
            13
          ],
          [
            8.5,
            4.6,
            8.5,
            10.2
          ],
          [
            8.5,
            6.6,
            12,
            6.6
          ],
          [
            8.5,
            8.6,
            12,
            8.6
          ],
          [
            7.3,
            10.2,
            12,
            10.2
          ],
          [
            0,
            10.6,
            7.3,
            10.6
          ]
        ],
        "doors": [
          [
            1.25,
            4.6,
            "h"
          ],
          [
            3.4,
            4.6,
            "h"
          ],
          [
            4.3,
            5.4,
            "v"
          ],
          [
            5.8,
            4.6,
            "h"
          ],
          [
            7.3,
            5.4,
            "v"
          ],
          [
            7.9,
            4.6,
            "h"
          ],
          [
            10.25,
            4.6,
            "h"
          ],
          [
            10.25,
            6.6,
            "h"
          ],
          [
            8.5,
            9.4,
            "v"
          ],
          [
            7.9,
            10.2,
            "h"
          ],
          [
            3.9,
            10.6,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "r4-core",
            "x": 0,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core_stairs",
            "tone": "core",
            "kicker": "NIVEL 4 · PUNTO FIJO",
            "name": "Escalera + Ascensor (llave exclusiva de tu piso)",
            "short": "ESC. + ASC.",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera en U de 2 tramos de 1,20 m con descanso, cerrada y con puerta cortafuego; ascensor sin cuarto de máquinas (MRL) para 6 personas, cabina 1,10 × 1,40 m apta silla de ruedas. ",
            "no": "La escalera no se usa como bodega ni se deja abierta al garaje; ningún equipo dentro del foso.",
            "ops": "El ascensor solo marca el piso de cada llavero o tarjeta. Mantenimiento ≈ $0,7M/mes."
          },
          {
            "id": "r4-hall",
            "x": 0,
            "y": 4.6,
            "w": 4.3,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · TU CASA",
            "name": "Recibidor Privado (el Ascensor Abre Directo a tu Casa)",
            "short": "RECIBIDOR",
            "area": "6,9 m²",
            "dims": "4,30 × 1,60 m",
            "yes": "El ascensor solo llega aquí con tu llavero. Mueble de llaves, banca y clóset de abrigos; abre de frente a la cocina y la sala.",
            "no": "Sin acceso de inquilinos ni visitas sin tu autorización.",
            "ops": "La escalera sigue a la cubierta solo para mantenimiento."
          },
          {
            "id": "r4-coc",
            "x": 0,
            "y": 6.2,
            "w": 3,
            "h": 4.4,
            "kind": "kitchen_home",
            "kicker": "NIVEL 4 · TU CASA · ZONA SOCIAL",
            "name": "Cocina Abierta con Isla",
            "short": "COCINA",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "Mesón en L de cuarzo con nevera de 2 puertas, horno empotrado, estufa de inducción de 4 puestos y lavaplatos; isla de 2,0 × 0,9 m con 3 butacos mirando a la sala.",
            "no": "Sin gas; campana con salida a cubierta.",
            "ops": "Ropas: lavadora-secadora en columna dentro del mueble."
          },
          {
            "id": "r4-sala",
            "x": 3,
            "y": 6.2,
            "w": 4.3,
            "h": 4.4,
            "kind": "penthouse_social",
            "kicker": "NIVEL 4 · TU CASA · ZONA SOCIAL",
            "name": "Sala-Comedor (Abre a la Terraza)",
            "short": "SALA-COMEDOR",
            "area": "18,9 m²",
            "dims": "4,30 × 4,40 m",
            "yes": "Comedor para 6 junto a la cocina y sala mirando a la terraza, con puerta-ventana corrediza de piso a techo. Cocina, comedor y sala suman 32 m² en un solo espacio.",
            "no": "—",
            "ops": "La luz entra por la terraza."
          },
          {
            "id": "r4-terr",
            "x": 0,
            "y": 10.6,
            "w": 7.3,
            "h": 2.4,
            "kind": "rooftop_terrace",
            "kicker": "NIVEL 4 · TU CASA",
            "name": "Terraza Privada (BBQ, Pérgola y Jardinera)",
            "short": "TERRAZA",
            "area": "17,5 m²",
            "dims": "7,30 × 2,40 m",
            "yes": "Terraza de 17,5 m² al frente con baranda de vidrio, jardinera, BBQ eléctrico, comedor exterior y pérgola de madera.",
            "no": "Sin parlantes después de las 10 p.m. (vecinos).",
            "ops": "Opcional: terraza grande en la cubierta (≈ 100 m²) con escalera interna, +$120M–$180M."
          },
          {
            "id": "r4-pas",
            "x": 4.3,
            "y": 4.6,
            "w": 3,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · TU CASA · ALA PRIVADA",
            "name": "Hall del Ala Privada (con Puerta)",
            "short": "HALL ALCOBAS",
            "area": "4,8 m²",
            "dims": "3,00 × 1,60 m",
            "yes": "Una puerta separa la zona social del ala de alcobas; da a la alcoba 3 y al pasillo de la suite.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r4-alc3",
            "x": 4.3,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "apt_studio",
            "kicker": "NIVEL 4 · TU CASA · ALA PRIVADA",
            "name": "Alcoba 3 / Estudio (al Patio)",
            "short": "ALCOBA 3",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Cama doble, clóset de 2,2 m y escritorio junto a la ventana al patio; sirve de oficina en casa.",
            "no": "—",
            "ops": "Usa el baño 2 del pasillo."
          },
          {
            "id": "r4-pasi",
            "x": 7.3,
            "y": 4.6,
            "w": 1.2,
            "h": 5.6,
            "kind": "corridor",
            "tone": "core",
            "kicker": "NIVEL 4 · TU CASA · ALA PRIVADA",
            "name": "Pasillo Privado (Suite, Baño 2 y Alcoba 2)",
            "short": "PASILLO",
            "area": "6,7 m²",
            "dims": "1,20 × 5,60 m",
            "yes": "Reparte a la suite principal, al baño 2 y a la alcoba 2; luz indirecta en el cielo raso.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r4-ppal",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 4.6,
            "kind": "penthouse_master",
            "kicker": "NIVEL 4 · TU CASA · SUITE PRINCIPAL",
            "name": "Suite Principal (al Patio, la Alcoba más Silenciosa)",
            "short": "SUITE",
            "area": "21,6 m²",
            "dims": "4,70 × 4,60 m",
            "yes": "Cama king de 1,80 × 2,00 m con mesas de noche, sillón de lectura junto al ventanal de piso a techo al patio y mueble de TV. Desde aquí se pasa al vestier y al baño.",
            "no": "—",
            "ops": "Cortinas blackout y aislamiento acústico en el piso."
          },
          {
            "id": "r4-vest",
            "x": 8.5,
            "y": 4.6,
            "w": 3.5,
            "h": 2,
            "kind": "storage",
            "kicker": "NIVEL 4 · TU CASA · SUITE PRINCIPAL",
            "name": "Vestier de Paso (Suite → Baño)",
            "short": "VESTIER",
            "area": "7,0 m²",
            "dims": "3,50 × 2,00 m",
            "yes": "Clósets abiertos a los dos lados (≈ 4 m lineales de colgar, cajones y zapatero) con luz LED; se pasa por aquí de la alcoba al baño.",
            "no": "—",
            "ops": "—"
          },
          {
            "id": "r4-bano",
            "x": 8.5,
            "y": 6.6,
            "w": 3.5,
            "h": 2,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 4 · TU CASA · SUITE PRINCIPAL",
            "name": "Baño de la Suite (Doble Lavamanos + Ducha de 1,20 m)",
            "short": "BAÑO SUITE",
            "area": "7,0 m²",
            "dims": "3,50 × 2,00 m",
            "yes": "Mueble de doble lavamanos de 1,40 m con espejo iluminado, ducha de piso a techo de 1,20 × 0,90 m con división de vidrio y sanitario aparte.",
            "no": "—",
            "ops": "Extracción mecánica a cubierta."
          },
          {
            "id": "r4-bano2",
            "x": 8.5,
            "y": 8.6,
            "w": 3.5,
            "h": 1.6,
            "kind": "wc_home",
            "tone": "core",
            "kicker": "NIVEL 4 · TU CASA · ALA PRIVADA",
            "name": "Baño 2 (Alcobas 2 y 3 + Visitas)",
            "short": "BAÑO 2",
            "area": "5,6 m²",
            "dims": "3,50 × 1,60 m",
            "yes": "Ducha, sanitario y lavamanos; sirve a las alcobas 2 y 3 y a las visitas.",
            "no": "—",
            "ops": "Extracción mecánica a cubierta."
          },
          {
            "id": "r4-alc2",
            "x": 7.3,
            "y": 10.2,
            "w": 4.7,
            "h": 2.8,
            "kind": "apt_suite",
            "kicker": "NIVEL 4 · TU CASA · ALA PRIVADA",
            "name": "Alcoba 2 (Ventana a la Calle)",
            "short": "ALCOBA 2",
            "area": "13,2 m²",
            "dims": "4,70 × 2,80 m",
            "yes": "Cama queen, clóset de 1,2 m y escritorio, con ventana a la calle junto a la terraza.",
            "no": "—",
            "ops": "Para hijos o visitas que se quedan."
          }
        ]
      }
    }
  }
};
