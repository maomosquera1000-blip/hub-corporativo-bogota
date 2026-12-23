// Contenido de la ficha de presentación de cada proyecto (4 páginas).
window.FICHAS = {
  edif: {
    photo: "p1_01_fachada.jpg", pos: "50% 60%", name: "Edificio de oficinas", line: "Café, consultorios, coworking, oficinas y una terraza, cada negocio en su piso.",
    facts: [["Dónde", "Zona comercial de Bogotá"], ["Área", "600 m² en 5 pisos y 60 m² de terraza abierta"], ["Inversión", "Desde $2.973 millones"], ["Deja al mes", "$27,9 millones desde el segundo año"]],
    photos: [["p1_08_nivel5_rooftop.jpg", "Terraza con pérgola y bar, piso 5"], ["p1_02_cafeto.jpg", "La Guarida Café, a la calle"], ["p1_05_nivel3_coworking.jpg", "Coworking de 24 puestos"], ["p1_l2_planta3d.jpg", "Consultorio 201"], ["p1_07_nivel4_oficinas_sala.jpg", "Sala para 10 a 12 personas"]],
    floors: ["Café de 18,5 m², recepción, garaje para dos carros, motos y bicicletas", "Cuatro consultorios y sala de espera", "Coworking, sala de juntas y cabinas", "Cuatro oficinas de 13,2 m² y una sala grande", "Pérgola, terraza, barra y baños"],
    tables: [["Inversión, en millones", [["Edificio usado de unos 460 m², con escrituras", "$1.790"], ["Remodelación", "$530"], ["Ascensor", "$185"], ["Muebles y equipos", "$190"], ["Terraza, garaje, motos y bicicletas", "$106"], ["Diseños, licencias y administración", "$148"], ["Imprevistos, intereses y predial", "$177"], ["Total comprando y remodelando", "$3.126", 1], ["Construyendo de cero lo que muestran estos planos", "$3.600 a $4.300"]]],
      ["Cada mes, al 75% de ocupación", [["Consultorios", "$9,9M"], ["Coworking", "$9,8M"], ["Oficinas y salas", "$15,2M"], ["Café y terraza, ya sin insumos ni personal", "$11,6M"], ["Gastos del edificio", "−$18,6M"], ["Queda libre", "$27,9M", 1]]]],
    why: ["Cinco fuentes de ingreso: si una afloja, las otras sostienen el edificio.", "El café a la calle y la terraza lo hacen conocido en el barrio.", "Rinde cerca de 10,7% anual sobre $3.126 millones, antes de impuestos.", "El primer año deja menos: unos $14,6 millones al mes."],
    pending: ["Escoger el predio. Un edificio usado cambia estos planos.", "Confirmar usos y altura en SINUPOT.", "Cotizar obra, ascensor y terraza."]
  },
  fund: {
    photo: "p2_01_fachada_neiva.jpg", pos: "50% 70%", name: "Fundación Pasos Futuros", line: "Rehabilitación para niños, jóvenes y adultos, y formación para el trabajo, en Neiva.",
    facts: [["Dónde", "Neiva, Huila"], ["Área", "Casa de 423 m² y patio de 90 m²"], ["Para abrir", "$895 millones"], ["Formación", "Aula para 20 y aula con 12 computadores"]],
    photos: [["p2_03_rehabilitacion_gym.jpg", "Sala de rehabilitación"], ["p2_p1_espera_neiva.jpg", "Recepción, torniquetes y café interno"], ["p2_p2_aula_neiva.jpg", "Aula SENA para 20 personas"], ["p2_02_jardin_icbf.jpg", "Aula de cursos con computadores"], ["p2_04_patio_neiva.jpg", "Patio con sombra, 18 × 5 m"]],
    floors: ["Todos entran por la misma puerta. Después de la recepción, un torniquete lleva a las terapias y el otro a las aulas."],
    tables: [["Para abrir, en millones", [["Comprar la casa", "$500"], ["Adecuarla", "$200"], ["Prepararla para el calor", "$70"], ["Patio con sombra", "$20"], ["Equipos", "$60"], ["Permisos e imprevistos", "$45"], ["Total", "$895", 1]]],
      ["De qué se sostiene", [["Terapias", "$25.000 a $45.000 por sesión"], ["Becas", "Sisbén A y B"], ["Formación", "Convenios con el SENA y el gobierno local"], ["Donaciones", "La empresa descuenta de impuestos el 25%"], ["Café interno", "Bebidas sin alcohol, snacks y copias"]]]],
    why: ["En un mismo sitio se recupera la salud y se aprende un oficio.", "Un solo piso, sin escalones, con tres baños accesibles.", "Los niños siempre están con su acudiente.", "Si funciona, se repite en otra ciudad."],
    pending: ["Escoger la casa y confirmar precio, uso del suelo y riesgo de inundación.", "Estudio sísmico. Si pide refuerzo, son $40 a $80 millones más.", "Firmar los convenios: hoy son un plan, no un acuerdo."]
  },
  bar: {
    photo: "p3_01_bar_interior.jpg", pos: "50% 55%", name: "Bares La Guarida", line: "Tapas y sillas cómodas todo el día. Pista de jueves a sábado desde las nueve.",
    facts: [["Dónde", "Neiva primero, después Bogotá"], ["Local", "10 × 14 m, 140 m²"], ["Cabida", "47 sentados, máximo 85 personas"], ["Para abrir", "$290 a $320 millones en Neiva"]],
    photos: [["p3_04_bar_rumba.jpg", "Un sábado a las once, con la pista abierta"], ["p3_05_tapas_tardeo.jpg", "Tapas frías de la tarde"], ["p3_02_bar_fachada.jpg", "Entrada en el centro y dos salidas de emergencia"], ["p3_03_bar_banos.jpg", "Baño de mujeres"]],
    floors: ["Barra de 6 m con ocho butacos, mesas con sillas tapizadas y reservados. Al guardar dos mesas quedan unos 13 m² de pista."],
    tables: [["Para abrir, en millones", [["Obra, pisos, baños y fachada", "$86", 0, "$138"], ["Barra, barriles y cocineta", "$35", 0, "$48"], ["Sonido, luces, televisores y cámaras", "$50", 0, "$64"], ["Muebles, aviso y caja", "$40", 0, "$56"], ["Primer inventario y licencias", "$19", 0, "$32"], ["Aislamiento de ruido", "$40 a $60", 0, "$55 a $85"], ["Arriendo y tres meses de caja", "$20 a $30", 0, "$40 a $75"], ["Total", "$290 a $320", 1, "$433 a $498"]], ["Neiva", "Bogotá"]]],
    why: ["De día vende a familias y oficinas; de noche, a la rumba. El mismo local trabaja dos veces.", "Cocineta sin estufa ni campana: montaje y operación más sencillos.", "Un acuerdo con una cervecera puede ahorrar entre $25 y $35 millones en equipos.", "El plano sirve para cualquier local de 10 × 14 m."],
    pending: ["Escoger el local y revisar el uso del suelo antes de firmar.", "Definir con abogado y alcaldía cómo se registra: familias de día y discoteca de noche.", "Revisar el nombre en la SIC: ya hay un negocio llamado La Guarida en Galerías."]
  },
  res: {
    photo: "p4_01_torre.jpg", pos: "50% 62%", name: "Casa y renta", line: "Un café, tres apartaestudios, dos apartamentos y una casa con terraza.",
    facts: [["Dónde", "Santa Margarita, Cedritos o Galerías, en Bogotá"], ["Área", "606 m² construidos y terraza de 17,5 m²"], ["Inversión", "$3.436 a $3.881 millones con lote"], ["Arriendos", "$10,3 millones al mes, sin contar el café"]],
    photos: [["p4_03_tu_casa.jpg", "Casa del piso 4, abierta a la terraza"], ["p4_09_apto301.jpg", "Apartamento 301"], ["p4_02_apto_2hab.jpg", "Apartamento 302"], ["p4_06_apartaestudio.jpg", "Apartaestudio 202"], ["p4_04_garaje.jpg", "Cuatro carros en dos plataformas"]],
    floors: ["Café de 16,1 m², entrada con doble puerta, cuatro carros, motos y bicicletas", "Tres apartaestudios de 40 a 44 m²", "Dos apartamentos de 59 y 69 m²", "Casa de 119 m² con tres alcobas y terraza de 17,5 m²"],
    tables: [["Inversión, en millones", [["Lote de 258 m² a $3,5 millones por m²", "$903"], ["Escrituras y demolición", "$63"], ["Construcción, con ascensor y plataformas", "$2.110"], ["Constructor", "$317"], ["Diseños, licencia y conexiones", "$272"], ["Imprevistos", "$216"], ["Total en el caso medio", "$3.881", 1]]],
      ["Cada mes", [["Tres apartaestudios", "$4,9M"], ["Apartamento 301", "$2,6M"], ["Apartamento 302", "$2,8M"], ["Gastos del edificio", "−$5,3M"], ["Queda libre, sin contar el café", "$5,0M", 1], ["Arriendo que se ahorra quien vive en el piso 4", "$6,0M"]]]],
    why: ["Se vive arriba y los arriendos pagan los gastos del edificio.", "Cada apartamento se puede vender por separado, con su parqueadero.", "Entra sin portero: citófono con pantalla, llavero y cámaras.", "Vale como casa propia con renta. Como inversión pura rinde poco: cerca de 1,5% anual, o 3,4% contando el arriendo ahorrado."],
    pending: ["Escoger el lote: 12 m de frente y 21,5 m de fondo.", "Cotizar las plataformas de los carros.", "Confirmar altura y uso del café en SINUPOT."]
  }
};
