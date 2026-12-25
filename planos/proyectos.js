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
    name: "Edificio de oficinas", use: "Café, consultorios, coworking, oficinas y terraza en Bogotá. Cinco niveles, preparado para crecer.", scale: 75,
    lotText: "Por definir. Se dibujó para un lote esquinero de 12 × 19 m, con un solo vecino al lado.",
    where: "Bogotá: Galerías, San Felipe, Barrios Unidos o Cedritos, en esquina. El plano de localización con manzana, dirección y norte real se hace cuando se escoja el predio.",
    axes: [[0, 4.3, 7.9, 12], [0, 4.85, 11.2]], cut: { x: 1.9, y: 9, x2: 7 }, foot: ["Edificio de 5 pisos", "Altura 15,80 m"],
    entries: [[1.8, "Entrada"], [6.2, "Café"]], entries2: [[-3.1, "Carros"], [1.4, "Motos"], [3.6, "A pie"]],
    areas: [["Lote", "228,0"], ["Piso 1", "172,2"], ["Piso 2", "172,2"], ["Piso 3", "172,2"], ["Piso 4", "172,2"], ["Piso 5, parte cubierta", "131,8"], ["Total construido", "820,6", 1], ["Terraza descubierta", "40,4"], ["Patio", "37,8"], ["Antejardín", "18,0"], ["Índice de ocupación", "0,76"], ["Índice de construcción", "3,60"]],
    norm: [
      ["Patio en esquina", "5 m de 4 a 6 pisos, 6 m de 7 a 9", "6,00 × 6,30 m", "Cumple"],
      ["Altura libre", "De 2,30 a 4,20 m", "2,92 m", "Cumple"],
      ["Baranda de terraza", "Hasta 1,80 m, con la mitad transparente", "Matera de 0,90 y vidrio hasta 1,80 m", "Cumple"],
      ["Cupo de carro", "2,40 × 5,00 m libres", "2,40 × 5,00 m libres", "Cumple"],
      ["Cupo accesible", "3,70 × 5,00 m libres", "3,70 × 5,00 m libres", "Cumple"],
      ["Entrada de carros y motos", "Máximo la mitad de esa fachada", "7,85 de 17,50 m", "Cumple"],
      ["Escalera", "Huella 28 cm, contrahuella hasta 18 cm", "28 y 17,8 cm", "Cumple"],
      ["Ancho de escalera y descansos", "1,20 m con más de 50 personas", "1,20 m", "Cumple"],
      ["Escalera a prueba de humo", "Desde seis pisos", "Vestíbulo cerrado en cada piso; falta el diseño de incendios", "Confirmar"],
      ["Segunda salida", "En oficinas puede pedir dos por piso", "Espacio guardado de 13,3 m² por piso, con salida a la carrera", "Confirmar"],
      ["Áreas comunes", "10 m² por cada 120 m² de uso", "Patio de 37,8 m² y bicicletas", "Confirmar"],
      ["Aleros sobre el andén", "Según el ancho de la vía", "50 cm, desde el piso 2", "Confirmar"],
      ["Pisos, usos y bar", "Según el predio", "5 pisos hoy, hasta 8 niveles después", "Confirmar"],
      ["Antejardín", "Según el mapa CU-5.5, sobre las dos vías", "1,50 m en la calle; ninguno en la carrera", "Confirmar"]
    ],
    roof: ["Placa con pendiente del 2% e impermeabilización, calculada como el piso 6 que podría venir.", "La pérgola y el marco son de acero atornillado y se pueden desmontar.", "El tanque y los equipos van atrás, donde no se ven desde la esquina.", "La línea verde punteada marca el espacio de la segunda escalera."],
    heights: ["Entre pisos: 3,20 m.", "Libre bajo placa: 2,92 m.", "Escalera de 18 contrahuellas de 17,8 cm por piso.", "Altura al techo del piso 5: 15,80 m.", "Remate del ascensor: 17,20 m."],
    materials: ["Muros de los extremos: ladrillo terracota con relieve, cada ladrillo un poco girado.", "Hacia el patio, ladrillo del mismo color, liso.", "Vidrio claro laminado de seguridad, de piso a techo, con perfiles delgados color grafito.", "Consultorios: vidrio esmerilado hasta 2 m.", "Aleros de 50 cm, gris perla en el borde y roble claro por debajo.", "Primer piso en piedra gris clara. Portones metálicos del mismo color.", "Terraza: jardinera de piedra, vidrio de 1,80 m y marco delgado."],
    grow: [["Hoy", "Cinco niveles con el rooftop arriba."], ["Cuando esté lleno", "Un año con 80% o más de ocupación y lista de espera."], ["El piso 5 se cierra", "La pérgola y el marco se desmontan. Quedan unos 100 m² de gastrobar por dentro y la barra no se mueve."], ["Suben los pisos nuevos", "Oficinas o coworking, según lo que más pidan. Arriba queda una terraza nueva para miembros y eventos."]],
    ready: ["Bases y columnas calculadas para tres pisos más.", "Escalera a prueba de humo desde el primer día.", "Foso, ductos y remate del ascensor listos para subir. Con siete pisos o más conviene pensar en un segundo ascensor.", "Patio de más de 6 m, lo que piden de siete a nueve pisos.", "Espacio de la segunda escalera, uno encima del otro.", "Acometidas de agua, luz e internet con capacidad de sobra."],
    todo: ["Escoger el predio y ajustar los linderos.", "Definir con un ingeniero de protección contra incendios si se construye la segunda escalera y cómo se ventila el vestíbulo (NSR-10, K.3.8.7 y K.3.12.3).", "Definir columnas, vigas y cimientos, calculados para crecer, y el marco de la terraza.", "Cotizar la fachada de vidrio y escoger un vidrio que frene el calor.", "Confirmar en SINUPOT los usos, la altura y los antejardines de las dos vías."],
    labels: {}
  },
  fund: {
    name: "Fundación Pasos Futuros", use: "Rehabilitación y formación para el trabajo en Neiva", scale: 100,
    lotText: "Por definir, en Neiva. Se dibujó para uno de 18 × 28,50 m, entre vecinos.",
    where: "Neiva, Huila. El plano de localización con manzana, dirección y norte real se hace cuando se escoja el predio.",
    axes: [[0, 5.5, 11, 18], [0, 5.2, 10.2, 14.7, 18, 23.5]], niche: [["Nicho de la entrada", "2,6"]], cut: { x: 10.7, y: 22 }, foot: ["Casa de un piso", "Altura 4,20 m"],
    entries: [[2.75, "Carros"], [10.5, "Entrada"], [16.75, "Motos"]],
    areas: [["Lote", "513,0"], ["Rehabilitación y consultorios", "84,7"], ["Aulas y sala de estudio", "89,6"], ["Dirección y coordinación", "36,4"], ["Recepción, torniquetes y café interno", "52,4"], ["Nicho de la entrada", "2,6"], ["Baños", "27,8"], ["Aseo, residuos, depósito y archivo", "31,5"], ["Pasillos", "54,0"], ["Garaje y motos", "44,0"], ["Total construido", "423,0", 1], ["Patio", "90,0"], ["Índice de ocupación", "0,82"], ["Índice de construcción", "0,82"]],
    norm: [
      ["Uso y ocupación del lote", "POT de Neiva, según el predio", "Un piso; ocupa el 82%", "Confirmar"],
      ["Retiros de frente y fondo", "POT de Neiva, según el predio", "0 al frente y 5,00 m atrás", "Confirmar"],
      ["Entrada", "Sin escalones y sin abrir sobre el andén", "A nivel y metida 95 cm", "Cumple"],
      ["Baño accesible", "Al menos uno", "Uno, de 2,50 × 2,50 m", "Cumple"],
      ["Salidas", "Según el número de personas", "Una a la calle y tres al patio", "Confirmar"],
      ["Servicios de salud", "Habilitación con la Secretaría de Salud", "Sin urgencias", "Confirmar"],
      ["Aulas", "Convenio y visita del SENA", "Dos aulas y sala de estudio", "Confirmar"]
    ],
    roof: ["Cubierta liviana a dos aguas con aislante, por el calor de Neiva.", "Domos de luz sobre las terapias, las aulas, los pasillos y la recepción.", "Canales a los dos lados, escondidas detrás del muro.", "Alero de 0,90 m sobre la entrada."],
    heights: ["Libre: 3,60 m, para que el calor suba.", "Muro de fachada: 4,20 m.", "Puertas: 2,10 m.", "Piso a nivel del andén, sin escalones."],
    materials: ["Muro pañetado blanco y ladrillo.", "Celosía de barro delante de los vidrios: da sombra y no deja ver hacia adentro.", "Portón de carros verde.", "Reja verde para las motos.", "El café no se ve ni se anuncia en la fachada: es solo para quienes ya entraron."],
    todo: ["Escoger el predio y pedir el concepto de norma en la curaduría de Neiva.", "Confirmar el retiro de frente, el de fondo y cuánto se puede ocupar.", "Calcular cuántas personas caben y por dónde evacúan. El patio debe tener salida segura.", "Confirmar si se permite el alero sobre la entrada.", "Revisar con la Secretaría de Salud los consultorios y las salas de terapia.", "Definir columnas, cubierta y cimientos con el ingeniero estructural."],
    labels: {}
  },
  bar: {
    name: "Bar La Guarida", use: "Adecuación de un local existente", scale: 75, levels: { 1: "Planta del local" },
    lotText: "Por definir. Local de 10 × 14 m en el primer piso de un edificio existente.",
    where: "Local en primer piso, en una zona donde se permita bar con venta de licor. La localización se dibuja cuando se escoja el local.",
    axes: [[0, 3.5, 6.5, 10], [0, 2.5, 11.2, 14]], niche: [["Nichos de las tres puertas", "4,8"]], cut: { x: 5, y: 6 }, foot: ["Local en primer piso", "Altura libre 3,60 m"],
    entries: [[0.7, "Salida"], [5, "Entrada"], [9.3, "Salida"]],
    areas: [["Salón y reservado", "51,6"], ["Barra", "21,8"], ["Zona junto a las ventanas", "17,0"], ["Entrada", "7,7"], ["Nichos de las tres puertas", "4,8"], ["DJ", "6,0"], ["Cocineta y paso", "6,1"], ["Barriles y bodega", "8,0"], ["Baños", "17,0"], ["Total del local", "140,0", 1]],
    norm: [
      ["Uso del suelo", "Que el predio permita bar", "Se revisa antes de firmar arriendo", "Confirmar"],
      ["Tipo de licencia", "Adecuación, si el local tenía otro uso", "No cambia la estructura", "Confirmar"],
      ["Salidas", "Una hasta 100 personas", "Entrada y dos salidas, para 85", "Cumple"],
      ["Baño accesible", "Al menos uno", "Uno, de 1,80 × 2,50 m", "Cumple"],
      ["Entrada", "Sin escalones", "A nivel del andén, 1,80 m", "Cumple"],
      ["Puertas de salida", "Abrir hacia afuera sin ocupar el andén", "Metidas 95 cm; no ocupan el andén", "Cumple"],
      ["Puertas seguidas", "2,10 m libres entre las dos", "2,14 m", "Cumple"],
      ["Ruido", "Límite de la zona y de la hora", "Vestíbulo doble y techo acústico", "Confirmar"]
    ],
    roof: [], heights: ["Libre: 3,60 m.", "Cielo acústico colgado bajo la placa.", "Puertas: 2,10 m.", "Los pisos de arriba no se tocan."],
    materials: ["Ladrillo terracota con relieve, iluminado.", "Alero delgado gris perla con madera por debajo.", "Ventanas grafito con vidrio de seguridad doble, para el ruido.", "Letras sueltas iluminadas sobre la entrada.", "Dos puertas de salida que abren con solo empujarlas."],
    todo: ["Escoger el local y medirlo.", "Pedir el concepto de uso del suelo antes de firmar.", "Pedir los planos aprobados del edificio.", "Autorización de la copropiedad, si la hay.", "Estudio de ruido y diseño del extractor.", "Confirmar con Bomberos el máximo de 85 personas."],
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
      ["Ancho de escalera y descansos", "0,90 m con menos de 50 personas", "0,93 m", "Cumple"],
      ["Salidas", "Una, si mide menos de 15 m de alto y 400 m² por piso", "Una escalera; 12,50 m y 156 m²", "Cumple"],
      ["Puertas seguidas", "2,10 m libres entre las dos", "2,14 m en la entrada", "Cumple"],
      ["Áreas comunes", "10 m² por cada 80 m² de vivienda: 46 m²", "Patio 60, cuarto comunal 10 y bicicletas 17 m²", "Cumple"],
      ["Antejardín", "Según el mapa CU-5.5; no se puede cerrar", "3,50 m, abierto", "Confirmar"],
      ["Pisos y uso del café", "Según el predio", "4 pisos con café", "Confirmar"]
    ],
    roof: ["Placa con pendiente del 2% e impermeabilización.", "Queda espacio para ocho paneles solares.", "La terraza del piso 4 tiene pérgola y baranda de vidrio de 1,10 m.", "Los baños sin ventana ventilan por ductos hasta la cubierta."],
    heights: ["Piso 1: 3,80 m, para que suban las plataformas de los carros.", "Pisos 2, 3 y 4: 2,90 m.", "Foso de las plataformas: 2,00 m.", "Altura al techo: 12,50 m.", "Remate del ascensor: 13,60 m."],
    materials: ["Ladrillo gris.", "Fajas y primer piso en concreto claro.", "Celosías y portón color madera.", "Ventanas de piso a techo con marco negro.", "Baranda de vidrio y pérgola metálica en la terraza."],
    todo: ["Escoger el predio y ajustar los linderos.", "Confirmar que la distancia hasta la escalera no pase de 15 m en cada piso.", "Definir columnas, foso y cimientos con el ingeniero estructural y el estudio de suelos.", "Cotizar las plataformas y ajustar el foso a la marca escogida.", "Confirmar en SINUPOT la altura y el uso del café."],
    labels: {}
  }
};
