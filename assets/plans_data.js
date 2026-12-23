// Medidas, muros, puertas y textos de cada espacio.
window.BIM_DATA = {
  "edif": {
    "wM": 12,
    "hM": 11,
    "topLabel": "Patio de atrás, 5 m",
    "botLabel": "Calle",
    "levels": {
      "1": {
        "title": "Piso 1",
        "sub": "La Guarida Café, entrada a las oficinas y garaje.",
        "botSub": "Café 3,70 m, entrada 2,20 m, garaje 6,10 m",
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
            3.7,
            6
          ],
          [
            3.7,
            6,
            3.7,
            11
          ],
          [
            5.9,
            6,
            5.9,
            11
          ],
          [
            5.9,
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
            4.8,
            11,
            "h"
          ],
          [
            1.5,
            6,
            "h"
          ],
          [
            3,
            5.3,
            "v"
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
            "w": 3.7,
            "h": 5,
            "kind": "cafeto",
            "name": "La Guarida Café",
            "short": "La Guarida Café",
            "area": "18,5 m²",
            "dims": "3,70 × 5,00 m",
            "yes": "Barra de 3,20 m en concreto y madera, máquina de espresso, vitrina de pastelería, horno eléctrico, banca verde y cuatro mesitas. Tiene puerta propia a la calle y su baño queda por la trastienda.",
            "no": "Cocina de gas, freidora ni campana, para que no suba el olor a los consultorios.",
            "ops": "Quienes trabajan en el edificio entran por una puerta interna con llavero y tienen 10% de descuento. La evacuación del edificio no pasa por aquí."
          },
          {
            "id": "e1-serv",
            "x": 0,
            "y": 4.6,
            "w": 3,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "name": "Trastienda del café",
            "short": "Trastienda",
            "area": "4,2 m²",
            "dims": "3,00 × 1,40 m",
            "yes": "Pasillo de servicio entre el café, su baño y su cuarto de basuras, con 1,50 m de giro frente al baño.",
            "no": "Alimentos guardados. Los insumos van en la barra (Res. 2674 de 2013).",
            "ops": ""
          },
          {
            "id": "e1-bano",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 4.6,
            "kind": "wc_pmr_corp",
            "tone": "core",
            "name": "Baño accesible del café",
            "short": "Baño café",
            "area": "8,1 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "Giro libre de 1,50 m para silla de ruedas, puerta de 0,95 m que abre hacia afuera, barras de apoyo, cambiador y ventilación al patio.",
            "no": "",
            "ops": "Es solo para clientes del café: nadie sube a los baños de los otros pisos."
          },
          {
            "id": "e1-bas",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 4.6,
            "kind": "trash_store",
            "tone": "core",
            "name": "Basuras y aseo del café",
            "short": "Aseo café",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Poceta, piso lavable con sifón y puerta al patio de atrás.",
            "no": "",
            "ops": "Es solo del café. Las bolsas salen antes de abrir o al cerrar. El edificio tiene su propio cuarto junto al garaje."
          },
          {
            "id": "e1-rec",
            "x": 3.7,
            "y": 6,
            "w": 2.2,
            "h": 5,
            "kind": "reception",
            "name": "Entrada y recepción",
            "short": "Recepción",
            "area": "11,0 m²",
            "dims": "2,20 × 5,00 m",
            "yes": "Puerta de vidrio de piso a techo, piso de travertino, muro de nogal con el directorio en latón, mesón curvo de piedra oscura y dos torniquetes que se abren solos si suena la alarma.",
            "no": "Motos, bicicletas ni clientes del café.",
            "ops": "Una recepcionista de día y una persona más en la puerta cuando abre el rooftop."
          },
          {
            "id": "e1-vest",
            "x": 3,
            "y": 4.6,
            "w": 4.3,
            "h": 1.4,
            "kind": "corridor",
            "name": "Vestíbulo de escalera y ascensor",
            "short": "Vestíbulo",
            "area": "6,0 m²",
            "dims": "4,30 × 1,40 m",
            "yes": "Une la escalera y el ascensor con la salida a la calle, en línea recta. A la derecha hay una puerta cortafuego que viene del garaje.",
            "no": "Muebles ni cajas: es la ruta de evacuación.",
            "ops": "Señales que brillan en la oscuridad y luces de emergencia."
          },
          {
            "id": "e1-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "name": "Escalera y ascensor",
            "short": "Escalera y ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera cerrada de 2,50 × 4,60 m con tramos de 1,20 m y descanso al fondo. El ascensor mide 1,80 m y tiene los ductos detrás.",
            "no": "",
            "ops": "Es la salida de emergencia de los pisos 2 a 5 y la puerta abre en el sentido de la salida. Falta confirmar con el diseñador de incendios si la norma pide presurizarla."
          },
          {
            "id": "e1-garaje",
            "x": 5.9,
            "y": 6,
            "w": 6.1,
            "h": 5,
            "kind": "garage_2bay",
            "name": "Garaje para dos carros",
            "short": "Garaje",
            "area": "30,5 m²",
            "dims": "6,10 × 5,00 m",
            "yes": "Dos cupos lado a lado. El de la izquierda es accesible y mide 3,70 × 5,00 m, con una franja libre de 1,20 m. El de la derecha mide 2,40 × 5,00 m y le cabe una camioneta. Portón negro perforado y techo a 2,90 m.",
            "no": "Elevadores de carros. Ningún carro queda tapado por otro.",
            "ops": "De aquí se llega al ascensor sin salir a la calle."
          },
          {
            "id": "e1-vest-gar",
            "x": 7.3,
            "y": 4.6,
            "w": 4.7,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "name": "Paso del garaje al ascensor",
            "short": "Paso",
            "area": "6,6 m²",
            "dims": "4,70 × 1,40 m",
            "yes": "Une el garaje con el ascensor, las basuras, las motos y las bicicletas.",
            "no": "Carros parqueados en la franja de paso.",
            "ops": "Por aquí entran y salen basuras y proveedores del rooftop, nunca por la entrada ni por el café."
          },
          {
            "id": "e1-resid",
            "x": 7.3,
            "y": 2.4,
            "w": 1.7,
            "h": 2.2,
            "kind": "trash_store",
            "tone": "core",
            "name": "Basuras del edificio y residuos de los consultorios",
            "short": "Basuras",
            "yes": "Dos espacios con llave: uno para reciclables y basura común, y otro aparte para los residuos de los consultorios. Piso lavable, agua y extractor.",
            "no": "",
            "ops": "Las bolsas bajan en ascensor fuera del horario de atención y salen por el garaje. Las del rooftop, el domingo por la mañana.",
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
            "name": "Puesto de dos motos",
            "short": "Motos",
            "yes": "Dos cupos de 1,00 × 2,50 m. Cada moto entra y sale derecho por la franja del garaje, sin mover la otra ni ningún carro.",
            "no": "Motos prendidas adentro: entran empujadas.",
            "ops": "Aquí queda también el cargador para carro eléctrico.",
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
            "name": "Cuarto de ocho bicicletas",
            "short": "Bicicletas",
            "yes": "Ocho ganchos contra el muro del patio y 1,20 m libres para descolgar las bicicletas. Tiene ventana y puerta al patio técnico.",
            "no": "",
            "ops": "No hay duchas en este piso; hay una en el baño del piso 4.",
            "area": "11,3 m²",
            "dims": "4,70 × 2,40 m"
          }
        ]
      },
      "2": {
        "title": "Piso 2",
        "sub": "Cuatro consultorios con ventana, sala de espera y dos baños.",
        "botSub": "Tres consultorios a la calle",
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
            "name": "Recepción y sala de espera",
            "short": "Recepción y espera",
            "area": "28,8 m²",
            "dims": "12,00 × 2,40 m",
            "yes": "Mesón junto al ascensor, siete sillas lavables y 1,50 m libres para silla de ruedas o camilla. Carro de paro y pantalla de turnos.",
            "no": "Telas, tapetes ni vidrios transparentes hacia los consultorios.",
            "ops": "De aquí se entra a los cuatro consultorios, los dos baños y el cuarto de aseo."
          },
          {
            "id": "e2-c1",
            "x": 0,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_201",
            "name": "Consultorio 201, medicina estética",
            "short": "Consultorio 201",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle, zona para conversar separada de la zona de examen, camilla eléctrica, nevera con control de temperatura y lavamanos manos libres.",
            "no": "Sueroterapia sin indicación médica: el Ministerio de Salud ha advertido sobre su uso estético.",
            "ops": "Se habilita como consulta externa."
          },
          {
            "id": "e2-c2",
            "x": 4,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_spec",
            "name": "Consultorio 202, especialistas",
            "short": "Consultorio 202",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle, escritorio, camilla, zona de examen separada y lavamanos manos libres.",
            "no": "Procedimientos menores: exigen habilitar una sala aparte.",
            "ops": "Se arrienda por mes, por mañanas o por tardes."
          },
          {
            "id": "e2-c3",
            "x": 8,
            "y": 7,
            "w": 4,
            "h": 4,
            "kind": "consult_std",
            "name": "Consultorio 203, listo para arrendar",
            "short": "Consultorio 203",
            "area": "16,0 m²",
            "dims": "4,00 × 4,00 m",
            "yes": "16 m² con ventana a la calle, escritorio, camilla, zona de examen separada, lavamanos con sensor e internet propio.",
            "no": "",
            "ops": "Queda listo para que un médico llegue y empiece a atender."
          },
          {
            "id": "e2-c4",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "consult_func",
            "name": "Consultorio 204, nutrición o psicología",
            "short": "Consultorio 204",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "13,8 m² con ventana al patio, escritorio, camilla, zona de examen separada y lavamanos manos libres.",
            "no": "Esterilización adentro: se usa material desechable o se contrata afuera.",
            "ops": "Es el más silencioso del piso."
          },
          {
            "id": "e2-bpmr",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 4.6,
            "kind": "wc_pmr_clinic",
            "tone": "core",
            "name": "Baño accesible de mujeres",
            "short": "Mujeres",
            "area": "8,0 m²",
            "dims": "1,75 × 4,60 m",
            "yes": "Giro libre de 1,50 m, puerta hacia afuera, barras de apoyo, lavamanos con sensor y botón de llamado.",
            "no": "Traperos ni residuos.",
            "ops": "Lo comparten pacientes y personal."
          },
          {
            "id": "e2-pgir",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 4.6,
            "kind": "pgirasa",
            "tone": "core",
            "name": "Aseo y residuos",
            "short": "Aseo",
            "area": "5,8 m²",
            "dims": "1,25 × 4,60 m",
            "yes": "Poceta adelante y, al fondo, canecas por color y recipiente para agujas. Piso lavable y ventilación al patio.",
            "no": "",
            "ops": "Al terminar la consulta, las bolsas bajan cerradas al cuarto del piso 1 y de ahí las recoge un gestor autorizado."
          },
          {
            "id": "e2-bh",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_pmr_clinic",
            "tone": "core",
            "name": "Baño accesible de hombres",
            "short": "Hombres",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "1,55 m libres, puerta hacia afuera, barras de apoyo, lavamanos con sensor y botón de llamado.",
            "no": "Traperos ni residuos.",
            "ops": ""
          },
          {
            "id": "e2-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "name": "Escalera y ascensor",
            "short": "Escalera y ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "El ascensor abre a la sala de espera. La puerta de la escalera siempre deja salir.",
            "no": "Visitas de noche: fuera de horario el ascensor solo para aquí con llavero.",
            "ops": ""
          }
        ]
      },
      "3": {
        "title": "Piso 3",
        "sub": "Coworking, sala de juntas y cuatro cabinas.",
        "botSub": "Ventanal del coworking",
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
            "name": "Coworking, 24 puestos",
            "short": "Coworking",
            "area": "62,7 m²",
            "dims": "9,80 × 6,40 m",
            "yes": "Cuatro mesas largas de seis puestos con tomas y red, 24 sillas ergonómicas, dos ventanales a la calle (7 m en total), café, 16 casilleros e impresora.",
            "no": "Mesas con dueño. Al final del día no se deja nada encima.",
            "ops": "Atiende entre 45 y 55 personas que van y vienen. No conviene pasar de 24 puestos."
          },
          {
            "id": "e3-sala",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "boardroom_p3",
            "name": "Sala de juntas, 6 a 8 personas",
            "short": "Sala de juntas",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Mesa para seis y un mesón lateral para dos más, ventana al patio, televisor de 75 pulgadas y buen aislamiento de ruido.",
            "no": "Doble pantalla.",
            "ops": "Se reserva por una o dos horas y se abre con código. Si nadie llega en 15 minutos, se libera."
          },
          {
            "id": "e3-lob",
            "x": 9.8,
            "y": 4.6,
            "w": 2.2,
            "h": 1.4,
            "kind": "corridor",
            "name": "Antesala de la sala de juntas",
            "short": "Antesala",
            "area": "3,1 m²",
            "dims": "2,20 × 1,40 m",
            "yes": "Deja espacio para que la puerta de la sala abra sin golpear una cabina. Pantalla de reservas al lado.",
            "no": "Muebles.",
            "ops": ""
          },
          {
            "id": "e3-pods",
            "x": 9.8,
            "y": 6,
            "w": 2.2,
            "h": 2.4,
            "kind": "zoom_pods",
            "name": "Dos cabinas para videollamadas",
            "short": "Videollamadas",
            "area": "5,3 m²",
            "dims": "2 × (2,20 × 1,20 m)",
            "yes": "Dos cabinas para una persona, con vidrio doble, repisa, luz de frente y extractor silencioso.",
            "no": "Puestos fijos.",
            "ops": "Fabricar aquí las cuatro cabinas del piso cuesta entre $22M y $28M; importadas pasan de $75M."
          },
          {
            "id": "e3-pc",
            "x": 9.8,
            "y": 8.4,
            "w": 2.2,
            "h": 2.6,
            "kind": "pc_cubicles",
            "name": "Dos cabinas con computador",
            "short": "Cabinas con PC",
            "area": "5,7 m²",
            "dims": "2 × (2,20 × 1,30 m)",
            "yes": "Dos cabinas con ventana, escritorio, monitor de 27 pulgadas y silla ergonómica.",
            "no": "Usuarios fijos.",
            "ops": "Se abren con el código de la reserva. Las horas extra se cobran aparte."
          },
          {
            "id": "e3-bpmr",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_women_corp",
            "tone": "core",
            "name": "Baño accesible",
            "short": "Accesible",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "Giro libre de 1,50 m, puerta de 0,95 m, barras de apoyo y ventilación al patio.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e3-bh",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_men_corp",
            "tone": "core",
            "name": "Baño de hombres",
            "short": "Hombres",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "Sanitario al fondo y orinal con sensor. El lavamanos está en el antebaño.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e3-bm",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_women_corp",
            "tone": "core",
            "name": "Baño de mujeres",
            "short": "Mujeres",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "Lavamanos y espejo a la entrada, y dos cabinas con puerta de piso a techo.",
            "no": "",
            "ops": "Con los otros baños hay cuatro sanitarios y un orinal para unas 40 personas. La norma pide uno por cada 15."
          },
          {
            "id": "e3-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "name": "Antebaño",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Dos lavamanos y espejo. La fila se hace aquí y no en el pasillo.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e3-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "name": "Escalera y ascensor",
            "short": "Escalera y ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Se entra con llavero. La puerta de la escalera siempre deja salir y de noche no deja volver a entrar.",
            "no": "Visitas de noche.",
            "ops": ""
          }
        ]
      },
      "4": {
        "title": "Piso 4",
        "sub": "Tres oficinas para arrendar, la nuestra y una sala grande.",
        "botSub": "Cuatro oficinas a la calle",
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
            "name": "Oficina 401",
            "short": "Oficina 401",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta con código, un escritorio principal y tres puestos, mueble con llave y red propia.",
            "no": "",
            "ops": "Se arrienda con todo incluido. El muro con la oficina de al lado se puede quitar para unirlas."
          },
          {
            "id": "e4-of2",
            "x": 3,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "office_unit",
            "name": "Oficina 402",
            "short": "Oficina 402",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta con código, un escritorio principal y tres puestos, mueble con llave y red propia.",
            "no": "",
            "ops": "Se arrienda con todo incluido. El muro con la oficina de al lado se puede quitar para unirlas."
          },
          {
            "id": "e4-of3",
            "x": 6,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "office_unit",
            "name": "Oficina 403",
            "short": "Oficina 403",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "13,2 m² con ventanal a la calle, puerta con código, un escritorio principal y tres puestos, mueble con llave y red propia.",
            "no": "",
            "ops": "Se arrienda con todo incluido y contrato flexible."
          },
          {
            "id": "e4-hq",
            "x": 9,
            "y": 6.6,
            "w": 3,
            "h": 4.4,
            "kind": "hq_office",
            "name": "Nuestra oficina",
            "short": "Nuestra oficina",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "Ventana de piso a techo a la calle, puerta con huella, escritorio de nogal, dos puestos de trabajo y archivo con caja fuerte.",
            "no": "Entrada de inquilinos ni visitantes sin autorización.",
            "ops": "Desde aquí se manejan el café, los consultorios, la fundación y los bares."
          },
          {
            "id": "e4-corr",
            "x": 0,
            "y": 4.6,
            "w": 12,
            "h": 2,
            "kind": "corridor",
            "tone": "core",
            "name": "Pasillo y sala de espera",
            "short": "Pasillo",
            "area": "24,0 m²",
            "dims": "12,00 × 2,00 m",
            "yes": "Hall de 2 m con dos sillones y agua. Reparte a las oficinas, la sala, los baños y la escalera.",
            "no": "",
            "ops": "Nadie cruza una oficina para llegar a otra."
          },
          {
            "id": "e4-sala",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 4.6,
            "kind": "boardroom",
            "name": "Sala grande, 10 a 12 personas",
            "short": "Sala grande",
            "area": "21,6 m²",
            "dims": "4,70 × 4,60 m",
            "yes": "21,6 m² con ventana al patio, mesa ovalada para 10 a 12 personas, pantalla de 85 pulgadas o proyector, cámara que sigue la voz y micrófonos en el techo. Con apoyo caben 14.",
            "no": "Cables sueltos ni doble pantalla.",
            "ops": "Viene en los planes de empresa. A otros se les alquila entre $150.000 y $190.000 la hora."
          },
          {
            "id": "e4-bh",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_exec_shower",
            "tone": "core",
            "name": "Baño accesible con ducha",
            "short": "Con ducha",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "Giro libre de 1,50 m, barras de apoyo y ducha a ras de piso con vidrio.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e4-bm",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_women_corp",
            "tone": "core",
            "name": "Baño de visitas",
            "short": "Visitas",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "Sanitario con sensor. El lavamanos está en el antebaño.",
            "no": "",
            "ops": "Para visitantes de la sala y las oficinas."
          },
          {
            "id": "e4-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "name": "Antebaño",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Dos lavamanos y espejo. La fila se hace aquí y no en el pasillo.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e4-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "name": "Escalera y ascensor",
            "short": "Escalera y ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Se entra con llavero. La puerta de la escalera siempre deja salir y de noche no deja volver a entrar.",
            "no": "Visitas de noche.",
            "ops": ""
          }
        ]
      },
      "5": {
        "title": "Piso 5",
        "sub": "La Guarida Rooftop. Máximo 75 personas.",
        "botSub": "Jardinera y vidrio de 2,10 m",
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
            "name": "Pérgola con fogata",
            "short": "Pérgola",
            "area": "30,0 m²",
            "dims": "6,00 × 5,00 m",
            "yes": "Pérgola fija con techo transparente, sofás de exterior a 42 o 45 cm de alto, fogata de bioetanol, calentadores y mantas. En Bogotá hace entre 8 y 12 grados de noche y sin calor la gente se va temprano.",
            "no": "Gas ni llama bajo la pérgola sin visto bueno de Bomberos. Tampoco sillas altas junto al borde.",
            "ops": "De día es para los miembros. De jueves a sábado, de 4:30 a 11:30 p.m., es La Guarida Rooftop. Las otras noches y los domingos se alquila para eventos."
          },
          {
            "id": "e5-mir",
            "x": 6,
            "y": 6,
            "w": 6,
            "h": 5,
            "kind": "rooftop_deck",
            "name": "Terraza de mesas",
            "short": "Terraza",
            "area": "30,0 m²",
            "dims": "6,00 × 5,00 m",
            "yes": "Mesas de 75 cm y sillas con brazos y cojín. En el borde, jardinera de ladrillo de 1,00 × 0,90 m y vidrio laminado de 2,10 m que corta el viento.",
            "no": "Butacos altos junto al borde ni parlantes hacia los vecinos.",
            "ops": "Máximo 75 personas en toda la terraza, unas 45 sentadas. La norma puede pedir una segunda salida por ser lugar de reunión: hay que validarlo con Bomberos. Si no aceptan una sola escalera, serían 49 personas o una escalera exterior."
          },
          {
            "id": "e5-hall",
            "x": 0,
            "y": 4.6,
            "w": 12,
            "h": 1.4,
            "kind": "corridor",
            "name": "Llegada y frente de la barra",
            "short": "Llegada",
            "area": "16,8 m²",
            "dims": "12,00 × 1,40 m",
            "yes": "Llegan la escalera y el ascensor, y de aquí se pasa a la pérgola, la terraza, la barra y los baños.",
            "no": "Mesas ni cajas frente a la escalera.",
            "ops": "Aquí se cuenta cuánta gente hay."
          },
          {
            "id": "e5-bar",
            "x": 9,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "rooftop_bar",
            "name": "Barra y bodega",
            "short": "Barra y bodega",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Barra de 3 m con torre de cerveza, enfriadores, cámara sobre la caja, bodega con llave y persiana de cierre.",
            "no": "Clientes detrás de la barra. De domingo a miércoles no quedan botellas a la vista.",
            "ops": "El mismo control de inventario de los bares."
          },
          {
            "id": "e5-bano",
            "x": 0,
            "y": 0,
            "w": 1.75,
            "h": 3.4,
            "kind": "wc_vandal",
            "tone": "core",
            "name": "Baño accesible",
            "short": "Accesible",
            "area": "6,0 m²",
            "dims": "1,75 × 3,40 m",
            "yes": "Giro libre de 1,50 m, barras de apoyo, piso antideslizante y sifón.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e5-bh",
            "x": 1.75,
            "y": 0,
            "w": 1.25,
            "h": 3.4,
            "kind": "wc_vandal",
            "tone": "core",
            "name": "Baño de hombres",
            "short": "Hombres",
            "area": "4,3 m²",
            "dims": "1,25 × 3,40 m",
            "yes": "Dos orinales y una cabina al fondo. El lavamanos está en el antebaño.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e5-bm",
            "x": 7.3,
            "y": 0,
            "w": 1.7,
            "h": 4.6,
            "kind": "wc_vandal",
            "tone": "core",
            "name": "Baño de mujeres",
            "short": "Mujeres",
            "area": "7,8 m²",
            "dims": "1,70 × 4,60 m",
            "yes": "Lavamanos y espejo a la entrada, y dos cabinas con gancho para el bolso.",
            "no": "Accesorios que se rompan fácil.",
            "ops": "Con el accesible, las mujeres tienen tres sanitarios y los hombres uno y dos orinales."
          },
          {
            "id": "e5-ante",
            "x": 0,
            "y": 3.4,
            "w": 3,
            "h": 1.2,
            "kind": "corridor",
            "tone": "core",
            "name": "Antebaño",
            "short": "Antebaño",
            "area": "3,6 m²",
            "dims": "3,00 × 1,20 m",
            "yes": "Dos lavamanos y espejo. Se entra solo desde la llegada, no desde la pérgola.",
            "no": "",
            "ops": ""
          },
          {
            "id": "e5-core",
            "x": 3,
            "y": 0,
            "w": 4.3,
            "h": 4.6,
            "kind": "core",
            "tone": "core",
            "name": "Escalera y ascensor",
            "short": "Escalera y ascensor",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "La escalera cerrada llega hasta aquí y es la salida de emergencia. Desde las 5 p.m. los invitados solo pueden marcar los pisos 1 y 5 en el ascensor.",
            "no": "Nada que tape la escalera.",
            "ops": "Falta que el diseñador confirme si hace falta una segunda salida. La alternativa es una escalera metálica en el patio."
          }
        ]
      }
    }
  },
  "fund": {
    "wM": 18,
    "levels": {
      "1": {
        "hM": 23.5,
        "topLabel": "Patio con sombra, 18 × 5 m",
        "botLabel": "Calle, 18 m de frente",
        "title": "La casa completa",
        "sub": "Terapias a la izquierda, aulas a la derecha y servicios en el centro.",
        "botSub": "Garaje, entrada y reja de motos",
        "walls": [
          [
            0,
            5.3,
            5.5,
            5.3
          ],
          [
            5.5,
            0,
            5.5,
            5.3
          ],
          [
            0,
            10.6,
            5.5,
            10.6
          ],
          [
            5.5,
            5.3,
            5.5,
            10.6
          ],
          [
            0,
            13,
            5.5,
            13
          ],
          [
            5.5,
            10.6,
            5.5,
            13
          ],
          [
            0,
            15.4,
            5.5,
            15.4
          ],
          [
            5.5,
            13,
            5.5,
            15.4
          ],
          [
            0,
            16.7,
            5.5,
            16.7
          ],
          [
            5.5,
            15.4,
            5.5,
            16.7
          ],
          [
            5.5,
            16.7,
            5.5,
            18
          ],
          [
            0,
            18,
            5.5,
            18
          ],
          [
            7,
            0,
            7,
            3
          ],
          [
            7,
            3,
            7,
            5.5
          ],
          [
            7,
            5.5,
            7,
            8
          ],
          [
            7,
            8,
            7,
            10.5
          ],
          [
            7,
            10.5,
            7,
            12.3
          ],
          [
            7,
            12.3,
            7,
            14.1
          ],
          [
            7,
            14.1,
            7,
            15.6
          ],
          [
            7,
            15.6,
            7,
            18
          ],
          [
            5.5,
            18,
            7,
            18
          ],
          [
            7,
            3,
            9.5,
            3
          ],
          [
            9.5,
            0,
            9.5,
            3
          ],
          [
            7,
            5.5,
            9.5,
            5.5
          ],
          [
            9.5,
            3,
            9.5,
            5.2
          ],
          [
            9.5,
            5.2,
            9.5,
            5.5
          ],
          [
            7,
            8,
            9.5,
            8
          ],
          [
            9.5,
            5.5,
            9.5,
            8
          ],
          [
            7,
            10.5,
            9.5,
            10.5
          ],
          [
            9.5,
            8,
            9.5,
            10.5
          ],
          [
            7,
            12.3,
            9.5,
            12.3
          ],
          [
            9.5,
            10.5,
            9.5,
            12.3
          ],
          [
            7,
            14.1,
            9.5,
            14.1
          ],
          [
            9.5,
            12.3,
            9.5,
            14.1
          ],
          [
            7,
            15.6,
            9.5,
            15.6
          ],
          [
            9.5,
            14.1,
            9.5,
            15.6
          ],
          [
            9.5,
            15.6,
            9.5,
            18
          ],
          [
            7,
            18,
            9.5,
            18
          ],
          [
            11,
            0,
            11,
            2.6
          ],
          [
            11,
            2.6,
            11,
            5.2
          ],
          [
            9.5,
            5.2,
            11,
            5.2
          ],
          [
            11,
            2.6,
            18,
            2.6
          ],
          [
            11,
            5.2,
            18,
            5.2
          ],
          [
            11,
            5.2,
            11,
            10.2
          ],
          [
            11,
            10.2,
            11,
            14.7
          ],
          [
            11,
            14.7,
            11,
            18
          ],
          [
            9.5,
            18,
            11,
            18
          ],
          [
            11,
            10.2,
            18,
            10.2
          ],
          [
            11,
            14.7,
            18,
            14.7
          ],
          [
            11,
            18,
            15.5,
            18
          ],
          [
            15.5,
            18,
            18,
            18
          ],
          [
            5.5,
            18,
            5.5,
            20.5
          ],
          [
            5.5,
            20.5,
            5.5,
            23.5
          ],
          [
            11,
            18,
            11,
            20.5
          ],
          [
            15.5,
            18,
            15.5,
            20.5
          ],
          [
            15.5,
            20.5,
            15.5,
            23.5
          ]
        ],
        "doors": [
          [
            2.75,
            23.5,
            "h"
          ],
          [
            10.5,
            23.5,
            "h"
          ],
          [
            16.75,
            23.5,
            "h"
          ],
          [
            6.25,
            18,
            "h"
          ],
          [
            10.25,
            18,
            "h"
          ],
          [
            8.25,
            18,
            "h"
          ],
          [
            3.05,
            18,
            "h"
          ],
          [
            5.5,
            2.65,
            "v"
          ],
          [
            5.5,
            7.95,
            "v"
          ],
          [
            5.5,
            11.8,
            "v"
          ],
          [
            5.5,
            14.2,
            "v"
          ],
          [
            5.5,
            16.05,
            "v"
          ],
          [
            5.5,
            17.35,
            "v"
          ],
          [
            7,
            1.5,
            "v"
          ],
          [
            7,
            4.25,
            "v"
          ],
          [
            7,
            6.75,
            "v"
          ],
          [
            9.5,
            9.25,
            "v"
          ],
          [
            9.5,
            11.4,
            "v"
          ],
          [
            9.5,
            13.2,
            "v"
          ],
          [
            9.5,
            14.85,
            "v"
          ],
          [
            11,
            7.7,
            "v"
          ],
          [
            11,
            12.45,
            "v"
          ],
          [
            11,
            16.35,
            "v"
          ],
          [
            10.25,
            5.2,
            "h"
          ],
          [
            11,
            1.3,
            "v"
          ],
          [
            11,
            3.9,
            "v"
          ],
          [
            10.25,
            0,
            "h"
          ],
          [
            2.75,
            0,
            "h"
          ],
          [
            6.25,
            0,
            "h"
          ]
        ],
        "zones": [
          {
            "id": "f1-rehab",
            "x": 0,
            "y": 0,
            "w": 5.5,
            "h": 5.3,
            "kind": "rehab_gym",
            "name": "Rehabilitación de niños",
            "short": "Terapia niños",
            "yes": "Colchonetas, barras paralelas bajas, escalera de marcha, pelotas y espejo. Puerta-ventana al patio con sombra para practicar marcha afuera en las mañanas frescas. La luz entra por el techo, sin calor.",
            "no": "",
            "ops": "El niño siempre va con su acudiente. Aire acondicionado programado por horas (24 °C). Adultos en la mañana; niños en la tarde, después del colegio.",
            "area": "29,2 m²",
            "dims": "5,50 × 5,30 m"
          },
          {
            "id": "f1-rehab-adult",
            "x": 0,
            "y": 5.3,
            "w": 5.5,
            "h": 5.3,
            "kind": "rehab_adult",
            "name": "Rehabilitación de jóvenes y adultos",
            "short": "Terapia adultos",
            "yes": "Barras paralelas de 3 m, 2 camillas, bicicleta estática, mesa de terapia ocupacional y espalderas. Luz natural por el techo y aire acondicionado programado por horas.",
            "no": "",
            "ops": "El depósito de equipos queda al frente, cruzando el corredor.",
            "area": "29,2 m²",
            "dims": "5,50 × 5,30 m"
          },
          {
            "id": "f1-c1",
            "x": 0,
            "y": 10.6,
            "w": 5.5,
            "h": 2.4,
            "kind": "fund_consult",
            "name": "Consultorio de valoración",
            "short": "Valoración",
            "yes": "Escritorio, camilla, lavamanos y báscula. Aquí se valora a cada niño, joven o adulto antes de su plan de terapia.",
            "no": "",
            "ops": "Sin ventana: claraboya, aire acondicionado y renovación de aire. Primera cita gratuita.",
            "area": "13,2 m²",
            "dims": "5,50 × 2,40 m"
          },
          {
            "id": "f1-c2",
            "x": 0,
            "y": 13,
            "w": 5.5,
            "h": 2.4,
            "kind": "fund_consult_psy",
            "name": "Consultorio de psicología y fonoaudiología",
            "short": "Psicología",
            "yes": "Mesa redonda baja para niños, 3 sillas y espejo para terapia de lenguaje.",
            "no": "",
            "ops": "Aislamiento acústico en muros y puerta.",
            "area": "13,2 m²",
            "dims": "5,50 × 2,40 m"
          },
          {
            "id": "f1-aseo",
            "x": 0,
            "y": 15.4,
            "w": 5.5,
            "h": 1.3,
            "kind": "pgirasa",
            "name": "Cuarto de aseo",
            "short": "Aseo",
            "tone": "core",
            "yes": "Poceta con agua, estante de insumos y carro de aseo. Separado del cuarto de residuos, como pide la habilitación.",
            "no": "",
            "ops": "No guarda residuos. Puerta al corredor.",
            "area": "7,2 m²",
            "dims": "5,50 × 1,30 m"
          },
          {
            "id": "f1-res",
            "x": 0,
            "y": 16.7,
            "w": 5.5,
            "h": 1.3,
            "kind": "pgirasa",
            "name": "Cuarto de residuos",
            "short": "Residuos",
            "tone": "core",
            "yes": "Canecas por color y guardián de cortopunzantes, piso y muros lavables, rejilla de ventilación y sifón. Una puerta al corredor (entra el personal) y una puerta corrediza al garaje (sale el gestor).",
            "no": "",
            "ops": "Los residuos no cruzan la sala de espera ni la recepción: salen por el garaje. Recolección por gestor autorizado, con los carros afuera o antes de abrir.",
            "area": "7,2 m²",
            "dims": "5,50 × 1,30 m"
          },
          {
            "id": "f1-corr",
            "x": 5.5,
            "y": 0,
            "w": 1.5,
            "h": 18,
            "kind": "corridor",
            "name": "Corredor de rehabilitación",
            "short": "Paso",
            "tone": "core",
            "yes": "Corredor de 1,50 m libre, con pasamanos a los dos lados y ventiladores de techo, que reparte a las 2 salas, los 2 consultorios, los 2 baños, el depósito, el aseo y los residuos. Al fondo sale al patio con sombra.",
            "no": "Sillas ni equipos en el pasillo.",
            "ops": "Solo se entra por el torniquete de la izquierda.",
            "area": "27,0 m²",
            "dims": "1,50 × 18,00 m"
          },
          {
            "id": "f1-dep",
            "x": 7,
            "y": 0,
            "w": 2.5,
            "h": 3,
            "kind": "donation_store",
            "name": "Depósito de equipos y ayudas",
            "short": "Depósito",
            "tone": "core",
            "yes": "Sillas de ruedas, caminadores y muletas del banco de ayudas, y equipos de terapia.",
            "no": "",
            "ops": "Se entra desde el corredor de rehabilitación.",
            "area": "7,5 m²",
            "dims": "2,50 × 3,00 m"
          },
          {
            "id": "f1-bpmr",
            "x": 7,
            "y": 3,
            "w": 2.5,
            "h": 2.5,
            "kind": "wc_pmr_ped",
            "name": "Baño accesible de mujeres, con cambiador",
            "short": "Mujeres",
            "tone": "core",
            "yes": "Baño accesible con giro de 1,50 m, barras, lavamanos a 0,80 m y un cambiador para niños grandes con discapacidad.",
            "no": "",
            "ops": "Puerta corrediza de 1,00 m al corredor de rehabilitación.",
            "area": "6,3 m²",
            "dims": "2,50 × 2,50 m"
          },
          {
            "id": "f1-bano-h",
            "x": 7,
            "y": 5.5,
            "w": 2.5,
            "h": 2.5,
            "kind": "wc_child",
            "name": "Baño accesible de hombres",
            "short": "Hombres",
            "tone": "core",
            "yes": "Baño accesible con giro de 1,50 m, barras y lavamanos a 0,80 m.",
            "no": "",
            "ops": "Puerta corrediza de 1,00 m al corredor de rehabilitación.",
            "area": "6,3 m²",
            "dims": "2,50 × 2,50 m"
          },
          {
            "id": "f2-bpmr",
            "x": 7,
            "y": 8,
            "w": 2.5,
            "h": 2.5,
            "kind": "wc_pmr_corp",
            "name": "Baño accesible para acompañantes",
            "short": "Accesible",
            "tone": "core",
            "yes": "Giro de 1,50 m, barras y lavamanos a 0,80 m. Lo usa cualquier estudiante o visitante.",
            "no": "",
            "ops": "Puerta corrediza de 1,00 m al corredor de formación.",
            "area": "6,3 m²",
            "dims": "2,50 × 2,50 m"
          },
          {
            "id": "f2-wcm",
            "x": 7,
            "y": 10.5,
            "w": 2.5,
            "h": 1.8,
            "kind": "wc_dual_adult",
            "name": "Baño de mujeres",
            "short": "Mujeres",
            "tone": "core",
            "yes": "Lavamanos junto a la puerta y sanitario en cabina al fondo.",
            "no": "",
            "ops": "",
            "area": "4,5 m²",
            "dims": "2,50 × 1,80 m"
          },
          {
            "id": "f2-wch",
            "x": 7,
            "y": 12.3,
            "w": 2.5,
            "h": 1.8,
            "kind": "wc_dual_adult",
            "name": "Baño de hombres",
            "short": "Hombres",
            "tone": "core",
            "yes": "Lavamanos junto a la puerta, orinal y sanitario en cabina.",
            "no": "",
            "ops": "",
            "area": "4,5 m²",
            "dims": "2,50 × 1,80 m"
          },
          {
            "id": "f2-aseo",
            "x": 7,
            "y": 14.1,
            "w": 2.5,
            "h": 1.5,
            "kind": "donation_store",
            "name": "Aseo y papelería",
            "short": "Aseo",
            "tone": "core",
            "yes": "Poceta, implementos de aseo y estantes de papelería y donaciones.",
            "no": "",
            "ops": "Con llave: solo personal.",
            "area": "3,8 m²",
            "dims": "2,50 × 1,50 m"
          },
          {
            "id": "f1-arch",
            "x": 7,
            "y": 15.6,
            "w": 2.5,
            "h": 2.4,
            "kind": "donation_store",
            "name": "Archivo de historias clínicas",
            "short": "Archivo",
            "tone": "core",
            "yes": "Archivadores con llave para las historias clínicas (Res. 1995/1999), rack de internet, grabador de cámaras y UPS.",
            "no": "",
            "ops": "Puerta con llave detrás de la recepción: no es paso. Lo abre solo el personal de recepción.",
            "area": "6,0 m²",
            "dims": "2,50 × 2,40 m"
          },
          {
            "id": "f2-priv",
            "x": 9.5,
            "y": 0,
            "w": 1.5,
            "h": 5.2,
            "kind": "corridor",
            "name": "Pasillo de las oficinas",
            "short": "Paso",
            "tone": "core",
            "yes": "Puerta con lector (solo personal) al final del corredor de formación. Reparte a la dirección y a la coordinación, y tiene salida propia al patio.",
            "no": "",
            "ops": "Los estudiantes no pasan por aquí.",
            "area": "7,8 m²",
            "dims": "1,50 × 5,20 m"
          },
          {
            "id": "f2-coord",
            "x": 11,
            "y": 0,
            "w": 7,
            "h": 2.6,
            "kind": "office_unit",
            "name": "Oficina de la dirección",
            "short": "Dirección",
            "yes": "Escritorio, 2 sillas de visita y mesa de reuniones para 4. Ventana al patio con sombra.",
            "no": "",
            "ops": "Aire acondicionado programado por horas.",
            "area": "18,2 m²",
            "dims": "7,00 × 2,60 m"
          },
          {
            "id": "f2-psico",
            "x": 11,
            "y": 2.6,
            "w": 7,
            "h": 2.6,
            "kind": "mini_cowork",
            "name": "Coordinación y empleo",
            "short": "Coordinación",
            "yes": "2 puestos de trabajo (coordinador de la sede y asesora de Primer Empleo), archivo con llave y claraboya.",
            "no": "",
            "ops": "",
            "area": "18,2 m²",
            "dims": "7,00 × 2,60 m"
          },
          {
            "id": "f2-corr",
            "x": 9.5,
            "y": 5.2,
            "w": 1.5,
            "h": 12.8,
            "kind": "corridor",
            "name": "Corredor de formación",
            "short": "Paso",
            "tone": "core",
            "yes": "Reparte a las 2 aulas, la sala de estudio y los baños de estudiantes. Ventiladores de techo y bebedero de agua fría.",
            "no": "",
            "ops": "No entra a las oficinas: la puerta del fondo es solo para el personal.",
            "area": "19,2 m²",
            "dims": "1,50 × 12,80 m"
          },
          {
            "id": "f2-tall",
            "x": 11,
            "y": 5.2,
            "w": 7,
            "h": 5,
            "kind": "fund_taller",
            "name": "Aula SENA",
            "short": "Aula SENA",
            "yes": "Diez mesas de dos puestos, tablero, televisor de 75 pulgadas y luz natural por el techo. 1,75 m² por estudiante.",
            "no": "",
            "ops": "Cursos del SENA y preparación para el ICFES, de día. La sede cierra a las 6 p.m.",
            "area": "35,0 m²",
            "dims": "7,00 × 5,00 m"
          },
          {
            "id": "f2-lab",
            "x": 11,
            "y": 10.2,
            "w": 7,
            "h": 4.5,
            "kind": "fund_ludo",
            "name": "Aula de cursos con computadores",
            "short": "Aula de cursos",
            "yes": "12 computadores contra los muros y mesa central para talleres: hojas de vida, inglés, Excel, emprendimiento.",
            "no": "",
            "ops": "Primera etapa con seis computadores; la segunda etapa completa los 12.",
            "area": "31,5 m²",
            "dims": "7,00 × 4,50 m"
          },
          {
            "id": "f2-bib",
            "x": 11,
            "y": 14.7,
            "w": 7,
            "h": 3.3,
            "kind": "fund_ludo",
            "name": "Sala de estudio",
            "short": "Sala de estudio",
            "yes": "Estantería de libros donados contra el muro, 2 mesas de 4 puestos y una barra con 4 puestos más (12 en total).",
            "no": "",
            "ops": "Sala de silencio: no es aula. Abierta en las tardes para tareas y preparación del ICFES.",
            "area": "23,1 m²",
            "dims": "7,00 × 3,30 m"
          },
          {
            "id": "f1-gar",
            "x": 0,
            "y": 18,
            "w": 5.5,
            "h": 5.5,
            "kind": "garage_2bay",
            "name": "Garaje para dos carros",
            "short": "Garaje",
            "tone": "core",
            "yes": "Dos cupos lado a lado para carros de hasta 1,80 m de ancho. Quedan 0,90 m junto a la puerta del primer conductor y 0,70 m entre los dos carros. Portón de 4,40 m.",
            "no": "Bahía de ambulancia: aquí no se atienden urgencias.",
            "ops": "Los residuos salen por aquí, sin cruzar la sala de espera.",
            "area": "30,3 m²",
            "dims": "5,50 × 5,50 m"
          },
          {
            "id": "f1-acceso",
            "x": 5.5,
            "y": 18,
            "w": 5.5,
            "h": 2.5,
            "kind": "corridor",
            "name": "Paso de los torniquetes",
            "short": "Torniquetes",
            "tone": "core",
            "yes": "Dos torniquetes con puerta de 0,90 m para silla de ruedas y lector de carné. El izquierdo va a rehabilitación y el derecho a las aulas y oficinas.",
            "no": "Paso sin registrarse en recepción.",
            "ops": "Se abren solos si suena la alarma.",
            "area": "13,8 m²",
            "dims": "5,50 × 2,50 m"
          },
          {
            "id": "f1-cafe",
            "x": 11,
            "y": 18,
            "w": 4.5,
            "h": 2.5,
            "kind": "kitchen_bpm",
            "name": "La Guarida Café, interno",
            "short": "Café interno",
            "yes": "Barra de 2,40 m con vitrina de pan, máquina de café, nevera, punto de copias y cuatro butacos. Queda detrás de la sala de espera.",
            "no": "Puerta, vitrina ni letrero a la calle. Tampoco licor ni cocina caliente: solo café, bebidas sin alcohol, snacks y copias.",
            "ops": "Lo atiende un joven del programa de primer empleo.",
            "area": "11,3 m²",
            "dims": "4,50 × 2,50 m"
          },
          {
            "id": "f1-espera",
            "x": 5.5,
            "y": 20.5,
            "w": 10,
            "h": 3,
            "kind": "fund_wait",
            "name": "Recepción y sala de espera",
            "short": "Recepción y espera",
            "yes": "Puerta de vidrio a nivel del andén, bajo un alero. Un solo mesón de recepción para toda la sede, con una parte baja. Diez sillas, rincón para niños y aire acondicionado.",
            "no": "Vitrina a la calle: el vidrio va esmerilado, detrás de una celosía de madera.",
            "ops": "En recepción se entrega el carné y se abre el torniquete que corresponde.",
            "area": "30,0 m²",
            "dims": "10,00 × 3,00 m"
          },
          {
            "id": "f1-moto",
            "x": 15.5,
            "y": 18,
            "w": 2.5,
            "h": 5.5,
            "kind": "parking_bikes",
            "name": "Motos y bicicletas de empleados",
            "short": "Motos",
            "tone": "core",
            "yes": "Reja propia de 1,45 m a la calle. 2 motos al fondo (entran de frente y salen en reversa por el paso central) y 4 bicis en soportes contra los muros laterales. En Neiva casi todo el personal llega en moto: hay espacio para sumar 1 más.",
            "no": "",
            "ops": "No pasa por el garaje ni junto a los carros. Llave o control solo para empleados.",
            "area": "13,8 m²",
            "dims": "2,50 × 5,50 m"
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
        "topLabel": "Muro del fondo",
        "botLabel": "Calle, 10 m de frente",
        "title": "El local",
        "sub": "Barra a la izquierda, reservados a la derecha y baños al fondo.",
        "botSub": "Entrada al centro y una salida de emergencia a cada lado",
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
            "name": "Barra con ocho butacos",
            "short": "Barra",
            "area": "21,8 m²",
            "dims": "3,20 × 6,80 m",
            "yes": "Barra de granito negro de 6 m de largo y 1,05 m de alto, con frente de ladrillo. Ocho butacos tapizados con espaldar y apoyo para los pies. Debajo hay ganchos para el bolso y tomas USB.",
            "no": "Butacos sin espaldar o de metal sin cojín.",
            "ops": "Las botellas se pesan cada día, se sirve con medidor y las anulaciones piden clave. El agua en jarra es gratis."
          },
          {
            "id": "b-coc",
            "kind": "kitchen_home",
            "tone": "core",
            "short": "Cocineta",
            "name": "Cocineta de tapas",
            "yes": "Mesón de acero en L con nevera, cortadora de embutidos, hornito eléctrico para los nachos, lavaplatos doble y lavamanos con pedal. Los platos salen por la barra.",
            "no": "Estufa de gas ni freidora. Por eso no necesita campana.",
            "ops": "Tablas de quesos y embutidos, aceitunas, pan con tomate, nachos y snacks. Requiere concepto sanitario y curso de manipulación de alimentos.",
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
            "short": "Paso",
            "name": "Paso a la salida de emergencia",
            "yes": "Paso libre de 1 m entre la cocineta y el reservado, hacia la salida de emergencia de la izquierda.",
            "no": "Canecas, sillas ni la mesa del DJ.",
            "ops": "Letrero de salida iluminado y luz de emergencia.",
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
            "name": "Cuarto de barriles y bodega",
            "short": "Barriles y bodega",
            "area": "8,0 m²",
            "dims": "3,20 × 2,50 m",
            "yes": "Barriles y gas cerca de las torres, bodega de licor y un clóset para las dos mesas y las ocho sillas que se guardan cuando se abre la pista.",
            "no": "Clientes.",
            "ops": "Con llave. Cumple lo que pide Bavaria y se pierde menos cerveza en espuma."
          },
          {
            "id": "b-fut",
            "x": 3.2,
            "y": 2.5,
            "w": 6.8,
            "h": 5.7,
            "kind": "bar_main",
            "name": "Salón y pista",
            "short": "Salón",
            "area": "38,8 m²",
            "dims": "6,80 × 5,70 m",
            "yes": "20 puestos: tres reservados contra el muro y dos mesas de cuatro en el centro. Pasillo de 1,70 m junto a la barra. Sillas tapizadas con espaldar curvo y mesas de madera con pata central. Un televisor de 85 pulgadas y cuatro de 60, a la vista desde todas las mesas.",
            "no": "Mesas altas, sillas metálicas ni mesas a menos de un metro de un baño.",
            "ops": "De jueves a sábado, a las 9 p.m., se guardan las dos mesas del centro y queda una pista de unos 13 m². Esas mesas no se asignan después de las 8, para no levantar a nadie."
          },
          {
            "id": "b-bancas",
            "x": 3.2,
            "y": 8.2,
            "w": 4.8,
            "h": 3,
            "kind": "bar_booths",
            "name": "Reservado grande para siete",
            "short": "Reservado",
            "area": "14,4 m²",
            "dims": "4,80 × 3,00 m",
            "yes": "Banca en U de 3,00 × 1,60 m con espaldar de un metro, en cuero sintético verde botella, y mesa de pata central. Caben siete. El sonido aquí es más bajo.",
            "no": "Bancas frente a la puerta de la entrada, que debe quedar libre.",
            "ops": "Se reserva para grupos y cumpleaños, con consumo mínimo."
          },
          {
            "id": "b-dj",
            "x": 8,
            "y": 8.2,
            "w": 2,
            "h": 3,
            "kind": "dj_booth",
            "name": "Cabina del DJ",
            "short": "DJ",
            "area": "6,0 m²",
            "dims": "2,00 × 3,00 m",
            "yes": "Consola de 60 cm de fondo contra el muro, con los monitores hacia el salón y tomas en el piso. Queda 1 m libre hacia la salida de emergencia.",
            "no": "Cables a la vista.",
            "ops": "De domingo a miércoles permanece cerrada. De jueves a sábado hay música de fondo hasta las 9 p.m. y luego DJ en vivo."
          },
          {
            "id": "b-lounge-izq",
            "x": 0,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "name": "Bancas del ventanal izquierdo",
            "short": "Ventanal",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "Banca de 2,20 m contra el ventanal con dos mesas y dos sillas: seis puestos con vista a la calle. Quedan 1,30 m libres hacia la salida.",
            "no": "Mesas frente a la puerta de emergencia, que nunca se cierra con llave cuando hay gente.",
            "ops": "El ventanal es fijo y aísla el ruido. La puerta de emergencia abre hacia afuera con solo empujarla. Al ajustar el plano al local hay que meterla unos 90 cm para que no golpee el andén."
          },
          {
            "id": "b-acc",
            "x": 3.5,
            "y": 11.2,
            "w": 3,
            "h": 2.8,
            "kind": "bar_entry",
            "name": "Entrada de doble puerta",
            "short": "Entrada",
            "area": "8,4 m²",
            "dims": "3,00 × 2,80 m",
            "yes": "Vestíbulo de 8,4 m² con dos puertas que no quedan una frente a la otra, para que el sonido no salga derecho a la calle. Perchero para chaquetas y sombrillas.",
            "no": "Las dos puertas abiertas al tiempo después de las 9 p.m.",
            "ops": "Hasta las 9 p.m. entra todo el mundo, los menores con un adulto. De jueves a sábado, después de esa hora, solo mayores de 18 con cédula. Aquí se cuentan las personas: máximo 85."
          },
          {
            "id": "b-lounge-der",
            "x": 6.5,
            "y": 11.2,
            "w": 3.5,
            "h": 2.8,
            "kind": "bar_front",
            "name": "Bancas del ventanal derecho",
            "short": "Ventanal",
            "area": "9,8 m²",
            "dims": "3,50 × 2,80 m",
            "yes": "Banca de 2,20 m contra el ventanal con dos mesas y dos sillas: seis puestos para parejas o grupos pequeños. Quedan 1,30 m libres hacia la salida.",
            "no": "Parlantes hacia el vidrio ni mesas frente a la puerta de emergencia.",
            "ops": "La puerta de emergencia abre hacia afuera con solo empujarla. Al ajustar el plano al local hay que meterla unos 90 cm para que no golpee el andén."
          },
          {
            "id": "b-bh",
            "x": 3.2,
            "y": 0,
            "w": 2.1,
            "h": 2.5,
            "kind": "wc_bar_men",
            "tone": "core",
            "name": "Baño de hombres",
            "short": "Hombres",
            "area": "5,3 m²",
            "dims": "2,10 × 2,50 m",
            "yes": "Dos orinales con divisor, una cabina con gancho, lavamanos de concreto con pulsador y sifón central.",
            "no": "Espejos ni llaves que se rompan fácil.",
            "ops": "Se lava con manguera al cierre."
          },
          {
            "id": "b-bm",
            "x": 5.3,
            "y": 0,
            "w": 2.9,
            "h": 2.5,
            "kind": "wc_bar_women",
            "tone": "core",
            "name": "Baño de mujeres",
            "short": "Mujeres",
            "area": "7,3 m²",
            "dims": "2,90 × 2,50 m",
            "yes": "Dos cabinas con gancho para el bolso y repisa, lavamanos doble, espejo de cuerpo entero y luz cálida.",
            "no": "Dispensadores de plástico.",
            "ops": "Con el baño accesible, las mujeres tienen tres sanitarios y la fila es más corta."
          },
          {
            "id": "b-bpmr",
            "x": 8.2,
            "y": 0,
            "w": 1.8,
            "h": 2.5,
            "kind": "wc_vandal",
            "tone": "core",
            "name": "Baño accesible y aseo",
            "short": "Accesible",
            "area": "4,5 m²",
            "dims": "1,80 × 2,50 m",
            "yes": "Giro libre de 1,50 m, puerta de 0,95 m directa al salón, barras de apoyo y lavamanos. Un nicho con llave guarda la manguera de lavado.",
            "no": "Escalones.",
            "ops": ""
          }
        ]
      }
    }
  },
  "res": {
    "wM": 12,
    "hM": 13,
    "topLabel": "Patio de atrás, 5 m",
    "botLabel": "Calle, con antejardín de 3,5 m",
    "levels": {
      "1": {
        "title": "Piso 1",
        "sub": "Café, entrada de los apartamentos, motos y garaje.",
        "botSub": "Café 3,50 m, entrada 1,90 m, motos 1,10 m, garaje 5,50 m",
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
            "name": "La Guarida Café",
            "short": "La Guarida Café",
            "area": "16,1 m²",
            "dims": "3,50 × 4,60 m",
            "yes": "Barra de espresso con vitrina, ocho puestos adentro y dos mesas en el antejardín. Puerta de vidrio propia a la calle. Con baño y trastienda, el local mide 24,5 m².",
            "no": "Puerta hacia el edificio, cocina de gas, frituras ni licor de noche, por el olor y el ruido para los apartamentos.",
            "ops": "Se puede manejar directamente o arrendar en unos $2,5M al mes. Hay que verificar en SINUPOT que el predio permita comercio."
          },
          {
            "id": "r1-cafe-b",
            "x": 0,
            "y": 6,
            "w": 1.75,
            "h": 2.4,
            "kind": "wc_pmr",
            "tone": "core",
            "name": "Baño accesible del café",
            "short": "Baño",
            "area": "4,2 m²",
            "dims": "1,75 × 2,40 m",
            "yes": "Inodoro, lavamanos y barras de apoyo, giro de silla de 1,50 m, puerta corrediza. Sirve a clientes y empleados.",
            "no": "",
            "ops": "No se comparte con el edificio. Ventilación mecánica al patio."
          },
          {
            "id": "r1-cafe-t",
            "x": 1.75,
            "y": 6,
            "w": 1.75,
            "h": 2.4,
            "kind": "storage",
            "tone": "core",
            "name": "Trastienda del café",
            "short": "Trastienda",
            "area": "4,2 m²",
            "dims": "1,75 × 2,40 m",
            "yes": "Poceta, nevera vertical, estantería de insumos y casillero del personal.",
            "no": "",
            "ops": "Sin salida al hall del ascensor: la basura del café sale por la calle en el horario de recolección. Res. 2674/2013 (manipulación de alimentos)."
          },
          {
            "id": "r1-calle",
            "x": 3.5,
            "y": 11.2,
            "w": 1.9,
            "h": 1.8,
            "kind": "lobby",
            "name": "Entrada con citófono y buzones",
            "short": "Entrada",
            "area": "3,4 m²",
            "dims": "1,90 × 1,80 m",
            "yes": "El visitante toca el apartamento en la pantalla, suena arriba y en el celular, y le abren sin bajar. Buzones para las seis viviendas y casilleros para paquetes.",
            "no": "Mensajeros más allá de esta zona sin autorización.",
            "ops": "La puerta de la calle abre con llavero, clave o desde el apartamento, y queda en cámara."
          },
          {
            "id": "r1-lobby",
            "x": 3.5,
            "y": 6,
            "w": 1.9,
            "h": 5.2,
            "kind": "lobby",
            "name": "Recibidor de los apartamentos",
            "short": "Recibidor",
            "area": "9,9 m²",
            "dims": "1,90 × 5,20 m",
            "yes": "Segunda puerta con llavero, banca, espejo y cámara.",
            "no": "Recepción ni portero: con seis viviendas no hace falta.",
            "ops": "Cámaras y puertas se vigilan a distancia las 24 horas, por unos $1,2M al mes."
          },
          {
            "id": "r1-vest",
            "x": 0,
            "y": 4.6,
            "w": 5.4,
            "h": 1.4,
            "kind": "corridor",
            "tone": "core",
            "name": "Hall del ascensor",
            "short": "Hall",
            "area": "7,6 m²",
            "dims": "5,40 × 1,40 m",
            "yes": "Une la entrada con el ascensor, la escalera, las basuras y el paso hacia el garaje y los depósitos.",
            "no": "Conexión con el café.",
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
            "name": "Escalera y ascensor",
            "short": "Escalera",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera cerrada en U con tramos de 1,20 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
            "no": "Cosas guardadas en la escalera.",
            "ops": "El ascensor marca solo el piso de cada llavero. Mantenerlo cuesta unos $700.000 al mes."
          },
          {
            "id": "r1-bas",
            "x": 4.3,
            "y": 0,
            "w": 1.1,
            "h": 4.6,
            "kind": "trash",
            "tone": "core",
            "name": "Basuras y medidores",
            "short": "Basuras",
            "area": "5,1 m²",
            "dims": "1,10 × 4,60 m",
            "yes": "Cuatro canecas y, encima, los medidores de luz y agua. Ventila al patio.",
            "no": "Muebles ni trasteos.",
            "ops": "Las canecas salen por el paso de servicio, sin cruzar la entrada ni el garaje."
          },
          {
            "id": "r1-garaje",
            "x": 6.5,
            "y": 7,
            "w": 5.5,
            "h": 6,
            "kind": "garage",
            "name": "Garaje para cuatro carros",
            "short": "Garaje",
            "area": "33,0 m²",
            "dims": "5,50 × 6,00 m",
            "yes": "Dos plataformas de 2,60 m de ancho, cada una con un carro a nivel de la calle y otro abajo, en un foso de unos 2 m. Para sacar el de abajo, la plataforma sube con los dos. La de la izquierda es del 301 y el 302; la de la derecha, tuya. Portón de 4,80 m con control y cámara.",
            "no": "Motos ni bicicletas, que tienen su propio paso. Tampoco se parquea en el antejardín.",
            "ops": "Caben carros de hasta 1,90 m de ancho. Cuesta entre $200M y $270M con el foso, y mantenerlo unos $300.000 al mes. Necesita unos 3,50 m de altura libre, desagüe y bomba. Conviene cotizar con dos proveedores."
          },
          {
            "id": "r1-paso",
            "x": 5.4,
            "y": 2.6,
            "w": 1.1,
            "h": 10.4,
            "kind": "corridor",
            "tone": "core",
            "name": "Paso de motos y bicicletas",
            "short": "Paso",
            "area": "11,4 m²",
            "dims": "1,10 × 10,40 m",
            "yes": "Pasillo de 1,10 m con reja propia a la calle que abre con llavero: las motos entran empujadas con el motor apagado y las bicicletas rodando hasta su cuarto al fondo, sin cruzar el garaje. También lo usan los residentes para ir del ascensor al garaje y a los depósitos, y salen por aquí las canecas.",
            "no": "",
            "ops": "Muro completo hacia el garaje: ninguna moto ni bicicleta pasa junto a los carros. Sin parquear nada en el pasillo. Piso antideslizante, luz con sensor y cámara."
          },
          {
            "id": "r1-dep",
            "x": 6.5,
            "y": 2.6,
            "w": 5.5,
            "h": 4.4,
            "kind": "storage",
            "tone": "core",
            "name": "Seis depósitos y bombas",
            "short": "Depósitos",
            "area": "24,2 m²",
            "dims": "5,50 × 4,40 m",
            "yes": "Un depósito con llave por vivienda, de unos 3,3 m² cada uno, y el cuarto de bombas de agua.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r1-bici",
            "x": 5.4,
            "y": 0,
            "w": 6.6,
            "h": 2.6,
            "kind": "bikes_motos",
            "tone": "core",
            "name": "Dos motos y ocho bicicletas",
            "short": "Motos y bicis",
            "area": "17,2 m²",
            "dims": "6,60 × 2,60 m",
            "yes": "8 bicicletas colgadas en el muro del patio y 2 cupos de moto de 1,00 × 2,50 m al fondo, con pasillo de 1,40 m por delante para maniobrar. Sirve sobre todo a los apartaestudios, que no tienen carro.",
            "no": "Gasolina guardada ni carga de baterías sin tomacorriente protegido.",
            "ops": "Ventila al patio."
          }
        ]
      },
      "2": {
        "title": "Piso 2",
        "sub": "Tres apartaestudios para una persona o una pareja.",
        "botSub": "201 y 202 a la calle, 203 al patio",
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
            "name": "Escalera y ascensor",
            "short": "Escalera",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera cerrada en U con tramos de 1,20 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
            "no": "Cosas guardadas en la escalera.",
            "ops": "El ascensor marca solo el piso de cada llavero. Mantenerlo cuesta unos $700.000 al mes."
          },
          {
            "id": "r2-hall",
            "x": 0,
            "y": 4.6,
            "w": 7,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "name": "Hall del piso",
            "short": "Hall",
            "area": "12,6 m²",
            "dims": "7,00 × 1,80 m",
            "yes": "Llegan el ascensor y la escalera; desde aquí entra cada apartaestudio por su puerta de seguridad con cerradura digital.",
            "no": "Muebles ni materas que estorben la evacuación.",
            "ops": "Luz con sensor y cámara en el monitoreo remoto."
          },
          {
            "id": "r2-a-coc",
            "x": 2,
            "y": 6.4,
            "w": 4,
            "h": 2.2,
            "kind": "kitchen_home",
            "name": "201, entrada y cocineta",
            "short": "Cocineta",
            "area": "8,8 m²",
            "dims": "4,00 × 2,20 m",
            "yes": "Se entra por aquí. Mesón de 2,2 m con lavaplatos, 2 puestos de inducción, horno microondas, nevera bajo mesón y lavadora-secadora; abierta al estar.",
            "no": "Gas.",
            "ops": "Arriendo unos $1,6M al mes, sin parqueadero."
          },
          {
            "id": "r2-a-bano",
            "x": 0,
            "y": 6.4,
            "w": 2,
            "h": 2.2,
            "kind": "wc_home",
            "tone": "core",
            "name": "201, baño",
            "short": "Baño",
            "area": "4,4 m²",
            "dims": "2,00 × 2,20 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r2-a-estar",
            "x": 0,
            "y": 8.6,
            "w": 6,
            "h": 4.4,
            "kind": "apt_studio",
            "name": "201, sala y cama",
            "short": "Estudio 201",
            "area": "26,4 m²",
            "dims": "6,00 × 4,40 m",
            "yes": "Cama doble y clóset de 2 m de un lado; sofá, mesa para 2 y escritorio del otro, con dos ventanas de piso a techo a la calle.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r2-b-coc",
            "x": 6,
            "y": 6.4,
            "w": 4,
            "h": 2.2,
            "kind": "kitchen_home",
            "name": "202, entrada y cocineta",
            "short": "Cocineta",
            "area": "8,8 m²",
            "dims": "4,00 × 2,20 m",
            "yes": "Se entra por aquí. Mesón de 2,9 m con lavaplatos, 2 puestos de inducción, horno microondas, nevera bajo mesón y lavadora-secadora; abierta al estar.",
            "no": "Gas.",
            "ops": "Arriendo unos $1,6M al mes, sin parqueadero."
          },
          {
            "id": "r2-b-bano",
            "x": 10,
            "y": 6.4,
            "w": 2,
            "h": 2.2,
            "kind": "wc_home",
            "tone": "core",
            "name": "202, baño",
            "short": "Baño",
            "area": "4,4 m²",
            "dims": "2,00 × 2,20 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r2-b-estar",
            "x": 6,
            "y": 8.6,
            "w": 6,
            "h": 4.4,
            "kind": "apt_studio",
            "name": "202, sala y cama",
            "short": "Estudio 202",
            "area": "26,4 m²",
            "dims": "6,00 × 4,40 m",
            "yes": "Cama doble y clóset de 2 m de un lado; sofá, mesa para 2 y escritorio del otro, con dos ventanas de piso a techo a la calle.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r2-c-coc",
            "x": 7,
            "y": 4.6,
            "w": 3,
            "h": 1.8,
            "kind": "kitchen_home",
            "name": "203, entrada y cocineta",
            "short": "Cocineta",
            "area": "5,4 m²",
            "dims": "3,00 × 1,80 m",
            "yes": "Se entra por aquí. Mesón de 2,0 m contra el muro con lavaplatos, 2 puestos de inducción, nevera bajo mesón y lavadora-secadora.",
            "no": "Gas.",
            "ops": "Arriendo unos $1,7M al mes, sin parqueadero (es el más silencioso)."
          },
          {
            "id": "r2-c-bano",
            "x": 10,
            "y": 4.6,
            "w": 2,
            "h": 1.8,
            "kind": "wc_home",
            "tone": "core",
            "name": "203, baño",
            "short": "Baño",
            "area": "3,6 m²",
            "dims": "2,00 × 1,80 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire. Se entra desde el estar-dormir.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r2-c-estar",
            "x": 4.3,
            "y": 0,
            "w": 7.7,
            "h": 4.6,
            "kind": "apt_studio",
            "name": "203, sala y cama",
            "short": "Estudio 203",
            "area": "35,4 m²",
            "dims": "7,70 × 4,60 m",
            "yes": "Cama doble, clóset, sofá, mesa para 2 y escritorio, con dos ventanas grandes al patio verde: el más silencioso del edificio.",
            "no": "",
            "ops": ""
          }
        ]
      },
      "3": {
        "title": "Piso 3",
        "sub": "Dos apartamentos de dos habitaciones.",
        "botSub": "301 a la izquierda, 302 a la derecha",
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
            "name": "Escalera y ascensor",
            "short": "Escalera",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera cerrada en U con tramos de 1,20 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
            "no": "Cosas guardadas en la escalera.",
            "ops": "El ascensor marca solo el piso de cada llavero. Mantenerlo cuesta unos $700.000 al mes."
          },
          {
            "id": "r3-hall",
            "x": 0,
            "y": 4.6,
            "w": 4.3,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "name": "Hall del piso",
            "short": "Hall",
            "area": "7,7 m²",
            "dims": "4,30 × 1,80 m",
            "yes": "Llegan el ascensor y la escalera; desde aquí entra cada apartamento por su puerta de seguridad con cerradura digital.",
            "no": "Muebles ni materas que estorben la evacuación.",
            "ops": "Luz con sensor y cámara en el monitoreo remoto."
          },
          {
            "id": "r3-a-coc",
            "x": 0,
            "y": 6.4,
            "w": 3.2,
            "h": 2.2,
            "kind": "kitchen_home",
            "name": "301, cocina con barra",
            "short": "Cocina",
            "area": "7,0 m²",
            "dims": "3,20 × 2,20 m",
            "yes": "Se entra al apartamento por aquí. Cocina en L con muebles blanco mate sin manijas y torre de nogal, mesón y salpicadero de cuarzo blanco veteado, luz LED bajo las alacenas, estufa de inducción, horno empotrado, nevera panelada y alacenas hasta el techo. El mesón sigue como barra de desayuno para 2 con butacos tapizados en verde salvia, abierta a la sala.",
            "no": "",
            "ops": "Sin gas pesado; extractor con ducto a cubierta. Arriendo del apartamento completo unos $2,6M al mes con su parqueadero."
          },
          {
            "id": "r3-a-sala",
            "x": 0,
            "y": 8.6,
            "w": 3.2,
            "h": 4.4,
            "kind": "apt_social",
            "name": "301, sala y comedor",
            "short": "Sala 301",
            "area": "14,1 m²",
            "dims": "3,20 × 4,40 m",
            "yes": "Comedor redondo de madera para 4 bajo una lámpara colgante de latón, y sala con sofá de lino, mesa de centro de piedra y butaca de lectura frente al ventanal de piso a techo con perfil negro. Con la corrediza de vidrio abierta, la sala se une al estudio y queda de 6,10 m de frente a la calle. Piso de roble claro en espiga, cielo raso con luz lineal cálida oculta y cortinas de lino.",
            "no": "",
            "ops": "Sin tapetes sueltos en el paso de la cocina a la sala: el tapete va fijo bajo la sala."
          },
          {
            "id": "r3-a-pas",
            "x": 3.2,
            "y": 6.4,
            "w": 3.8,
            "h": 2,
            "kind": "corridor",
            "tone": "core",
            "name": "301, pasillo y ropas",
            "short": "Pasillo",
            "area": "7,6 m²",
            "dims": "3,80 × 2,00 m",
            "yes": "Une la sala con el estudio, la alcoba principal y el baño. Clóset de lavadora-secadora apilada con puertas de nogal, piso de roble en espiga y luz de piso con sensor para la noche.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r3-a-bano",
            "x": 7,
            "y": 6.4,
            "w": 2,
            "h": 2,
            "kind": "wc_home",
            "tone": "core",
            "name": "301, baño",
            "short": "Baño",
            "area": "4,0 m²",
            "dims": "2,00 × 2,00 m",
            "yes": "Ducha a ras de piso sin escalón al fondo, con vidrio fijo de perfil negro, rejilla lineal, ducha de techo y de mano, nicho iluminado y barra de apoyo. Mueble de lavamanos flotante de nogal con espejo redondo iluminado y sanitario suspendido. Porcelanato antideslizante tipo piedra y una pared en azulejo verde salvia.",
            "no": "Escalón ni puerta batiente en la ducha, para entrar sin tropezar.",
            "ops": "Extractor con sensor de humedad."
          },
          {
            "id": "r3-a-alc1",
            "x": 3.2,
            "y": 8.4,
            "w": 2.9,
            "h": 4.6,
            "kind": "apt_studio",
            "name": "301, estudio o segunda alcoba",
            "short": "Estudio",
            "area": "13,3 m²",
            "dims": "2,90 × 4,60 m",
            "yes": "Sofá cama tapizado, escritorio de nogal contra la ventana con repisas flotantes y clóset. Hacia la sala tiene una puerta corrediza de vidrio de 2,40 m con perfil negro y cortina: abierta amplía la sala, cerrada es una alcoba con su puerta al pasillo y su ventana a la calle.",
            "no": "",
            "ops": "Sigue siendo una alcoba con ventana: el apartamento conserva sus 2 habitaciones para la venta."
          },
          {
            "id": "r3-a-alc2",
            "x": 6.1,
            "y": 8.4,
            "w": 2.9,
            "h": 4.6,
            "kind": "apt_studio",
            "name": "301, alcoba principal",
            "short": "Alcoba",
            "area": "13,3 m²",
            "dims": "2,90 × 4,60 m",
            "yes": "Cama queen con cabecero alto tapizado en lino contra el muro izquierdo y luz LED cálida detrás; mesas de noche flotantes de nogal con lámparas colgantes de vidrio ámbar. Clóset de piso a techo de 1,60 m en nogal sin manijas, a la derecha al entrar. Butaca de lectura junto al ventanal de piso a techo con cortinas gruesas y visillo; vidrio acústico. Queda un paso libre de 0,90 m al lado de la cama.",
            "no": "",
            "ops": "Sin mesas de noche de esquinas filosas ni tapetes que se doblen: tapete grande de lana bajo la cama."
          },
          {
            "id": "r3-b-pas",
            "x": 4.3,
            "y": 4.6,
            "w": 5.7,
            "h": 1.8,
            "kind": "corridor",
            "tone": "core",
            "name": "302, recibidor y pasillo",
            "short": "Recibidor",
            "area": "10,3 m²",
            "dims": "5,70 × 1,80 m",
            "yes": "Entrada del apartamento desde el hall; reparte a la sala, las 2 alcobas y el baño. Clóset de abrigos y de lavadora-secadora.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r3-b-bano",
            "x": 10,
            "y": 4.6,
            "w": 2,
            "h": 1.8,
            "kind": "wc_home",
            "tone": "core",
            "name": "302, baño",
            "short": "Baño",
            "area": "3,6 m²",
            "dims": "2,00 × 1,80 m",
            "yes": "Ducha, sanitario y lavamanos; extractor de aire.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r3-b-alc1",
            "x": 4.3,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "apt_studio",
            "name": "302, alcoba al patio",
            "short": "Alcoba",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Cama doble, clóset y ventana al patio: la alcoba más silenciosa del piso.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r3-b-coc",
            "x": 7.3,
            "y": 2.6,
            "w": 4.7,
            "h": 2,
            "kind": "kitchen_home",
            "name": "302, cocina con barra",
            "short": "Cocina",
            "area": "9,4 m²",
            "dims": "4,70 × 2,00 m",
            "yes": "Se entra desde el recibidor. Mesón de 3,0 m contra el muro del recibidor con lavaplatos, estufa de inducción y horno, nevera al final y barra para 3 hacia la sala.",
            "no": "",
            "ops": "Sin gas pesado; extractor con ducto a cubierta. Arriendo del apartamento completo unos $2,8M al mes con su parqueadero."
          },
          {
            "id": "r3-b-sala",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 2.6,
            "kind": "apt_social",
            "name": "302, sala y comedor",
            "short": "Sala 302",
            "area": "12,2 m²",
            "dims": "4,70 × 2,60 m",
            "yes": "Sala y comedor para 4 con ventanal de 3,60 m al patio verde: el lado más silencioso.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r3-b-alc2",
            "x": 9,
            "y": 6.4,
            "w": 3,
            "h": 6.6,
            "kind": "apt_studio",
            "name": "302, alcoba a la calle",
            "short": "Alcoba",
            "area": "19,8 m²",
            "dims": "3,00 × 6,60 m",
            "yes": "Alcoba amplia a la calle con clóset y escritorio; se llega por el pasillo del 302.",
            "no": "",
            "ops": ""
          }
        ]
      },
      "4": {
        "title": "Piso 4",
        "sub": "Tu casa: tres alcobas, sala, cocina abierta y terraza.",
        "botSub": "Terraza y sala a la calle",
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
            "name": "Escalera y ascensor",
            "short": "Escalera",
            "area": "19,8 m²",
            "dims": "4,30 × 4,60 m",
            "yes": "Escalera cerrada en U con tramos de 1,20 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
            "no": "Cosas guardadas en la escalera.",
            "ops": "El ascensor marca solo el piso de cada llavero. Mantenerlo cuesta unos $700.000 al mes."
          },
          {
            "id": "r4-hall",
            "x": 0,
            "y": 4.6,
            "w": 4.3,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "name": "Recibidor",
            "short": "Recibidor",
            "area": "6,9 m²",
            "dims": "4,30 × 1,60 m",
            "yes": "El ascensor solo llega aquí con tu llavero. Mueble de llaves, banca y clóset de abrigos; abre de frente a la cocina y la sala.",
            "no": "Acceso de inquilinos ni visitas sin tu autorización.",
            "ops": "La escalera sigue a la cubierta solo para mantenimiento."
          },
          {
            "id": "r4-coc",
            "x": 0,
            "y": 6.2,
            "w": 3,
            "h": 4.4,
            "kind": "kitchen_home",
            "name": "Cocina con isla",
            "short": "Cocina",
            "area": "13,2 m²",
            "dims": "3,00 × 4,40 m",
            "yes": "Mesón en L de cuarzo con nevera de 2 puertas, horno empotrado, estufa de inducción de 4 puestos y lavaplatos; isla de 2,0 × 0,9 m con 3 butacos mirando a la sala.",
            "no": "",
            "ops": "Sin gas; campana con salida a cubierta. Ropas: lavadora-secadora en columna dentro del mueble."
          },
          {
            "id": "r4-sala",
            "x": 3,
            "y": 6.2,
            "w": 4.3,
            "h": 4.4,
            "kind": "penthouse_social",
            "name": "Sala y comedor",
            "short": "Sala y comedor",
            "area": "18,9 m²",
            "dims": "4,30 × 4,40 m",
            "yes": "Comedor para 6 junto a la cocina y sala mirando a la terraza, con puerta-ventana corrediza de piso a techo. Cocina, comedor y sala suman 32 m² en un solo espacio.",
            "no": "",
            "ops": "La luz entra por la terraza."
          },
          {
            "id": "r4-terr",
            "x": 0,
            "y": 10.6,
            "w": 7.3,
            "h": 2.4,
            "kind": "rooftop_terrace",
            "name": "Terraza",
            "short": "Terraza",
            "area": "17,5 m²",
            "dims": "7,30 × 2,40 m",
            "yes": "Terraza de 17,5 m² al frente con baranda de vidrio, jardinera, asador eléctrico, comedor exterior y pérgola metálica.",
            "no": "Parlantes después de las 10 p.m. (vecinos).",
            "ops": "Opcional: terraza grande en la cubierta (unos 100 m²) con escalera interna, entre $120M y $180M más."
          },
          {
            "id": "r4-pas",
            "x": 4.3,
            "y": 4.6,
            "w": 3,
            "h": 1.6,
            "kind": "corridor",
            "tone": "core",
            "name": "Hall de las alcobas",
            "short": "Hall",
            "area": "4,8 m²",
            "dims": "3,00 × 1,60 m",
            "yes": "Una puerta separa la zona social del ala de alcobas; da a la alcoba 3 y al pasillo de la suite.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r4-alc3",
            "x": 4.3,
            "y": 0,
            "w": 3,
            "h": 4.6,
            "kind": "apt_studio",
            "name": "Alcoba 3 o estudio",
            "short": "Alcoba 3",
            "area": "13,8 m²",
            "dims": "3,00 × 4,60 m",
            "yes": "Cama doble, clóset de 2,2 m y escritorio junto a la ventana al patio; sirve de oficina en casa.",
            "no": "",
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
            "name": "Pasillo de las alcobas",
            "short": "Pasillo",
            "area": "6,7 m²",
            "dims": "1,20 × 5,60 m",
            "yes": "Reparte a la suite principal, al baño 2 y a la alcoba 2; luz indirecta en el cielo raso.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r4-ppal",
            "x": 7.3,
            "y": 0,
            "w": 4.7,
            "h": 4.6,
            "kind": "penthouse_master",
            "name": "Habitación principal",
            "short": "Principal",
            "area": "21,6 m²",
            "dims": "4,70 × 4,60 m",
            "yes": "Cama king de 1,80 × 2,00 m con mesas de noche, sillón de lectura junto al ventanal de piso a techo al patio y mueble de TV. Desde aquí se pasa al vestier y al baño.",
            "no": "",
            "ops": "Cortinas gruesas y aislamiento acústico en el piso."
          },
          {
            "id": "r4-vest",
            "x": 8.5,
            "y": 4.6,
            "w": 3.5,
            "h": 2,
            "kind": "storage",
            "name": "Vestier",
            "short": "Vestier",
            "area": "7,0 m²",
            "dims": "3,50 × 2,00 m",
            "yes": "Clósets abiertos a los dos lados (unos 4 m lineales de colgar, cajones y zapatero) con luz LED; se pasa por aquí de la alcoba al baño.",
            "no": "",
            "ops": ""
          },
          {
            "id": "r4-bano",
            "x": 8.5,
            "y": 6.6,
            "w": 3.5,
            "h": 2,
            "kind": "wc_home",
            "tone": "core",
            "name": "Baño principal",
            "short": "Baño",
            "area": "7,0 m²",
            "dims": "3,50 × 2,00 m",
            "yes": "Mueble de doble lavamanos de 1,40 m con espejo iluminado, ducha de piso a techo de 1,20 × 0,90 m con división de vidrio y sanitario aparte.",
            "no": "",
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
            "name": "Baño de las alcobas",
            "short": "Baño 2",
            "area": "5,6 m²",
            "dims": "3,50 × 1,60 m",
            "yes": "Ducha, sanitario y lavamanos; sirve a las alcobas 2 y 3 y a las visitas.",
            "no": "",
            "ops": "Extracción mecánica a cubierta."
          },
          {
            "id": "r4-alc2",
            "x": 7.3,
            "y": 10.2,
            "w": 4.7,
            "h": 2.8,
            "kind": "apt_suite",
            "name": "Alcoba 2",
            "short": "Alcoba 2",
            "area": "13,2 m²",
            "dims": "4,70 × 2,80 m",
            "yes": "Cama queen, clóset de 1,2 m y escritorio, con ventana a la calle junto a la terraza.",
            "no": "",
            "ops": "Para hijos o visitas que se quedan."
          }
        ]
      }
    }
  }
};
