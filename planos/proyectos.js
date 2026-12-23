// Datos de cada proyecto para las láminas: ejes, cortes, áreas, revisión de la norma y notas.
window.RADICAR = [
  "Formulario Único Nacional, con las direcciones de los vecinos.",
  "Certificado de libertad y tradición de máximo un mes.",
  "Cédula del propietario, o existencia y representación legal si es una empresa.",
  "Poder, si el trámite lo hace otra persona.",
  "Predial del último año, donde se vea la dirección.",
  "Matrícula profesional de quienes firman y su experiencia cuando se pida.",
  "Planos de arquitectura firmados: localización, plantas, cortes o alzados relacionados con la calle, fachadas, cubiertas y cuadro de áreas. <b>Este juego es la base.</b>",
  "Cálculos y planos estructurales firmados.",
  "Diseño de los elementos no estructurales.",
  "Estudio de suelos firmado.",
  "Si es obra nueva, el anexo de construcción sostenible."
];
window.PROYECTOS = {
  edif: {
    name: "Edificio de oficinas", use: "Café, consultorios, coworking, oficinas y terraza en Bogotá", scale: 50,
    lotText: "Por definir. Se dibujó para uno de 12 × 17,50 m, entre vecinos.",
    where: "Bogotá: Galerías, San Felipe, Barrios Unidos o Cedritos. El plano de localización con manzana, dirección y norte real se hace cuando se escoja el predio.",
    axes: [[0, 3, 7.3, 12], [0, 4.6, 11]], cut: { x: 4.2, y: 9 }, foot: ["Edificio de 5 pisos", "Altura 15,80 m"],
    entries: [[1.85, "Café"], [4.8, "Entrada"], [8.95, "Carros"]],
    areas: [["Lote", "210,0"], ["Piso 1", "132,0"], ["Piso 2", "132,0"], ["Piso 3", "132,0"], ["Piso 4", "132,0"], ["Piso 5, parte cubierta", "72,0"], ["Total construido", "600,0", 1], ["Terraza descubierta", "60,0"], ["Patio de atrás", "60,0"], ["Antejardín", "18,0"], ["Índice de ocupación", "0,63"], ["Índice de construcción", "2,86"]],
    norm: [
      ["Patio de atrás", "5 m si tiene de 4 a 6 pisos", "5,00 m", "Cumple"],
      ["Altura libre", "De 2,30 a 4,20 m", "2,92 m", "Cumple"],
      ["Baranda de terraza", "Hasta 1,80 m, con la mitad transparente", "Matera de 0,90 y vidrio hasta 2,10 m", "Ajustar"],
      ["Cupo de carro", "2,40 × 5,00 m", "2,40 de ancho; 4,85 libres de fondo", "Ajustar"],
      ["Cupo accesible", "3,70 × 5,00 m", "3,70 de ancho; 4,85 libres de fondo", "Ajustar"],
      ["Ancho del garaje", "Máximo la mitad del frente", "5,40 de 12 m", "Cumple"],
      ["Escalera", "Huella 28 cm, contrahuella hasta 18 cm", "28 y 17,8 cm", "Cumple"],
      ["Salidas de evacuación", "Según el número de personas de cada piso", "Una escalera", "Confirmar"],
      ["Pisos, usos y bar", "Según el predio", "5 pisos, con bar arriba", "Confirmar"],
      ["Antejardín", "Según el mapa CU-5.5; no se puede cerrar", "1,50 m, abierto", "Confirmar"]
    ],
    roof: ["Placa con pendiente del 2% e impermeabilización.", "El tanque y los equipos van detrás, donde no se ven desde la calle.", "La pérgola es de acero y queda abierta.", "Los desagües bajan por los muros de los lados y por los ductos de los baños."],
    heights: ["Entre pisos: 3,20 m.", "Libre bajo placa: 2,92 m.", "Escalera de 18 contrahuellas de 17,8 cm por piso.", "Altura al techo del piso 5: 15,80 m.", "Remate del ascensor: 17,20 m."],
    materials: ["Ladrillo cocido a la vista.", "Fajas y primer piso en concreto claro.", "Ventanas de aluminio negro con vidrio de seguridad.", "Portón metálico gris, perforado.", "Materas de ladrillo y vidrio en la terraza."],
    todo: ["Escoger el predio y ajustar los linderos.", "Dar 15 cm más de fondo al garaje: los cupos deben quedar de 5,00 m libres.", "Bajar la baranda de la terraza de 2,10 a 1,80 m o justificarla como cierre contra el ruido.", "Calcular cuántas personas caben por piso y confirmar si basta una escalera.", "Definir columnas, vigas y cimientos con el ingeniero estructural.", "Confirmar en SINUPOT los usos de consultorio, oficina y bar."],
    labels: {}
  },
  fund: {
    name: "Fundación Pasos Futuros", use: "Rehabilitación y formación para el trabajo en Neiva", scale: 100,
    lotText: "Por definir, en Neiva. Se dibujó para uno de 18 × 28,50 m, entre vecinos.",
    where: "Neiva, Huila. El plano de localización con manzana, dirección y norte real se hace cuando se escoja el predio.",
    axes: [[0, 5.5, 11, 18], [0, 5.2, 10.2, 14.7, 18, 23.5]], cut: { x: 10.7, y: 22 }, foot: ["Casa de un piso", "Altura 4,20 m"],
    entries: [[2.75, "Carros"], [10.5, "Entrada"], [16.75, "Motos"]],
    areas: [["Lote", "513,0"], ["Rehabilitación y consultorios", "84,7"], ["Aulas y sala de estudio", "89,6"], ["Dirección y coordinación", "36,4"], ["Recepción, torniquetes y café interno", "55,0"], ["Baños", "27,8"], ["Aseo, residuos, depósito y archivo", "31,5"], ["Pasillos", "54,0"], ["Garaje y motos", "44,0"], ["Total construido", "423,0", 1], ["Patio", "90,0"], ["Índice de ocupación", "0,82"], ["Índice de construcción", "0,82"]],
    norm: [
      ["Uso y ocupación del lote", "POT de Neiva, según el predio", "Un piso; ocupa el 82%", "Confirmar"],
      ["Retiros de frente y fondo", "POT de Neiva, según el predio", "0 al frente y 5,00 m atrás", "Confirmar"],
      ["Entrada", "Sin escalones", "A nivel del andén", "Cumple"],
      ["Baño accesible", "Al menos uno", "Uno, de 2,50 × 2,50 m", "Cumple"],
      ["Salidas", "Según el número de personas", "Una a la calle y tres al patio", "Confirmar"],
      ["Servicios de salud", "Habilitación con la Secretaría de Salud", "Sin urgencias", "Confirmar"],
      ["Aulas", "Convenio y visita del SENA", "Dos aulas y sala de estudio", "Confirmar"]
    ],
    roof: ["Cubierta liviana a dos aguas con aislante, por el calor de Neiva.", "Domos de luz sobre las terapias, las aulas, los pasillos y la recepción.", "Canales a los dos lados, escondidas detrás del muro.", "Alero de 0,90 m sobre la entrada."],
    heights: ["Libre: 3,60 m, para que el calor suba.", "Muro de fachada: 4,20 m.", "Puertas: 2,10 m.", "Piso a nivel del andén, sin escalones."],
    materials: ["Muro pañetado blanco y ladrillo.", "Celosía de barro delante de los vidrios: da sombra y no deja ver hacia adentro.", "Portón de carros verde.", "Reja verde para las motos.", "El café no se ve ni se anuncia en la fachada: es solo para quienes ya entraron."],
    todo: ["Escoger el predio y pedir el concepto de norma en la curaduría de Neiva.", "Confirmar el retiro de frente, el de fondo y cuánto se puede ocupar.", "Calcular cuántas personas caben y por dónde evacúan. El patio debe tener salida segura.", "Meter la entrada unos 90 cm para que sus puertas abran hacia afuera sin ocupar el andén, y confirmar si se permite el alero.", "Revisar con la Secretaría de Salud los consultorios y las salas de terapia.", "Definir columnas, cubierta y cimientos con el ingeniero estructural."],
    labels: {}
  },
  bar: {
    name: "Bar La Guarida", use: "Adecuación de un local existente", scale: 75, levels: { 1: "Planta del local" },
    lotText: "Por definir. Local de 10 × 14 m en el primer piso de un edificio existente.",
    where: "Local en primer piso, en una zona donde se permita bar con venta de licor. La localización se dibuja cuando se escoja el local.",
    axes: [[0, 3.5, 6.5, 10], [0, 2.5, 11.2, 14]], cut: { x: 5, y: 6 }, foot: ["Local en primer piso", "Altura libre 3,60 m"],
    entries: [[0.6, "Salida"], [5, "Entrada"], [9.4, "Salida"]],
    areas: [["Salón y reservado", "53,2"], ["Barra", "21,8"], ["Zona junto a las ventanas", "19,6"], ["Entrada", "8,4"], ["DJ", "6,0"], ["Cocineta y paso", "6,1"], ["Barriles y bodega", "8,0"], ["Baños", "17,0"], ["Total del local", "140,0", 1]],
    norm: [
      ["Uso del suelo", "Que el predio permita bar", "Se revisa antes de firmar arriendo", "Confirmar"],
      ["Tipo de licencia", "Adecuación, si el local tenía otro uso", "No cambia la estructura", "Confirmar"],
      ["Salidas", "Según el número de personas", "Entrada y dos salidas a la calle", "Confirmar"],
      ["Baño accesible", "Al menos uno", "Uno, de 1,80 × 2,50 m", "Cumple"],
      ["Entrada", "Sin escalones", "A nivel del andén, 1,80 m", "Cumple"],
      ["Puertas de salida", "Abrir hacia afuera sin ocupar el andén", "Abren hacia afuera, sobre el andén", "Ajustar"],
      ["Ruido", "Límite de la zona y de la hora", "Vestíbulo doble y techo acústico", "Confirmar"]
    ],
    roof: [], heights: ["Libre: 3,60 m.", "Cielo acústico colgado bajo la placa.", "Puertas: 2,10 m.", "Los pisos de arriba no se tocan."],
    materials: ["Ladrillo recuperado.", "Ventanas negras con vidrio de seguridad doble, para el ruido.", "Aviso iluminado sobre la entrada.", "Dos puertas de salida que abren con solo empujarlas."],
    todo: ["Escoger el local y medirlo.", "Meter la entrada y las dos salidas unos 90 cm para que abran hacia afuera sin ocupar el andén.", "Pedir el concepto de uso del suelo antes de firmar.", "Pedir los planos aprobados del edificio.", "Autorización de la copropiedad, si la hay.", "Estudio de ruido y diseño del extractor.", "Calcular cuántas personas caben sentadas y de pie."],
    labels: {}
  },
  res: {
    name: "Casa y renta", use: "Café, tres apartaestudios, dos apartamentos y una casa en Bogotá", scale: 75,
    lotText: "Por definir. Se dibujó para uno de 12 × 21,50 m, entre vecinos.",
    where: "Bogotá: Santa Margarita, Cedritos o Galerías. El plano de localización con manzana, dirección y norte real se hace cuando se escoja el predio.",
    axes: [[0, 4.3, 6.5, 12], [0, 4.6, 8.4, 13]], cut: { x: 1, y: 10 }, foot: ["Edificio de 4 pisos", "Altura 12,50 m"],
    entries: [[1.75, "Café"], [4.45, "Entrada"], [6.0, "Motos", -3], [9.3, "Carros"]],
    areas: [["Lote", "258,0"], ["Piso 1", "156,0"], ["Piso 2", "156,0"], ["Piso 3", "156,0"], ["Piso 4, sin la terraza", "138,5"], ["Total construido", "606,5", 1], ["Terraza del piso 4", "17,5"], ["Patio de atrás", "60,0"], ["Antejardín", "42,0"], ["Índice de ocupación", "0,60"], ["Índice de construcción", "2,35"]],
    norm: [
      ["Patio de atrás", "5 m si tiene de 4 a 6 pisos", "5,00 m", "Cumple"],
      ["Altura libre", "De 2,30 a 3,80 m", "3,52 y 2,62 m", "Cumple"],
      ["Área de vivienda", "36 m² con una o dos alcobas, 54 con tres", "La menor tiene 40 m²", "Cumple"],
      ["Ancho del garaje", "Máximo la mitad del frente", "4,80 de 12 m", "Cumple"],
      ["Entrada de carros", "Separada de la de personas", "Puertas distintas", "Cumple"],
      ["Escalera", "Huella 28 cm, contrahuella hasta 18 cm", "28 y 17,3 cm", "Cumple"],
      ["Descansos del piso 1", "Tan anchos como la escalera", "0,85 m con escalera de 1,20", "Ajustar"],
      ["Zonas comunes", "10 m² por cada 80 m² de vivienda, si hay propiedad horizontal", "Sin zona destinada", "Ajustar"],
      ["Antejardín", "Según el mapa CU-5.5; no se puede cerrar", "3,50 m, abierto", "Confirmar"],
      ["Pisos y uso del café", "Según el predio", "4 pisos con café", "Confirmar"]
    ],
    roof: ["Placa con pendiente del 2% e impermeabilización.", "Queda espacio para ocho paneles solares.", "La terraza del piso 4 tiene pérgola y baranda de vidrio de 1,10 m.", "Los baños sin ventana ventilan por ductos hasta la cubierta."],
    heights: ["Piso 1: 3,80 m, para que suban las plataformas de los carros.", "Pisos 2, 3 y 4: 2,90 m.", "Foso de las plataformas: 2,00 m.", "Altura al techo: 12,50 m.", "Remate del ascensor: 13,60 m."],
    materials: ["Ladrillo gris.", "Fajas y primer piso en concreto claro.", "Celosías y portón color madera.", "Ventanas de piso a techo con marco negro.", "Baranda de vidrio y pérgola metálica en la terraza."],
    todo: ["Escoger el predio y ajustar los linderos.", "Alargar 0,70 m la caja de la escalera en el piso 1, o bajarle altura si el proveedor de plataformas lo permite.", "Definir la zona común si se vende por apartamentos.", "Definir columnas, foso y cimientos con el ingeniero estructural y el estudio de suelos.", "Cotizar las plataformas y ajustar el foso a la marca escogida.", "Confirmar en SINUPOT la altura y el uso del café."],
    labels: {}
  }
};
