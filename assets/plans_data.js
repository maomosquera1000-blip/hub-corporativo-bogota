window.BIM_DATA = {
 "edif": {
  "wM": 12,
  "hM": 11.2,
  "topLabel": "Predio vecino",
  "botLabel": "Calle",
  "sideLabel": "Carrera",
  "levels": {
   "1": {
    "title": "Piso 1",
    "sub": "Casa Tardeo Café en la esquina, la entrada por la calle y los carros por la carrera.",
    "botSub": "",
    "zones": [
     {
      "id": "e1-cafe",
      "x": 3.6,
      "y": 6.9,
      "w": 8.4,
      "h": 4.3,
      "kind": "cafeto",
      "name": "Casa Tardeo Café",
      "short": "Casa Tardeo Café",
      "area": "36,1 m²",
      "dims": "8,40 × 4,30 m",
      "yes": "Ocupa la esquina, con vidrio de piso a techo hacia la calle y hacia la carrera. Barra de 3,30 m en travertino, con repisas de roble claro, máquina de espresso, vitrina, horno eléctrico, banca verde, seis mesas y una barra en la ventana: 15 puestos.",
      "no": "Cocina de gas, freidora ni campana, para que no suba el olor a los consultorios.",
      "ops": "Quienes trabajan en el edificio entran por una puerta interna con llavero y tienen 10% de descuento."
     },
     {
      "id": "e1-aseo",
      "x": 7.75,
      "y": 4.85,
      "w": 1.6,
      "h": 2.05,
      "kind": "trash_store",
      "tone": "core",
      "name": "Aseo y bodega del café",
      "short": "Aseo café",
      "area": "3,3 m²",
      "dims": "1,60 × 2,05 m",
      "yes": "Poceta, estantes y piso lavable con sifón.",
      "no": "Alimentos abiertos.",
      "ops": "Es solo del café. Las bolsas salen antes de abrir o al cerrar."
     },
     {
      "id": "e1-bano",
      "x": 9.35,
      "y": 4.85,
      "w": 2.65,
      "h": 2.05,
      "kind": "wc_pmr_corp",
      "tone": "core",
      "name": "Baño accesible del café",
      "short": "Baño café",
      "area": "5,4 m²",
      "dims": "2,65 × 2,05 m",
      "yes": "Giro libre de 1,50 m para silla de ruedas, puerta de 0,95 m que abre hacia afuera, barras de apoyo, cambiador y extractor de aire.",
      "no": "",
      "ops": "Es solo para clientes del café: nadie sube a los baños de los otros pisos."
     },
     {
      "id": "e1-rec",
      "x": 0,
      "y": 6.9,
      "w": 3.6,
      "h": 4.3,
      "kind": "reception",
      "name": "Entrada y recepción",
      "short": "Recepción",
      "area": "15,5 m²",
      "dims": "3,60 × 4,30 m",
      "yes": "Puerta de vidrio de piso a techo, piso de piedra clara, muro de travertino con el directorio de los cinco pisos en latón, mesón curvo de travertino y torniquetes que se abren solos si suena la alarma.",
      "no": "Motos, bicicletas ni clientes del café.",
      "ops": "Una recepcionista de día y una persona más en la puerta cuando abre el rooftop."
     },
     {
      "id": "e1-vest",
      "x": 0,
      "y": 4.85,
      "w": 4.3,
      "h": 2.05,
      "kind": "corridor",
      "name": "Llegada de la escalera y el ascensor",
      "short": "Vestíbulo",
      "area": "8,8 m²",
      "dims": "4,30 × 2,05 m",
      "yes": "La escalera y el ascensor salen en línea recta a la calle. A la derecha hay una puerta cortafuego que viene del garaje.",
      "no": "Muebles ni cajas: es la ruta de salida.",
      "ops": "Señales que brillan en la oscuridad y luces de emergencia."
     },
     {
      "id": "e1-core",
      "x": 0,
      "y": 0,
      "w": 4.3,
      "h": 4.85,
      "kind": "core",
      "tone": "core",
      "name": "Escalera y ascensor",
      "short": "Escalera y ascensor",
      "area": "20,9 m²",
      "dims": "4,30 × 4,85 m",
      "yes": "Escalera cerrada con tramos y descansos de 1,20 m libres y ventana al patio. Al lado, ascensor para seis personas, con los ductos detrás.",
      "no": "",
      "ops": "Baja derecho a la entrada y a la calle. Las bases y la estructura se calculan para que pueda subir más pisos."
     },
     {
      "id": "e1-paso",
      "x": 4.3,
      "y": 4.85,
      "w": 3.45,
      "h": 2.05,
      "kind": "corridor",
      "tone": "core",
      "name": "Paso del garaje al ascensor",
      "short": "Paso",
      "area": "7,1 m²",
      "dims": "3,45 × 2,05 m",
      "yes": "Une el ascensor con las basuras, las bicicletas y el garaje.",
      "no": "Cajas ni carros de mercado parqueados.",
      "ops": "Por aquí entran y salen basuras y proveedores del rooftop, nunca por la entrada ni por el café."
     },
     {
      "id": "e1-resid",
      "x": 4.3,
      "y": 2.4,
      "w": 1.85,
      "h": 2.45,
      "kind": "trash_store",
      "tone": "core",
      "name": "Basuras del edificio y residuos de los consultorios",
      "short": "Basuras",
      "area": "4,5 m²",
      "dims": "1,85 × 2,45 m",
      "yes": "Dos espacios con llave: uno para reciclables y basura común, y otro aparte para los residuos de los consultorios. Piso lavable, agua y extractor.",
      "no": "",
      "ops": "Las bolsas bajan en ascensor fuera del horario de atención y salen por el garaje."
     },
     {
      "id": "e1-tec",
      "x": 4.3,
      "y": 0,
      "w": 1.85,
      "h": 2.4,
      "kind": "trash_store",
      "tone": "core",
      "name": "Cuarto técnico",
      "short": "Cuarto técnico",
      "area": "4,4 m²",
      "dims": "1,85 × 2,40 m",
      "yes": "Tableros eléctricos, bombas de agua y medidores, con puerta y rejilla al patio.",
      "no": "Depósito de cosas.",
      "ops": "Los técnicos entran por el patio, sin pasar por la recepción."
     },
     {
      "id": "e1-bici",
      "x": 6.15,
      "y": 0,
      "w": 3.1,
      "h": 4.85,
      "kind": "parking_bikes",
      "tone": "core",
      "name": "Bicicletas y paso al garaje",
      "short": "Bicicletas",
      "area": "15,0 m²",
      "dims": "3,10 × 4,85 m",
      "yes": "Seis ganchos contra el muro y 1,75 m libres para descolgar las bicicletas. Es también el paso entre el garaje y el ascensor.",
      "no": "",
      "ops": "Las bicicletas entran por el garaje."
     },
     {
      "id": "e1-moto",
      "x": 9.25,
      "y": 0,
      "w": 2.75,
      "h": 4.85,
      "kind": "parking_bikes",
      "tone": "core",
      "name": "Puesto de dos motos",
      "short": "Motos",
      "area": "13,3 m²",
      "dims": "2,75 × 4,85 m",
      "yes": "Dos cupos de 1,00 × 2,50 m con portón propio a la carrera y una puerta aparte para salir a pie.",
      "no": "Motos prendidas adentro: entran empujadas.",
      "ops": "Es el espacio guardado para la segunda escalera, con salida directa a la carrera. Si se construye, las motos se quedan sin este lugar."
     },
     {
      "id": "e1-garaje",
      "x": 6,
      "y": -6.3,
      "w": 6,
      "h": 6.3,
      "kind": "garage_2bay",
      "name": "Garaje para dos carros",
      "short": "Garaje",
      "area": "37,8 m²",
      "dims": "6,00 × 6,30 m",
      "yes": "Dos cupos lado a lado, medidos libres de muros. El que queda junto al edificio es accesible y mide 3,70 × 5,00 m, con una franja libre de 1,30 m hasta la puerta. El otro mide 2,40 × 5,00 m y le cabe una camioneta. Cargador eléctrico.",
      "no": "Elevadores de carros. Ningún carro queda tapado por otro.",
      "ops": "Los carros entran por la carrera y no cruzan la entrada de la gente."
     },
     {
      "id": "e1-patio",
      "x": 0,
      "y": -6.3,
      "w": 6,
      "h": 6.3,
      "kind": "patio",
      "name": "Patio de la esquina de adentro",
      "short": "Patio",
      "area": "37,8 m²",
      "dims": "6,00 × 6,30 m",
      "yes": "6,00 × 6,30 m de jardín. Les da aire y luz a la escalera, a los baños y a los espacios de atrás.",
      "no": "Construcciones ni depósito.",
      "ops": "Es el único pedazo vacío del lote, porque la norma lo pide en las esquinas: 5 m con cinco pisos y 6 m de siete a nueve. Se deja de 6 m para poder crecer.",
      "out": 1
     }
    ],
    "walls": [
     [
      6,
      0.06,
      12,
      0.06
     ],
     [
      4.3,
      0,
      4.3,
      4.85
     ],
     [
      0,
      4.85,
      12,
      4.85
     ],
     [
      6.15,
      0,
      6.15,
      4.85
     ],
     [
      4.3,
      2.4,
      6.15,
      2.4
     ],
     [
      9.25,
      0,
      9.25,
      4.85
     ],
     [
      4.3,
      4.85,
      4.3,
      6.9
     ],
     [
      7.75,
      4.85,
      7.75,
      6.9
     ],
     [
      9.35,
      4.85,
      9.35,
      6.9
     ],
     [
      0,
      6.9,
      12,
      6.9
     ],
     [
      3.6,
      6.9,
      3.6,
      11.2
     ]
    ],
    "doors": [
     [
      1.8,
      11.2,
      "h"
     ],
     [
      6.2,
      11.2,
      "h"
     ],
     [
      3.6,
      10.2,
      "v"
     ],
     [
      1.3,
      6.9,
      "h"
     ],
     [
      1.25,
      4.85,
      "h"
     ],
     [
      3.4,
      4.85,
      "h"
     ],
     [
      4.3,
      5.9,
      "v"
     ],
     [
      5.2,
      4.85,
      "h"
     ],
     [
      7,
      4.85,
      "h"
     ],
     [
      5.2,
      0,
      "h"
     ],
     [
      7,
      0,
      "h"
     ],
     [
      9.25,
      4.35,
      "v"
     ],
     [
      12,
      3.6,
      "v"
     ],
     [
      8.55,
      6.9,
      "h"
     ],
     [
      10.7,
      6.9,
      "h"
     ],
     [
      6,
      -3.75,
      "v"
     ]
    ]
   },
   "2": {
    "title": "Piso 2",
    "sub": "Seis consultorios con ventana, sala de espera y dos baños.",
    "zones": [
     {
      "id": "e2-rec",
      "x": 2.6,
      "y": 4.85,
      "w": 9.4,
      "h": 2.6,
      "kind": "clinic_rec",
      "name": "Recepción y sala de espera",
      "short": "Recepción y espera",
      "area": "24,4 m²",
      "dims": "9,40 × 2,60 m",
      "yes": "Mesón frente al ascensor, siete poltronas en tapizado lavable, vidrio esmerilado hacia la carrera y más de 1,20 m libres frente al mesón. Carro de paro y pantalla de turnos.",
      "no": "Telas, tapetes ni vidrios transparentes hacia los consultorios.",
      "ops": "De aquí se entra a los seis consultorios, los dos baños y el cuarto de aseo."
     },
     {
      "id": "e2-c1",
      "x": 0,
      "y": 7.45,
      "w": 4.3,
      "h": 3.75,
      "kind": "consult_201",
      "name": "Consultorio 201, medicina estética",
      "short": "Consultorio 201",
      "area": "16,1 m²",
      "dims": "4,30 × 3,75 m",
      "yes": "Vidrio a la calle de piso a techo, esmerilado hasta los 2 m. Zona para conversar separada con vidrio de la zona de examen, sillón eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y nevera con control de temperatura dentro del mueble cerrado.",
      "no": "Sueroterapia sin indicación médica: el Ministerio de Salud ha advertido sobre su uso estético.",
      "ops": "Se habilita como consulta externa."
     },
     {
      "id": "e2-c2",
      "x": 4.3,
      "y": 7.45,
      "w": 3.6,
      "h": 3.75,
      "kind": "consult_spec",
      "name": "Consultorio 202, especialistas",
      "short": "Consultorio 202",
      "area": "13,5 m²",
      "dims": "3,60 × 3,75 m",
      "yes": "Vidrio a la calle de piso a techo, esmerilado hasta los 2 m. Sillón de examen eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y mueble cerrado para insumos. Aparte, escritorio de travertino y roble claro con pantalla y dos poltronas.",
      "no": "Procedimientos menores: exigen habilitar una sala aparte.",
      "ops": "Se arrienda por mes, por mañanas o por tardes."
     },
     {
      "id": "e2-c3",
      "x": 7.9,
      "y": 7.45,
      "w": 4.1,
      "h": 3.75,
      "kind": "consult_std",
      "name": "Consultorio 203, en la esquina",
      "short": "Consultorio 203",
      "area": "15,4 m²",
      "dims": "4,10 × 3,75 m",
      "yes": "Esquina de vidrio hacia la calle y la carrera, esmerilada hasta los 2 m. Sillón de examen eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y mueble cerrado para insumos. Aparte, escritorio de travertino y roble claro con pantalla y dos poltronas. Internet propio.",
      "no": "",
      "ops": "Queda listo para que un médico llegue y empiece a atender."
     },
     {
      "id": "e2-c4",
      "x": 9.25,
      "y": 0,
      "w": 2.75,
      "h": 4.85,
      "kind": "consult_func",
      "name": "Consultorio 204, nutrición o psicología",
      "short": "Consultorio 204",
      "area": "13,3 m²",
      "dims": "2,75 × 4,85 m",
      "yes": "Vidrio a la carrera de piso a techo, esmerilado hasta los 2 m. Sillón de examen eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y mueble cerrado para insumos. Aparte, escritorio de travertino y roble claro con pantalla y dos poltronas.",
      "no": "Esterilización adentro: se usa material desechable o se contrata afuera.",
      "ops": "Es el espacio guardado para la segunda escalera."
     },
     {
      "id": "e2-bpmr",
      "x": 4.3,
      "y": 0,
      "w": 1.8,
      "h": 4.85,
      "kind": "wc_pmr_clinic",
      "tone": "core",
      "name": "Baño accesible de mujeres",
      "short": "Mujeres",
      "area": "8,7 m²",
      "dims": "1,80 × 4,85 m",
      "yes": "Giro libre de 1,50 m, puerta hacia afuera, barras de apoyo, lavamanos con sensor y botón de llamado.",
      "no": "Traperos ni residuos.",
      "ops": "Lo comparten pacientes y personal."
     },
     {
      "id": "e2-bh",
      "x": 6.1,
      "y": 0,
      "w": 1.8,
      "h": 4.85,
      "kind": "wc_pmr_clinic",
      "tone": "core",
      "name": "Baño accesible de hombres",
      "short": "Hombres",
      "area": "8,7 m²",
      "dims": "1,80 × 4,85 m",
      "yes": "Giro libre de 1,50 m, puerta hacia afuera, barras de apoyo, lavamanos con sensor y botón de llamado.",
      "no": "Traperos ni residuos.",
      "ops": ""
     },
     {
      "id": "e2-c5",
      "x": 6,
      "y": -6.3,
      "w": 2.8,
      "h": 5,
      "kind": "consult_std",
      "name": "Consultorio 205, al patio",
      "short": "Consultorio 205",
      "area": "14,0 m²",
      "dims": "2,80 × 5,00 m",
      "yes": "El más silencioso, con ventana al patio. Sillón de examen eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y mueble cerrado para insumos. Aparte, escritorio de travertino y roble claro con pantalla y dos poltronas.",
      "no": "",
      "ops": "Queda encima del garaje. Sirve para psicología o terapia, que necesitan silencio."
     },
     {
      "id": "e2-c6",
      "x": 8.8,
      "y": -6.3,
      "w": 3.2,
      "h": 5,
      "kind": "consult_std",
      "name": "Consultorio 206, a la carrera",
      "short": "Consultorio 206",
      "area": "16,0 m²",
      "dims": "3,20 × 5,00 m",
      "yes": "Vidrio a la carrera de piso a techo, esmerilado hasta los 2 m. Sillón de examen eléctrico con lámpara de techo, lavamanos de pedal, carro auxiliar y mueble cerrado para insumos. Aparte, escritorio de travertino y roble claro con pantalla y dos poltronas.",
      "no": "",
      "ops": "Queda encima del garaje. Se arrienda por mes, por mañanas o por tardes."
     },
     {
      "id": "e2-pas",
      "x": 7.9,
      "y": 0,
      "w": 1.35,
      "h": 4.85,
      "kind": "corridor",
      "tone": "core",
      "name": "Paso a la parte de atrás",
      "short": "Paso",
      "area": "6,5 m²",
      "dims": "1,35 × 4,85 m",
      "yes": "Lleva a los consultorios 205 y 206. Mide 1,23 m libres.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e2-hall2",
      "x": 7.6,
      "y": -1.3,
      "w": 2.4,
      "h": 1.3,
      "kind": "corridor",
      "tone": "core",
      "name": "Llegada a la parte de atrás",
      "short": "Llegada",
      "area": "3,1 m²",
      "dims": "2,40 × 1,30 m",
      "yes": "Reparte a los espacios que quedan encima del garaje.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e2-aseo",
      "x": 6,
      "y": -1.3,
      "w": 1.6,
      "h": 1.3,
      "kind": "trash_store",
      "tone": "core",
      "name": "Aseo y residuos",
      "short": "Aseo",
      "area": "2,1 m²",
      "dims": "1,60 × 1,30 m",
      "yes": "Poceta, canecas por color y recipiente para agujas. Piso lavable y extractor.",
      "no": "",
      "ops": "Las bolsas bajan cerradas al cuarto del piso 1 y de ahí las recoge un gestor autorizado."
     },
     {
      "id": "e2-dep",
      "x": 10,
      "y": -1.3,
      "w": 2,
      "h": 1.3,
      "kind": "storage",
      "name": "Depósito de insumos",
      "short": "Depósito",
      "area": "2,6 m²",
      "dims": "2,00 × 1,30 m",
      "yes": "Insumos, archivo y nevera de medicamentos, con llave.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e2-vest",
      "x": 0,
      "y": 4.85,
      "w": 2.6,
      "h": 2.6,
      "kind": "corridor",
      "tone": "core",
      "name": "Vestíbulo de la escalera",
      "short": "Vestíbulo",
      "area": "6,8 m²",
      "dims": "2,60 × 2,60 m",
      "yes": "Cuarto cerrado entre el piso y la escalera, con dos puertas cortafuego. Detiene el humo y deja espacio para que espere una silla de ruedas.",
      "no": "Muebles, cajas ni canecas: es la ruta de salida.",
      "ops": "Desde seis pisos la norma pide una escalera a prueba de humo. Se deja hecha desde ahora para no romper después."
     },
     {
      "id": "e2-core",
      "x": 0,
      "y": 0,
      "w": 4.3,
      "h": 4.85,
      "kind": "core",
      "tone": "core",
      "name": "Escalera y ascensor",
      "short": "Escalera y ascensor",
      "area": "20,9 m²",
      "dims": "4,30 × 4,85 m",
      "yes": "Escalera cerrada con tramos y descansos de 1,20 m libres y ventana al patio. Al lado, ascensor para seis personas, con los ductos detrás.",
      "no": "",
      "ops": "El ascensor abre a la sala de espera. Fuera de horario solo para aquí con llavero."
     }
    ],
    "walls": [
     [
      6,
      0.06,
      12,
      0.06
     ],
     [
      6,
      -1.3,
      12,
      -1.3
     ],
     [
      7.6,
      -1.3,
      7.6,
      0
     ],
     [
      10,
      -1.3,
      10,
      0
     ],
     [
      8.8,
      -6.3,
      8.8,
      -1.3
     ],
     [
      4.3,
      0,
      4.3,
      4.85
     ],
     [
      6.1,
      0,
      6.1,
      4.85
     ],
     [
      7.9,
      0,
      7.9,
      4.85
     ],
     [
      9.25,
      0,
      9.25,
      4.85
     ],
     [
      0,
      4.85,
      12,
      4.85
     ],
     [
      2.6,
      4.85,
      2.6,
      7.45
     ],
     [
      0,
      7.45,
      12,
      7.45
     ],
     [
      4.3,
      7.45,
      4.3,
      11.2
     ],
     [
      7.9,
      7.45,
      7.9,
      11.2
     ]
    ],
    "doors": [
     [
      1.25,
      4.85,
      "h"
     ],
     [
      3.4,
      4.85,
      "h"
     ],
     [
      2.6,
      6.5,
      "v"
     ],
     [
      5.2,
      4.85,
      "h"
     ],
     [
      7,
      4.85,
      "h"
     ],
     [
      10.6,
      4.85,
      "h"
     ],
     [
      3.5,
      7.45,
      "h"
     ],
     [
      7.2,
      7.45,
      "h"
     ],
     [
      8.6,
      7.45,
      "h"
     ],
     [
      8.575,
      4.85,
      "h"
     ],
     [
      8.575,
      0.06,
      "h"
     ],
     [
      7.6,
      -0.65,
      "v"
     ],
     [
      10,
      -0.65,
      "v"
     ],
     [
      8.2,
      -1.3,
      "h"
     ],
     [
      9.35,
      -1.3,
      "h"
     ]
    ]
   },
   "3": {
    "title": "Piso 3",
    "sub": "Coworking con luz por dos lados, tres salas de juntas y cuatro cabinas.",
    "zones": [
     {
      "id": "e3-open",
      "x": 2.2,
      "y": 6.9,
      "w": 9.8,
      "h": 4.3,
      "kind": "cowork_open",
      "name": "Casa Tardeo Coworking, 24 puestos",
      "short": "Coworking",
      "area": "42,1 m²",
      "dims": "9,80 × 4,30 m",
      "yes": "Tres mesas largas de ocho puestos con tomas y red, 24 sillas ergonómicas y vidrio de piso a techo hacia la calle y la carrera.",
      "no": "Mesas con dueño. Al final del día no se deja nada encima.",
      "ops": "Atiende entre 45 y 55 personas que van y vienen. No conviene pasar de 24 puestos."
     },
     {
      "id": "e3-lob",
      "x": 2.6,
      "y": 4.85,
      "w": 9.4,
      "h": 2.05,
      "kind": "corridor",
      "name": "Llegada, café y casilleros",
      "short": "Café y casilleros",
      "area": "19,3 m²",
      "dims": "9,40 × 2,05 m",
      "yes": "Se abre al coworking sin muro. Mesón de café, 16 casilleros y pantalla de reservas.",
      "no": "Cajas frente a la escalera.",
      "ops": ""
     },
     {
      "id": "e3-sala",
      "x": 9.25,
      "y": 0,
      "w": 2.75,
      "h": 4.85,
      "kind": "boardroom_p3",
      "name": "Sala de juntas 1, 6 personas",
      "short": "Sala 1",
      "area": "13,3 m²",
      "dims": "2,75 × 4,85 m",
      "yes": "Mesa para seis, ventana a la carrera, televisor de 65 pulgadas, tablero y buen aislamiento de ruido.",
      "no": "Doble pantalla.",
      "ops": "Se reserva por una o dos horas y se abre con código. Es el espacio guardado para la segunda escalera."
     },
     {
      "id": "e3-pods",
      "x": 0,
      "y": 6.9,
      "w": 2.2,
      "h": 4.3,
      "kind": "zoom_pods",
      "name": "Cuatro cabinas",
      "short": "Cabinas",
      "area": "9,5 m²",
      "dims": "2,20 × 4,30 m",
      "yes": "Dos para videollamadas y dos con computador, monitor de 27 pulgadas y silla ergonómica. Vidrio doble, luz de frente y extractor silencioso. Van contra el muro del vecino, donde no quitan luz.",
      "no": "Usuarios fijos.",
      "ops": "Se abren con el código de la reserva. Fabricarlas aquí cuesta entre $22M y $28M; importadas pasan de $75M."
     },
     {
      "id": "e3-sala2",
      "x": 6,
      "y": -6.3,
      "w": 2.8,
      "h": 5,
      "kind": "boardroom_p3",
      "name": "Sala de juntas 2, 6 personas",
      "short": "Sala 2",
      "area": "14,0 m²",
      "dims": "2,80 × 5,00 m",
      "yes": "Mesa para seis, ventana al patio, televisor de 65 pulgadas y buen aislamiento de ruido.",
      "no": "",
      "ops": "Se reserva por una o dos horas y se abre con código."
     },
     {
      "id": "e3-sala3",
      "x": 8.8,
      "y": -6.3,
      "w": 3.2,
      "h": 5,
      "kind": "boardroom_p3",
      "name": "Sala de juntas 3, 6 personas",
      "short": "Sala 3",
      "area": "16,0 m²",
      "dims": "3,20 × 5,00 m",
      "yes": "Mesa para seis, ventana a la carrera, televisor de 65 pulgadas y tablero.",
      "no": "",
      "ops": "Se reserva por una o dos horas y se abre con código."
     },
     {
      "id": "e3-pas",
      "x": 7.9,
      "y": 0,
      "w": 1.35,
      "h": 4.85,
      "kind": "corridor",
      "tone": "core",
      "name": "Paso a la parte de atrás",
      "short": "Paso",
      "area": "6,5 m²",
      "dims": "1,35 × 4,85 m",
      "yes": "Lleva a las salas 2 y 3 y al baño de mujeres. Mide 1,23 m libres.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-hall2",
      "x": 7.6,
      "y": -1.3,
      "w": 2.4,
      "h": 1.3,
      "kind": "corridor",
      "tone": "core",
      "name": "Llegada a la parte de atrás",
      "short": "Llegada",
      "area": "3,1 m²",
      "dims": "2,40 × 1,30 m",
      "yes": "Reparte a las salas 2 y 3, que tienen frente de vidrio y dejan pasar la luz.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-aseo",
      "x": 6,
      "y": -1.3,
      "w": 1.6,
      "h": 1.3,
      "kind": "trash_store",
      "tone": "core",
      "name": "Cuarto de aseo",
      "short": "Aseo",
      "area": "2,1 m²",
      "dims": "1,60 × 1,30 m",
      "yes": "Poceta, estantes y extractor.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-dep",
      "x": 10,
      "y": -1.3,
      "w": 2,
      "h": 1.3,
      "kind": "storage",
      "name": "Impresión y papelería",
      "short": "Impresión",
      "area": "2,6 m²",
      "dims": "2,00 × 1,30 m",
      "yes": "Impresora, papel y paquetes que llegan para los miembros.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-bh",
      "x": 6.1,
      "y": 0,
      "w": 1.8,
      "h": 2.75,
      "kind": "wc_men_corp",
      "tone": "core",
      "name": "Baño de hombres",
      "short": "Hombres",
      "area": "5,0 m²",
      "dims": "1,80 × 2,75 m",
      "yes": "Dos cabinas cerradas de piso a techo y mesón de piedra de pared a pared con dos lavamanos, espejo iluminado y extractor al ducto. Se entra por el pasillo, sin puerta.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-bpmr",
      "x": 6.1,
      "y": 2.75,
      "w": 1.8,
      "h": 2.1,
      "kind": "wc_women_corp",
      "tone": "core",
      "name": "Baño accesible",
      "short": "Accesible",
      "area": "3,8 m²",
      "dims": "1,80 × 2,10 m",
      "yes": "Giro libre de 1,50 m, puerta de 0,95 m hacia afuera, barras de apoyo y extractor.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e3-bm",
      "x": 4.3,
      "y": 0,
      "w": 1.8,
      "h": 4.85,
      "kind": "wc_women_corp",
      "tone": "core",
      "name": "Baño de mujeres",
      "short": "Mujeres",
      "area": "8,7 m²",
      "dims": "1,80 × 4,85 m",
      "yes": "Dos cabinas cerradas de piso a techo, mesón de piedra de 2,40 m con tres lavamanos, espejo iluminado de lado a lado y ventana al patio.",
      "no": "",
      "ops": "Con el de hombres y el accesible hay cinco sanitarios para unas 50 personas. La norma pide uno por cada 15."
     },
     {
      "id": "e3-vest",
      "x": 0,
      "y": 4.85,
      "w": 2.6,
      "h": 2.05,
      "kind": "corridor",
      "tone": "core",
      "name": "Vestíbulo de la escalera",
      "short": "Vestíbulo",
      "area": "5,3 m²",
      "dims": "2,60 × 2,05 m",
      "yes": "Cuarto cerrado entre el piso y la escalera, con dos puertas cortafuego. Detiene el humo y deja espacio para que espere una silla de ruedas.",
      "no": "Muebles, cajas ni canecas: es la ruta de salida.",
      "ops": "Desde seis pisos la norma pide una escalera a prueba de humo. Se deja hecha desde ahora para no romper después."
     },
     {
      "id": "e3-core",
      "x": 0,
      "y": 0,
      "w": 4.3,
      "h": 4.85,
      "kind": "core",
      "tone": "core",
      "name": "Escalera y ascensor",
      "short": "Escalera y ascensor",
      "area": "20,9 m²",
      "dims": "4,30 × 4,85 m",
      "yes": "Escalera cerrada con tramos y descansos de 1,20 m libres y ventana al patio. Al lado, ascensor para seis personas, con los ductos detrás.",
      "no": "",
      "ops": "Se entra con llavero. La puerta de la escalera siempre deja salir y de noche no deja volver a entrar."
     }
    ],
    "walls": [
     [
      6,
      0.06,
      12,
      0.06
     ],
     [
      6,
      -1.3,
      12,
      -1.3
     ],
     [
      7.6,
      -1.3,
      7.6,
      0
     ],
     [
      10,
      -1.3,
      10,
      0
     ],
     [
      8.8,
      -6.3,
      8.8,
      -1.3
     ],
     [
      4.3,
      0,
      4.3,
      4.85
     ],
     [
      6.1,
      2.75,
      7.9,
      2.75
     ],
     [
      6.1,
      0,
      6.1,
      4.85
     ],
     [
      7.9,
      0,
      7.9,
      4.85
     ],
     [
      9.25,
      0,
      9.25,
      4.85
     ],
     [
      0,
      4.85,
      12,
      4.85
     ],
     [
      2.6,
      4.85,
      2.6,
      6.9
     ],
     [
      0,
      6.9,
      2.6,
      6.9
     ],
     [
      2.2,
      6.9,
      2.2,
      11.2
     ]
    ],
    "doors": [
     [
      1.25,
      4.85,
      "h"
     ],
     [
      3.4,
      4.85,
      "h"
     ],
     [
      2.6,
      5.9,
      "v"
     ],
     [
      5.2,
      4.85,
      "h"
     ],
     [
      7,
      4.85,
      "h"
     ],
     [
      7.9,
      1.84,
      "v"
     ],
     [
      10.6,
      4.85,
      "h"
     ],
     [
      8.575,
      4.85,
      "h"
     ],
     [
      8.575,
      0.06,
      "h"
     ],
     [
      7.6,
      -0.65,
      "v"
     ],
     [
      10,
      -0.65,
      "v"
     ],
     [
      8.2,
      -1.3,
      "h"
     ],
     [
      9.35,
      -1.3,
      "h"
     ],
     [
      2.2,
      7.45,
      "v"
     ],
     [
      2.2,
      8.5,
      "v"
     ],
     [
      2.2,
      9.6,
      "v"
     ],
     [
      2.2,
      10.65,
      "v"
     ]
    ]
   },
   "4": {
    "title": "Piso 4",
    "sub": "Dos oficinas de gerencia, dos oficinas de equipo, un coworking pequeño y la sala grande en la esquina.",
    "zones": [
     {
      "id": "e4-of1",
      "x": 0,
      "y": 6.9,
      "w": 4.3,
      "h": 4.3,
      "kind": "hq_office",
      "name": "Oficina de gerencia 401",
      "short": "Gerencia 401",
      "area": "18,5 m²",
      "dims": "4,30 × 4,30 m",
      "yes": "Un solo escritorio de 2 m, silla ejecutiva y dos sillas al frente. Ventanal a la calle, frente de vidrio hacia el pasillo, puerta con código y red propia.",
      "no": "Bibliotecas, archivadores ni muebles de más.",
      "ops": "Es igual a la nuestra. Se arrienda con todo incluido o la usa quien dirija una de las empresas."
     },
     {
      "id": "e4-sala",
      "x": 7.9,
      "y": 6.9,
      "w": 4.1,
      "h": 4.3,
      "kind": "boardroom",
      "name": "Sala grande, 10 personas",
      "short": "Sala grande",
      "area": "17,6 m²",
      "dims": "4,10 × 4,30 m",
      "yes": "Es la mejor esquina del piso: vidrio de piso a techo hacia la calle y la carrera, mesa ovalada para 10, pantalla de 85 pulgadas, cámara que sigue la voz y micrófonos en el techo.",
      "no": "Cables sueltos ni doble pantalla.",
      "ops": "Viene en los planes de empresa. A otros se les alquila entre $150.000 y $190.000 la hora."
     },
     {
      "id": "e4-corr",
      "x": 2.6,
      "y": 4.85,
      "w": 9.4,
      "h": 2.05,
      "kind": "corridor",
      "tone": "core",
      "name": "Pasillo y sala de espera",
      "short": "Pasillo",
      "area": "19,3 m²",
      "dims": "9,40 × 2,05 m",
      "yes": "Hall de 2 m con dos sillones, agua y ventana a la carrera. Las oficinas del frente y la sala grande tienen vidrio de piso a techo y el coworking queda abierto, así que entra luz por los dos lados.",
      "no": "",
      "ops": "Nadie cruza una oficina para llegar a otra."
     },
     {
      "id": "e4-hq",
      "x": 4.3,
      "y": 6.9,
      "w": 3.6,
      "h": 4.3,
      "kind": "hq_office",
      "name": "Nuestra oficina",
      "short": "Nuestra oficina",
      "area": "15,5 m²",
      "dims": "3,60 × 4,30 m",
      "yes": "Un solo escritorio de 2 m, silla ejecutiva y dos sillas al frente. Ventanal a la calle, frente de vidrio, puerta con huella y la sala grande al lado.",
      "no": "Archivadores ni bibliotecas: los papeles y la caja fuerte van en el archivo del piso.",
      "ops": "Desde aquí se manejan el café, los consultorios, la fundación y los bares."
     },
     {
      "id": "e4-of2",
      "x": 9.25,
      "y": 0,
      "w": 2.75,
      "h": 4.85,
      "kind": "coworking",
      "name": "Coworking del piso 4",
      "short": "Coworking",
      "area": "13,3 m²",
      "dims": "2,75 × 4,85 m",
      "yes": "Una mesa larga para seis personas, abierta al pasillo y con ventana a la carrera. Sirve para tener cerca a la gente que se necesite arriba.",
      "no": "Puertas ni muros hacia el pasillo.",
      "ops": "Es el espacio guardado para la segunda escalera. Por eso solo lleva una mesa, que se mueve en un día."
     },
     {
      "id": "e4-of3",
      "x": 6,
      "y": -6.3,
      "w": 2.9,
      "h": 5,
      "kind": "office_unit",
      "name": "Oficina de tecnología 403",
      "short": "Tecnología",
      "area": "14,5 m²",
      "dims": "2,90 × 5,00 m",
      "yes": "Seis escritorios de 1,20 m en dos filas, contra los muros, con pantalla y silla de trabajo. Ventana al patio, frente de vidrio y puerta con código.",
      "no": "Sofás, archivadores ni sillas de visita: aquí se trabaja y no se recibe gente.",
      "ops": "Para un equipo de hasta seis personas. El muro con la 404 se puede quitar para tener doce puestos juntos."
     },
     {
      "id": "e4-of4",
      "x": 8.9,
      "y": -6.3,
      "w": 3.1,
      "h": 5,
      "kind": "office_unit",
      "name": "Oficina de finanzas 404",
      "short": "Finanzas",
      "area": "15,5 m²",
      "dims": "3,10 × 5,00 m",
      "yes": "Seis escritorios de 1,20 m en dos filas, con pantalla y silla de trabajo. Ventana a la carrera, frente de vidrio y puerta con código.",
      "no": "Sofás, archivadores ni sillas de visita: aquí se trabaja y no se recibe gente.",
      "ops": "Para un equipo de hasta seis personas. El muro con la 403 se puede quitar para tener doce puestos juntos."
     },
     {
      "id": "e4-pas",
      "x": 7.9,
      "y": 0,
      "w": 1.35,
      "h": 4.85,
      "kind": "corridor",
      "tone": "core",
      "name": "Paso a la parte de atrás",
      "short": "Paso",
      "area": "6,5 m²",
      "dims": "1,35 × 4,85 m",
      "yes": "Lleva a tecnología y finanzas, con la cocineta abierta a un lado. Mide 1,23 m libres.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-hall2",
      "x": 7.6,
      "y": -1.3,
      "w": 2.4,
      "h": 1.3,
      "kind": "corridor",
      "tone": "core",
      "name": "Llegada a la parte de atrás",
      "short": "Llegada",
      "area": "3,1 m²",
      "dims": "2,40 × 1,30 m",
      "yes": "Reparte a tecnología y finanzas, que tienen frente de vidrio y dejan pasar la luz.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-aseo",
      "x": 6,
      "y": -1.3,
      "w": 1.6,
      "h": 1.3,
      "kind": "trash_store",
      "tone": "core",
      "name": "Cuarto de aseo",
      "short": "Aseo",
      "area": "2,1 m²",
      "dims": "1,60 × 1,30 m",
      "yes": "Poceta, estantes y extractor.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-dep",
      "x": 10,
      "y": -1.3,
      "w": 2,
      "h": 1.3,
      "kind": "storage",
      "name": "Archivo",
      "short": "Archivo",
      "area": "2,6 m²",
      "dims": "2,00 × 1,30 m",
      "yes": "Estantes con llave y caja fuerte para las oficinas.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-bh",
      "x": 4.3,
      "y": 0,
      "w": 1.8,
      "h": 4.85,
      "kind": "wc_exec_shower",
      "tone": "core",
      "name": "Baño accesible con ducha",
      "short": "Con ducha",
      "area": "8,7 m²",
      "dims": "1,80 × 4,85 m",
      "yes": "Giro libre de 1,50 m, barras de apoyo, ducha a ras de piso y ventana al patio.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-bm",
      "x": 6.1,
      "y": 2.45,
      "w": 1.8,
      "h": 2.4,
      "kind": "wc_women_corp",
      "tone": "core",
      "name": "Baño de visitas",
      "short": "Visitas",
      "area": "4,3 m²",
      "dims": "1,80 × 2,40 m",
      "yes": "Sanitario y lavamanos, con extractor al ducto.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e4-coc",
      "x": 6.1,
      "y": 0,
      "w": 1.8,
      "h": 2.45,
      "kind": "storage",
      "name": "Cocineta",
      "short": "Cocineta",
      "area": "4,4 m²",
      "dims": "1,80 × 2,45 m",
      "yes": "Abierta al paso, sin puerta. Mesón con lavaplatos, nevera, cafetera y microondas.",
      "no": "Estufa.",
      "ops": "La comparten las oficinas y el coworking del piso."
     },
     {
      "id": "e4-vest",
      "x": 0,
      "y": 4.85,
      "w": 2.6,
      "h": 2.05,
      "kind": "corridor",
      "tone": "core",
      "name": "Vestíbulo de la escalera",
      "short": "Vestíbulo",
      "area": "5,3 m²",
      "dims": "2,60 × 2,05 m",
      "yes": "Cuarto cerrado entre el piso y la escalera, con dos puertas cortafuego. Detiene el humo y deja espacio para que espere una silla de ruedas.",
      "no": "Muebles, cajas ni canecas: es la ruta de salida.",
      "ops": "Desde seis pisos la norma pide una escalera a prueba de humo. Se deja hecha desde ahora para no romper después."
     },
     {
      "id": "e4-core",
      "x": 0,
      "y": 0,
      "w": 4.3,
      "h": 4.85,
      "kind": "core",
      "tone": "core",
      "name": "Escalera y ascensor",
      "short": "Escalera y ascensor",
      "area": "20,9 m²",
      "dims": "4,30 × 4,85 m",
      "yes": "Escalera cerrada con tramos y descansos de 1,20 m libres y ventana al patio. Al lado, ascensor para seis personas, con los ductos detrás.",
      "no": "",
      "ops": "Se entra con llavero. La puerta de la escalera siempre deja salir y de noche no deja volver a entrar."
     }
    ],
    "walls": [
     [
      6,
      0.06,
      12,
      0.06
     ],
     [
      6,
      -1.3,
      12,
      -1.3
     ],
     [
      7.6,
      -1.3,
      7.6,
      0
     ],
     [
      10,
      -1.3,
      10,
      0
     ],
     [
      8.9,
      -6.3,
      8.9,
      -1.3
     ],
     [
      4.3,
      0,
      4.3,
      4.85
     ],
     [
      6.1,
      0,
      6.1,
      4.85
     ],
     [
      6.1,
      2.45,
      7.9,
      2.45
     ],
     [
      7.9,
      2.45,
      7.9,
      4.85
     ],
     [
      9.25,
      0,
      9.25,
      4.85
     ],
     [
      0,
      4.85,
      9.25,
      4.85
     ],
     [
      2.6,
      4.85,
      2.6,
      6.9
     ],
     [
      0,
      6.9,
      12,
      6.9
     ],
     [
      4.3,
      6.9,
      4.3,
      11.2
     ],
     [
      7.9,
      6.9,
      7.9,
      11.2
     ],
     [
      7.9,
      0,
      7.9,
      0.15
     ]
    ],
    "doors": [
     [
      1.25,
      4.85,
      "h"
     ],
     [
      3.4,
      4.85,
      "h"
     ],
     [
      2.6,
      5.9,
      "v"
     ],
     [
      5.2,
      4.85,
      "h"
     ],
     [
      7,
      4.85,
      "h"
     ],
     [
      8.575,
      4.85,
      "h"
     ],
     [
      8.575,
      0.06,
      "h"
     ],
     [
      7.6,
      -0.65,
      "v"
     ],
     [
      10,
      -0.65,
      "v"
     ],
     [
      8.2,
      -1.3,
      "h"
     ],
     [
      9.45,
      -1.3,
      "h"
     ],
     [
      3.6,
      6.9,
      "h"
     ],
     [
      4.95,
      6.9,
      "h"
     ],
     [
      8.75,
      6.9,
      "h"
     ]
    ]
   },
   "5": {
    "title": "Piso 5",
    "sub": "Casa Tardeo Rooftop, con terraza, zona cubierta y salón. Máximo 60 personas.",
    "zones": [
     {
      "id": "e5-perg",
      "x": 2.6,
      "y": 6.9,
      "w": 4.8,
      "h": 4.3,
      "kind": "rooftop_pergola",
      "name": "Pérgola con fogata",
      "short": "Pérgola",
      "area": "20,6 m²",
      "dims": "4,80 × 4,30 m",
      "yes": "Pérgola de acero atornillada, que se puede desmontar, con vigas de madera clara y vidrio encima. Sofás de exterior, fogata de bioetanol, calentadores y mantas. Entre los butacos de la barra y los sofás queda un pasillo de 1,20 m o más, y otro de 1,00 m lleva a la terraza. En Bogotá hace entre 8 y 12 grados de noche y sin calor la gente se va temprano.",
      "no": "Gas ni llama bajo la pérgola sin visto bueno de Bomberos. Tampoco sillas altas junto al borde.",
      "ops": "De día es para los miembros. De jueves a sábado, de 4:30 a 11:30 p.m., es Casa Tardeo Rooftop. Las otras noches y los domingos se alquila para eventos."
     },
     {
      "id": "e5-mir",
      "x": 7.4,
      "y": 6.9,
      "w": 4.6,
      "h": 4.3,
      "kind": "rooftop_deck",
      "name": "Terraza de la esquina",
      "short": "Terraza",
      "area": "19,8 m²",
      "dims": "4,60 × 4,30 m",
      "yes": "Banca con cojines contra la jardinera y cinco mesas para dos, con vista a las dos calles. En el borde, jardinera de piedra clara y vidrio laminado de 1,80 m que corta el viento.",
      "no": "Butacos altos junto al borde ni parlantes hacia los vecinos.",
      "ops": "Máximo 60 personas en todo el piso, contando el salón."
     },
     {
      "id": "e5-bar",
      "x": 0,
      "y": 6.9,
      "w": 2.6,
      "h": 4.3,
      "kind": "rooftop_bar",
      "name": "Barra",
      "short": "Barra",
      "area": "11,2 m²",
      "dims": "2,60 × 4,30 m",
      "yes": "Barra de 3,80 m contra el muro del vecino, con techo propio, torre de cerveza, enfriadores, cámara sobre la caja y persiana de cierre.",
      "no": "Clientes detrás de la barra. De domingo a miércoles no quedan botellas a la vista.",
      "ops": "Queda en el mismo sitio cuando el piso se cierre y se vuelva gastrobar."
     },
     {
      "id": "e5-hall",
      "x": 2.6,
      "y": 4.85,
      "w": 9.4,
      "h": 2.05,
      "kind": "corridor",
      "name": "Zona cubierta",
      "short": "Zona cubierta",
      "area": "19,3 m²",
      "dims": "9,40 × 2,05 m",
      "yes": "Bajo techo firme: llegan la escalera y el ascensor, y hay dos mesas para dos detrás de un vidrio que da a la terraza, para los días de lluvia.",
      "no": "Cajas frente a la escalera.",
      "ops": "Aquí se cuenta cuánta gente hay."
     },
     {
      "id": "e5-bod",
      "x": 9.25,
      "y": 0,
      "w": 2.75,
      "h": 4.85,
      "kind": "storage",
      "name": "Cocineta de tapas frías y bodega",
      "short": "Cocineta y bodega",
      "area": "13,3 m²",
      "dims": "2,75 × 4,85 m",
      "yes": "Mesón de acero, lavaplatos, nevera, horno eléctrico pequeño y bodega con llave.",
      "no": "Estufa de gas ni campana.",
      "ops": "Es el espacio guardado para la segunda escalera. Si se construye, la cocineta pasa detrás de la barra y la bodega baja a otro piso."
     },
     {
      "id": "e5-salon",
      "x": 6,
      "y": -5.3,
      "w": 6,
      "h": 4,
      "kind": "lounge",
      "name": "Salón cubierto",
      "short": "Salón",
      "area": "24,0 m²",
      "dims": "6,00 × 4,00 m",
      "yes": "Vidrio de piso a techo hacia el jardín del fondo, el patio y la carrera. Banca con dos mesas para dos bajo el letrero, dos mesas para dos junto al patio y dos mesas de cuatro: 16 puestos. El techo absorbe el ruido. Para noches de lluvia, almuerzos y eventos pequeños.",
      "no": "Música alta: es un sitio para conversar.",
      "ops": "De día sirve para reuniones y talleres. Se alquila solo, sin cerrar la terraza."
     },
     {
      "id": "e5-jar",
      "x": 6,
      "y": -6.3,
      "w": 6,
      "h": 1,
      "kind": "patio",
      "name": "Jardín de luz",
      "short": "Jardín",
      "area": "6,0 m²",
      "dims": "6,00 × 1,00 m",
      "yes": "Franja angosta con techo de vidrio, piedra clara y pocas matas de sombra. Le da luz natural al fondo del salón. Una hoja del vidrio corre para regar y limpiar.",
      "no": "Ventanas en el muro del fondo: ahí empieza el predio vecino y la ley no deja abrir vista hacia él.",
      "ops": "Si el edificio sube, esta franja se deja libre en los pisos nuevos para que siga entrando la luz."
     },
     {
      "id": "e5-pas",
      "x": 7.9,
      "y": 0,
      "w": 1.35,
      "h": 4.85,
      "kind": "corridor",
      "tone": "core",
      "name": "Paso a la parte de atrás",
      "short": "Paso",
      "area": "6,5 m²",
      "dims": "1,35 × 4,85 m",
      "yes": "Lleva al salón y al baño de mujeres. Mide 1,23 m libres.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-hall2",
      "x": 7.6,
      "y": -1.3,
      "w": 2.4,
      "h": 1.3,
      "kind": "corridor",
      "tone": "core",
      "name": "Llegada a la parte de atrás",
      "short": "Llegada",
      "area": "3,1 m²",
      "dims": "2,40 × 1,30 m",
      "yes": "Puerta doble de vidrio al salón cubierto.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-aseo",
      "x": 6,
      "y": -1.3,
      "w": 1.6,
      "h": 1.3,
      "kind": "trash_store",
      "tone": "core",
      "name": "Cuarto de aseo",
      "short": "Aseo",
      "area": "2,1 m²",
      "dims": "1,60 × 1,30 m",
      "yes": "Poceta, estantes y extractor.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-dep",
      "x": 10,
      "y": -1.3,
      "w": 2,
      "h": 1.3,
      "kind": "storage",
      "name": "Sillas y manteles",
      "short": "Depósito",
      "area": "2,6 m²",
      "dims": "2,00 × 1,30 m",
      "yes": "Sillas de más, manteles y equipo de los eventos.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-bh",
      "x": 6.1,
      "y": 0,
      "w": 1.8,
      "h": 2.75,
      "kind": "wc_vandal",
      "tone": "core",
      "name": "Baño de hombres",
      "short": "Hombres",
      "area": "5,0 m²",
      "dims": "1,80 × 2,75 m",
      "yes": "Dos cabinas cerradas de piso a techo y mesón de piedra de pared a pared con dos lavamanos, espejo iluminado y extractor al ducto. Se entra por el pasillo, sin puerta.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-bano",
      "x": 6.1,
      "y": 2.75,
      "w": 1.8,
      "h": 2.1,
      "kind": "wc_vandal",
      "tone": "core",
      "name": "Baño accesible",
      "short": "Accesible",
      "area": "3,8 m²",
      "dims": "1,80 × 2,10 m",
      "yes": "Giro libre de 1,50 m, puerta de 0,95 m hacia afuera, barras de apoyo y extractor.",
      "no": "",
      "ops": ""
     },
     {
      "id": "e5-bm",
      "x": 4.3,
      "y": 0,
      "w": 1.8,
      "h": 4.85,
      "kind": "wc_vandal",
      "tone": "core",
      "name": "Baño de mujeres",
      "short": "Mujeres",
      "area": "8,7 m²",
      "dims": "1,80 × 4,85 m",
      "yes": "Dos cabinas cerradas de piso a techo, mesón de piedra de 2,40 m con tres lavamanos, espejo iluminado de lado a lado y ventana al patio.",
      "no": "",
      "ops": "En el piso hay cinco sanitarios para máximo 60 personas."
     },
     {
      "id": "e5-vest",
      "x": 0,
      "y": 4.85,
      "w": 2.6,
      "h": 2.05,
      "kind": "corridor",
      "tone": "core",
      "name": "Vestíbulo de la escalera",
      "short": "Vestíbulo",
      "area": "5,3 m²",
      "dims": "2,60 × 2,05 m",
      "yes": "Cuarto cerrado entre el piso y la escalera, con dos puertas cortafuego. Detiene el humo y deja espacio para que espere una silla de ruedas.",
      "no": "Muebles, cajas ni canecas: es la ruta de salida.",
      "ops": "Desde seis pisos la norma pide una escalera a prueba de humo. Se deja hecha desde ahora para no romper después."
     },
     {
      "id": "e5-core",
      "x": 0,
      "y": 0,
      "w": 4.3,
      "h": 4.85,
      "kind": "core",
      "tone": "core",
      "name": "Escalera y ascensor",
      "short": "Escalera y ascensor",
      "area": "20,9 m²",
      "dims": "4,30 × 4,85 m",
      "yes": "Escalera cerrada con tramos y descansos de 1,20 m libres y ventana al patio. Al lado, ascensor para seis personas, con los ductos detrás.",
      "no": "",
      "ops": "La escalera y el ascensor se dejan listos para seguir subiendo. Desde las 5 p.m. los invitados solo pueden marcar los pisos 1 y 5."
     }
    ],
    "walls": [
     [
      6,
      0.06,
      12,
      0.06
     ],
     [
      6,
      -1.3,
      12,
      -1.3
     ],
     [
      7.6,
      -1.3,
      7.6,
      0
     ],
     [
      10,
      -1.3,
      10,
      0
     ],
     [
      4.3,
      0,
      4.3,
      4.85
     ],
     [
      6.1,
      2.75,
      7.9,
      2.75
     ],
     [
      6.1,
      0,
      6.1,
      4.85
     ],
     [
      7.9,
      0,
      7.9,
      4.85
     ],
     [
      9.25,
      0,
      9.25,
      4.85
     ],
     [
      0,
      4.85,
      12,
      4.85
     ],
     [
      2.6,
      4.85,
      2.6,
      6.9
     ],
     [
      0,
      6.9,
      2.6,
      6.9
     ]
    ],
    "doors": [
     [
      1.25,
      4.85,
      "h"
     ],
     [
      3.4,
      4.85,
      "h"
     ],
     [
      2.6,
      5.9,
      "v"
     ],
     [
      5.2,
      4.85,
      "h"
     ],
     [
      7,
      4.85,
      "h"
     ],
     [
      7.9,
      1.84,
      "v"
     ],
     [
      10.6,
      4.85,
      "h"
     ],
     [
      8.575,
      4.85,
      "h"
     ],
     [
      8.575,
      0.06,
      "h"
     ],
     [
      7.6,
      -0.65,
      "v"
     ],
     [
      10,
      -0.65,
      "v"
     ],
     [
      8.8,
      -1.3,
      "h"
     ]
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
      19.8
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
      22.475,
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
      5.85,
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
      "yes": "Colchonetas, barras paralelas, pelotas, camilla, bicicleta y espejo. Puerta-ventana al patio con sombra para practicar marcha afuera en las mañanas frescas. La luz entra por el techo, sin calor.",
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
      "yes": "2 puestos de trabajo (coordinador de la sede y asesora de empleo), archivo con llave y claraboya.",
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
      "name": "Casa Tardeo Café, interno",
      "short": "Café interno",
      "yes": "Barra de 2,40 m con cuatro butacos y, detrás, 80 cm para quien atiende y un mesón con máquina de café, vitrina de pan y nevera. Al lado, el punto de copias. Queda detrás de la recepción.",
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
      "yes": "Puerta de vidrio a nivel del andén, metida 95 cm: abre hacia afuera sin estorbarle a quien pasa. Un solo mesón de recepción para toda la sede, con una parte baja. Diez sillas, rincón para niños y aire acondicionado.",
      "no": "Vitrina a la calle: el vidrio va esmerilado, detrás de una celosía de barro.",
      "ops": "En recepción se entrega el carné y se abre el torniquete que corresponde.",
      "area": "27,4 m²",
      "dims": "10,00 × 3,00 m, menos el nicho de la puerta"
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
      10.7,
      6.5,
      10.7
     ],
     [
      3.5,
      10.7,
      3.5,
      14
     ],
     [
      6.5,
      10.7,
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
      12.975,
      "h"
     ],
     [
      4.05,
      10.7,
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
      0.7,
      12.975,
      "h"
     ],
     [
      9.3,
      12.975,
      "h"
     ],
     [
      1.25,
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
      "yes": "Barra de 6 m de largo y 1,05 m de alto, con tapa de piedra gris clara, frente de roble claro liso y luz cálida por debajo. Ocho butacos tapizados en verde, con espaldar y apoyo para los pies. Debajo hay ganchos para el bolso y tomas USB.",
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
      "area": "12,9 m²",
      "dims": "4,80 × 3,00 m, menos la esquina de la entrada",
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
      "area": "8,5 m²",
      "dims": "3,50 × 2,80 m, menos el nicho de la salida",
      "yes": "Banca de 2 m contra el ventanal con dos mesas y dos sillas: seis puestos con vista a la calle. Quedan 1,30 m libres hacia la salida.",
      "no": "Mesas frente a la puerta de emergencia, que nunca se cierra con llave cuando hay gente.",
      "ops": "El ventanal es fijo y aísla el ruido. La puerta de emergencia queda metida 95 cm: abre hacia afuera con solo empujarla y no golpea a quien pasa por el andén."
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
      "area": "8,5 m²",
      "dims": "3,50 × 2,80 m, menos el nicho de la salida",
      "yes": "Banca de 2 m contra el ventanal con dos mesas y dos sillas: seis puestos para parejas o grupos pequeños. Quedan 1,30 m libres hacia la salida.",
      "no": "Parlantes hacia el vidrio ni mesas frente a la puerta de emergencia.",
      "ops": "La puerta de emergencia queda metida 95 cm: abre hacia afuera con solo empujarla y no golpea a quien pasa por el andén."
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
      "yes": "Dos orinales con divisor, una cabina con gancho, lavamanos de piedra con pulsador y sifón central.",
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
      "yes": "Dos cabinas al fondo con puerta de roble claro y gancho para el bolso, mesón de piedra con dos lavamanos a la derecha y espejo de cuerpo entero a la izquierda.",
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
     },
     {
      "id": "b-acc",
      "x": 3.5,
      "y": 10.7,
      "w": 3,
      "h": 3.3,
      "kind": "bar_entry",
      "name": "Entrada de doble puerta",
      "short": "Entrada",
      "area": "7,7 m²",
      "dims": "3,00 × 3,30 m, menos el nicho de la puerta",
      "yes": "Vestíbulo de 7,7 m² con dos puertas que no quedan una frente a la otra, para que el sonido no salga derecho a la calle. Perchero para chaquetas y sombrillas.",
      "no": "Las dos puertas abiertas al tiempo después de las 9 p.m.",
      "ops": "Hasta las 9 p.m. entra todo el mundo, los menores con un adulto. De jueves a sábado, después de esa hora, solo mayores de 18 con cédula. Aquí se cuentan las personas: máximo 85.",
      "over": 1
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
      10.65,
      5.4,
      10.65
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
      10.65,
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
      4.75,
      "v"
     ],
     [
      6.5,
      12.55,
      "v"
     ],
     [
      5.95,
      0,
      "h"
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
      "name": "Casa Tardeo Café",
      "short": "Casa Tardeo Café",
      "area": "16,1 m²",
      "dims": "3,50 × 4,60 m",
      "yes": "Barra de 2,70 m con frente de roble claro liso y tapa de piedra, máquina de espresso y vitrina. Atrás, repisas y 80 cm para trabajar. Al frente, repisa con cuatro butacos y un metro libre de paso. Afuera, dos mesas en el antejardín. Puerta de vidrio propia a la calle. Con baño y trastienda, el local mide 24,5 m².",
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
      "yes": "Poceta, nevera vertical y estantería de insumos.",
      "no": "",
      "ops": "Sin salida al hall del ascensor: la basura del café sale por la calle en el horario de recolección. Res. 2674/2013 (manipulación de alimentos)."
     },
     {
      "id": "r1-calle",
      "x": 3.5,
      "y": 10.65,
      "w": 1.9,
      "h": 2.35,
      "kind": "lobby",
      "name": "Entrada con citófono y buzones",
      "short": "Entrada",
      "area": "4,5 m²",
      "dims": "1,90 × 2,35 m",
      "yes": "El visitante toca el apartamento en la pantalla, suena arriba y en el celular, y le abren sin bajar. Ocho buzones, para las seis viviendas, el café y la administración, y debajo casilleros para paquetes.",
      "no": "Mensajeros más allá de esta zona sin autorización.",
      "ops": "La puerta de la calle abre con llavero, clave o desde el apartamento, y queda en cámara."
     },
     {
      "id": "r1-lobby",
      "x": 3.5,
      "y": 6,
      "w": 1.9,
      "h": 4.65,
      "kind": "lobby",
      "name": "Recibidor de los apartamentos",
      "short": "Recibidor",
      "area": "8,8 m²",
      "dims": "1,90 × 4,65 m",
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
      "yes": "Une la entrada con el ascensor, la escalera, las basuras y el paso hacia el garaje, los depósitos y el patio.",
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
      "yes": "Escalera cerrada con puerta cortafuego, tramos de 0,93 m y tres descansos iguales de anchos. La norma permite 0,90 m porque aquí viven menos de 50 personas. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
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
      "name": "Seis depósitos grandes",
      "short": "Depósitos",
      "area": "24,2 m²",
      "dims": "5,50 × 4,40 m",
      "yes": "Un cuarto con llave por vivienda, de 2,2 a 2,6 m², donde caben maletas, herramienta, un coche de bebé o una bicicleta. Van en dos filas con pasillo de 1,10 m al centro. Al fondo, en su propio cuarto, las bombas de agua.",
      "no": "Líquidos inflamables ni conexiones de gas.",
      "ops": "Cada depósito se vende o se arrienda con su apartamento y sube su valor."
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
      "ops": "Ventila al patio. Por aquí también se sale al patio de atrás, que es de todos."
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
      7,
      4.6
     ],
     [
      10,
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
      "yes": "Escalera cerrada en U con tramos de 0,93 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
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
      "yes": "Se entra a un solo espacio: cocineta y sala abiertas, con las ventanas al frente. Mesón de 2,0 m con lavaplatos, 2 puestos de inducción, nevera bajo mesón y lavadora-secadora. La cama queda al otro lado y no se ve desde la puerta.",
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
      "yes": "Ducha, sanitario y lavamanos; extractor de aire. Se entra desde la sala.",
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
      "yes": "Cama doble, clóset, sofá, mesa para 2 y escritorio, con tres ventanas grandes al patio verde: el más silencioso del edificio.",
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
      4.3,
      4.6
     ],
     [
      9,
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
      9,
      0,
      9,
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
      9.5,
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
      "yes": "Escalera cerrada en U con tramos de 0,93 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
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
      "yes": "Se entra al apartamento por aquí. Cocina en L con muebles blanco mate sin manijas y torre de roble claro, mesón y salpicadero de cuarzo blanco veteado, luz LED bajo las alacenas, estufa de inducción, horno empotrado, nevera panelada y alacenas hasta el techo. El mesón sigue como barra de desayuno para 2 con butacos tapizados en verde salvia, abierta a la sala.",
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
      "yes": "Une la sala con el estudio, la alcoba principal y el baño. Clóset de lavadora-secadora apilada con puertas de roble claro, piso de roble en espiga y luz de piso con sensor para la noche.",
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
      "yes": "Ducha a ras de piso sin escalón al fondo, con vidrio fijo de perfil negro, rejilla lineal, ducha de techo y de mano, nicho iluminado y barra de apoyo. Mueble de lavamanos flotante de roble claro con espejo redondo iluminado y sanitario suspendido. Porcelanato antideslizante tipo piedra y una pared en azulejo verde salvia.",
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
      "yes": "Sofá cama tapizado, escritorio de roble claro contra la ventana con repisas flotantes y clóset. Hacia la sala tiene una puerta corrediza de vidrio de 2,40 m con perfil negro y cortina: abierta amplía la sala, cerrada es una alcoba con su puerta al pasillo y su ventana a la calle.",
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
      "yes": "Cama queen con cabecero alto tapizado en lino contra el muro izquierdo y luz LED cálida detrás; mesas de noche flotantes de roble claro con lámparas colgantes de vidrio ámbar. Clóset de piso a techo de 1,60 m en roble claro sin manijas, a la derecha al entrar. Butaca de lectura junto al ventanal de piso a techo con cortinas gruesas y visillo; vidrio acústico. Quedan 0,78 m libres al pie de la cama.",
      "no": "",
      "ops": "Sin mesas de noche de esquinas filosas ni tapetes que se doblen: tapete grande de lana bajo la cama."
     },
     {
      "id": "r3-b-pas",
      "x": 9,
      "y": 4.6,
      "w": 1,
      "h": 1.8,
      "kind": "corridor",
      "tone": "core",
      "name": "302, paso a las alcobas",
      "short": "Paso",
      "area": "1,8 m²",
      "dims": "1,00 × 1,80 m",
      "yes": "Las dos alcobas y el baño quedan juntos, al fondo y lejos de la entrada.",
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
      "x": 9,
      "y": 0,
      "w": 3,
      "h": 4.6,
      "kind": "apt_studio",
      "name": "302, alcoba al patio",
      "short": "Alcoba",
      "area": "13,8 m²",
      "dims": "3,00 × 4,60 m",
      "yes": "Cama doble, clóset de 1,80 m y ventana al patio: la alcoba más silenciosa del piso.",
      "no": "",
      "ops": ""
     },
     {
      "id": "r3-b-coc",
      "x": 4.3,
      "y": 4.6,
      "w": 4.7,
      "h": 1.8,
      "kind": "kitchen_home",
      "name": "302, entrada y cocina",
      "short": "Cocina",
      "area": "8,5 m²",
      "dims": "4,70 × 1,80 m",
      "yes": "Se entra a la zona social. Cocina de 3,35 m contra el muro, con lavaplatos, inducción, lavadora-secadora y nevera panelada, y una isla de 2,20 m con tres butacos que mira a la sala.",
      "no": "",
      "ops": "Sin gas pesado; extractor con ducto a cubierta. Arriendo del apartamento completo unos $2,8M al mes con su parqueadero."
     },
     {
      "id": "r3-b-sala",
      "x": 4.3,
      "y": 0,
      "w": 4.7,
      "h": 4.6,
      "kind": "apt_social",
      "name": "302, sala y comedor",
      "short": "Sala 302",
      "area": "21,6 m²",
      "dims": "4,70 × 4,60 m",
      "yes": "Comedor redondo para 4 y sala con dos ventanales al patio verde. Con la cocina suma 30 m² sin muros.",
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
      "yes": "Alcoba amplia a la calle con clóset y escritorio. Queda frente al baño.",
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
      6.2,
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
      "yes": "Escalera cerrada en U con tramos de 0,93 m y puerta cortafuego. Ascensor para seis personas, con cabina de 1,10 × 1,40 m donde cabe una silla de ruedas.",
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
      "yes": "Una sola puerta separa la sala de las alcobas. Pasada esa puerta, el hall y el pasillo son un mismo espacio.",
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
      "yes": "Mueble de doble lavamanos de 1,40 m con espejo iluminado, ducha de piso a techo de 1,84 × 0,98 m con división de vidrio y sanitario aparte.",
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
 },
 "rop": {
  "wM": 8,
  "hM": 16,
  "levels": {
   "1": {
    "topLabel": "Muro del fondo",
    "botLabel": "Avenida, 8 m de frente",
    "title": "El local",
    "sub": "Entrada abierta, promociones por el centro, paredes llenas de ropa y vestidores al fondo.",
    "walls": [
     [
      0,
      3,
      8,
      3
     ],
     [
      4.9,
      0,
      4.9,
      3
     ],
     [
      6.1,
      0,
      6.1,
      3
     ]
    ],
    "doors": [
     [
      4,
      16,
      "h"
     ],
     [
      5.5,
      3,
      "h"
     ],
     [
      4.9,
      1.5,
      "v"
     ],
     [
      6.1,
      2.1,
      "v"
     ]
    ],
    "zones": [
     {
      "id": "t-nue",
      "x": 0,
      "y": 11.5,
      "w": 5.6,
      "h": 3,
      "kind": "shop",
      "name": "Lo nuevo",
      "short": "Lo nuevo",
      "area": "16,8 m²",
      "dims": "5,60 × 3,00 m",
      "yes": "Lo primero que se ve al entrar: dos mesas de 1,30 × 0,70 m con lo que llegó esa semana y la pared llena, con 2,80 m de percheros en dos alturas y conjuntos armados arriba, hasta los 3 m.",
      "no": "Ropa en cajas o en el piso.",
      "ops": "Se cambia cada lunes. Lo que no se vende en tres semanas pasa a promociones."
     },
     {
      "id": "t-caja",
      "x": 5.6,
      "y": 11.5,
      "w": 2.4,
      "h": 3,
      "kind": "shop",
      "name": "Caja",
      "short": "Caja",
      "area": "7,2 m²",
      "dims": "2,40 × 3,00 m",
      "yes": "Mostrador de vidrio de 1,90 m con gorras, correas y billeteras a la vista, y una parte a 80 cm de alto para quien va en silla de ruedas. Detrás, los bolsos más caros. Desde aquí se ven la entrada y el pasillo.",
      "no": "La caja al fondo, donde no se ve quién sale.",
      "ops": "Se recibe efectivo, tarjeta, Nequi y Daviplata. Todo queda registrado en el sistema."
     },
     {
      "id": "t-dama",
      "x": 0,
      "y": 8,
      "w": 2.7,
      "h": 3.5,
      "kind": "shop",
      "name": "Ropa de mujer",
      "short": "Mujer",
      "area": "9,5 m²",
      "dims": "2,70 × 3,50 m",
      "yes": "Pared de 3,30 m con dos alturas de percheros y conjuntos armados arriba. Al frente, un perchero de 2,60 m que se usa por los dos lados. Blusas, conjuntos, jeans, vestidos y chaquetas.",
      "no": "Percheros del centro de más de 1,40 m de alto: tapan la vista.",
      "ops": "Queda al lado de lo nuevo, que casi siempre es de mujer."
     },
     {
      "id": "t-prom",
      "x": 2.7,
      "y": 5.6,
      "w": 2.6,
      "h": 5.9,
      "kind": "shop",
      "name": "Promociones",
      "short": "Promociones",
      "area": "15,3 m²",
      "dims": "2,60 × 5,90 m",
      "yes": "Fila de percheros de 5,00 m por el centro de la tienda, de 1,40 m de alto y con carteles grandes de precio. A cada lado queda un metro libre para caminar.",
      "no": "Carteles sin precio.",
      "ops": "Una promoción distinta cada semana: dos por un precio, últimas tallas y ropa del mes pasado."
     },
     {
      "id": "t-nin",
      "x": 0,
      "y": 5.6,
      "w": 2.7,
      "h": 2.4,
      "kind": "shop",
      "name": "Ropa de niños",
      "short": "Niños",
      "area": "6,5 m²",
      "dims": "2,70 × 2,40 m",
      "yes": "Pared de 2,00 m con percheros en dos alturas y un perchero bajo de 1,60 m. Conjuntos, sudaderas y chaquetas. Queda frente a los vestidores.",
      "no": "Ganchos metálicos con punta a la altura de los niños.",
      "ops": "En enero crece por el colegio y en diciembre por la Navidad."
     },
     {
      "id": "t-hom",
      "x": 5.3,
      "y": 5.6,
      "w": 2.7,
      "h": 3.6,
      "kind": "shop",
      "name": "Ropa de hombre",
      "short": "Hombre",
      "area": "9,7 m²",
      "dims": "2,70 × 3,60 m",
      "yes": "Pared de 3,35 m con dos alturas de percheros y conjuntos armados arriba. Al frente, un perchero de 2,70 m por los dos lados. Camisetas, busos, chaquetas y joggers.",
      "no": "",
      "ops": "Tallas marcadas de la S a la XXL. Lo que más se vende se repone todos los días."
     },
     {
      "id": "t-bol",
      "x": 5.3,
      "y": 9.2,
      "w": 2.7,
      "h": 2.3,
      "kind": "shop",
      "name": "Bolsos y gorras",
      "short": "Bolsos",
      "area": "6,2 m²",
      "dims": "2,70 × 2,30 m",
      "yes": "Pared de 2,10 m con bolsos, morrales y gorras colgados en malla metálica hasta arriba, y una mesa de 0,85 × 1,40 m.",
      "no": "",
      "ops": "Va al lado de la caja, para tenerlos a la vista."
     },
     {
      "id": "t-jean",
      "x": 4.9,
      "y": 3,
      "w": 3.1,
      "h": 2.6,
      "kind": "shop",
      "name": "Pared de jeans",
      "short": "Jeans",
      "area": "8,1 m²",
      "dims": "3,10 × 2,60 m",
      "yes": "Estantería en L hasta 2,40 m con los jeans doblados por talla, unos colgados al frente para ver el corte y un espejo grande.",
      "no": "",
      "ops": "Está al lado de los vestidores porque el jean es lo que más se mide la gente."
     },
     {
      "id": "t-prob",
      "x": 0,
      "y": 3,
      "w": 4.9,
      "h": 2.6,
      "kind": "shop",
      "name": "Vestidores",
      "short": "Vestidores",
      "area": "12,7 m²",
      "dims": "4,90 × 2,60 m",
      "yes": "Cuatro vestidores con cortina: tres de 1,00 × 1,20 m y uno de 1,60 × 1,60 m para silla de ruedas o para entrar con niños. Espejo, banca y ganchos. Afuera, una banca para quien espera.",
      "no": "Cámaras o espejos que dejen ver hacia adentro.",
      "ops": "Se entra máximo con cinco prendas y quien atiende las cuenta."
     },
     {
      "id": "t-ent",
      "x": 2.4,
      "y": 14.5,
      "w": 3.2,
      "h": 1.5,
      "kind": "shop",
      "name": "Entrada",
      "short": "Entrada",
      "area": "4,8 m²",
      "dims": "3,20 × 1,50 m",
      "yes": "Abierta a la avenida, de 3,20 m de ancho y sin escalón. No tiene puerta de vidrio: de noche baja una cortina metálica.",
      "no": "Percheros o maniquíes en el andén, que es espacio público.",
      "ops": "En fines de semana y temporada, una persona recibe en la entrada."
     },
     {
      "id": "t-vi",
      "x": 0,
      "y": 14.5,
      "w": 2.4,
      "h": 1.5,
      "kind": "shop",
      "name": "Vitrina de mujer",
      "short": "Vitrina",
      "area": "3,6 m²",
      "dims": "2,40 × 1,50 m",
      "yes": "Dos maniquíes con conjuntos completos y el precio grande. Arriba cuelgan más prendas.",
      "no": "Vidrio tapado con avisos viejos.",
      "ops": "Se cambia cada semana."
     },
     {
      "id": "t-vd",
      "x": 5.6,
      "y": 14.5,
      "w": 2.4,
      "h": 1.5,
      "kind": "shop",
      "name": "Vitrina de hombre y niños",
      "short": "Vitrina",
      "area": "3,6 m²",
      "dims": "2,40 × 1,50 m",
      "yes": "Dos maniquíes, uno de hombre y uno de niño, con el precio grande. Arriba cuelgan más prendas.",
      "no": "Vidrio tapado con avisos viejos.",
      "ops": "Se cambia el mismo día que la otra."
     },
     {
      "id": "t-bod",
      "x": 0,
      "y": 0,
      "w": 4.9,
      "h": 3,
      "kind": "shop",
      "name": "Bodega",
      "short": "Bodega",
      "area": "14,7 m²",
      "dims": "4,90 × 3,00 m",
      "yes": "Estantería de 50 cm de fondo en dos paredes, hasta 2,40 m, para unas 500 prendas. Mesa para marcar precios y casilleros para quienes trabajan.",
      "no": "Mercancía a menos de 50 cm del techo o tapando la puerta.",
      "ops": "Lo que llega se cuenta contra la factura, se marca y sale a la tienda el mismo día.",
      "tone": "core"
     },
     {
      "id": "t-paso",
      "x": 4.9,
      "y": 0,
      "w": 1.2,
      "h": 3,
      "kind": "shop",
      "name": "Paso a la bodega y al baño",
      "short": "Paso",
      "area": "3,6 m²",
      "dims": "1,20 × 3,00 m",
      "yes": "1,20 m de ancho, con puerta a la tienda. Aquí va el tablero eléctrico.",
      "no": "Cajas guardadas en el paso.",
      "ops": "La puerta permanece cerrada, con llave.",
      "tone": "core"
     },
     {
      "id": "t-bano",
      "x": 6.1,
      "y": 0,
      "w": 1.9,
      "h": 3,
      "kind": "shop",
      "name": "Baño accesible y aseo",
      "short": "Baño",
      "area": "5,7 m²",
      "dims": "1,90 × 3,00 m",
      "yes": "Inodoro, lavamanos, barras de apoyo y espacio para girar una silla de ruedas. La poceta de aseo queda en la esquina. Puerta corrediza de 0,95 m.",
      "no": "",
      "ops": "Lo usan quienes trabajan y se les presta a los clientes.",
      "tone": "core"
     }
    ]
   }
  }
 }
};
