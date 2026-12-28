// Contenido de la ficha de presentación de cada proyecto (4 páginas).
window.FICHAS = {
  edif: {
    photo: "p1_01_fachada.jpg", pos: "50% 60%", name: "Edificio Casa Tardeo", line: "Oficinas en esquina, con un negocio en cada piso y preparado para crecer.",
    facts: [["Dónde", "Esquina comercial de Bogotá"], ["Área", "821 m² en 5 pisos y 40 m² de terraza abierta"], ["Inversión", "$5.110 a $5.870 millones con lote"], ["Deja al mes", "$35,2 millones desde el segundo año"]],
    photos: [["p1_08_rooftop_sala.jpg", "Terraza con pérgola y bar, piso 5", "79% 50%"], ["p1_02_cafeto.jpg", "Casa Tardeo Café, en la esquina", "4% 50%"], ["p1_05_nivel3_coworking.jpg", "Casa Tardeo Coworking, piso 3"], ["p1_10_consultorio203.jpg", "Consultorio 203, en la esquina"], ["p1_07_nivel4_oficinas_sala.jpg", "Sala para 10 personas"]],
    floors: ["Café de 36 m² en la esquina, recepción, dos carros, motos y bicicletas", "Seis consultorios y sala de espera", "Coworking abierto de 48 puestos, sala de juntas y cuatro cabinas", "Dos oficinas de gerencia, dos de equipo, coworking de ocho puestos y sala grande", "Terraza con pérgola, barra y salón cubierto"],
    tables: [["Inversión, en millones", [["Lote esquinero de 228 m², con escrituras", "$1.254"], ["Obra de 783 m², con acabados normales", "$2.662"], ["Bases, columnas y escalera listas para crecer", "$180"], ["Terraza y garaje", "$198"], ["Ascensor", "$185"], ["Muebles y equipos", "$255"], ["Diseños, licencias y administración", "$545"], ["Imprevistos, intereses y predial", "$588"], ["Total", "$5.867", 1], ["Con acabados austeros", "$5.113"]]],
      ["Cada mes, al 75% de ocupación", [["Consultorios", "$14,4M"], ["Coworking, 52 cupos", "$16,6M"], ["Oficinas y salas", "$14,8M"], ["Café y terraza, ya sin insumos ni personal", "$11,0M"], ["Gastos del edificio", "−$21,7M"], ["Queda libre", "$35,2M", 1]]]],
    why: ["Cinco fuentes de ingreso: si una afloja, las otras sostienen el edificio.", "El café en la esquina y la terraza lo hacen conocido en el barrio.", "Rinde entre 7,2% y 8,3% anual con 75% de ocupación, antes de impuestos.", "Puede subir hasta ocho niveles sin rehacer bases ni escalera, si la norma del predio lo permite."],
    pending: ["Escoger un predio en esquina que permita la altura de hoy y la de después.", "Definir con un ingeniero si se construye la segunda escalera: serían unos $150 millones más.", "Cotizar obra, fachada de vidrio, ascensor y terraza. Las cifras de obra se calcularon con ladrillo y ventanas; el vidrio de piso a techo cuesta más."]
  },
  fund: {
    photo: "p2_01_fachada_neiva.jpg", pos: "50% 70%", name: "Fundación Pasos Futuros", line: "Rehabilitación para niños, jóvenes y adultos, y formación para el trabajo, en Neiva.",
    facts: [["Dónde", "Neiva, Huila"], ["Área", "Casa de 423 m² y patio de 90 m²"], ["Para abrir", "$895 millones"], ["Formación", "Aula para 20 y aula con 12 computadores"]],
    photos: [["p2_03_rehabilitacion_gym.jpg", "Sala de rehabilitación"], ["p2_27_cafe_interno.jpg", "Casa Tardeo Café, interno", "88% 50%"], ["p2_p2_aula_neiva.jpg", "Aula SENA para 20 personas"], ["p2_02_jardin_icbf.jpg", "Aula de cursos con computadores"], ["p2_04_patio_neiva.jpg", "Patio con sombra, 18 × 5 m"]],
    floors: ["Todos entran por la misma puerta. Después de la recepción, un torniquete lleva a las terapias y el otro a las aulas."],
    tables: [["Para abrir, en millones", [["Comprar la casa", "$500"], ["Adecuarla", "$200"], ["Prepararla para el calor", "$70"], ["Patio con sombra", "$20"], ["Equipos", "$60"], ["Permisos e imprevistos", "$45"], ["Total", "$895", 1]]],
      ["De qué se sostiene", [["Terapias", "$25.000 a $45.000 por sesión"], ["Becas", "Sisbén A y B"], ["Formación", "Convenios con el SENA y el gobierno local"], ["Donaciones", "La empresa descuenta de impuestos el 25%"], ["Café interno", "Bebidas sin alcohol, snacks y copias"]]]],
    why: ["En un mismo sitio se recupera la salud y se aprende un oficio.", "Un solo piso, sin escalones, con tres baños accesibles.", "Los niños siempre están con su acudiente.", "Si funciona, se repite en otra ciudad."],
    pending: ["Escoger la casa y confirmar precio, uso del suelo y riesgo de inundación.", "Estudio sísmico. Si pide refuerzo, son $40 a $80 millones más.", "Firmar los convenios: hoy son un plan, no un acuerdo."]
  },
  bar: {
    photo: "p3_01_bar_interior.jpg", pos: "50% 55%", name: "Bares Casa Tardeo", line: "Tapas y sillas cómodas todo el día. Pista de jueves a sábado desde las nueve.",
    facts: [["Dónde", "Neiva primero, después Bogotá"], ["Local", "10 × 14 m, 140 m²"], ["Cabida", "47 sentados, máximo 85 personas"], ["Para abrir", "$290 a $320 millones en Neiva"]],
    photos: [["p3_04_bar_rumba.jpg", "Un sábado a las once, con la pista abierta"], ["p3_05_tapas_tardeo.jpg", "Tapas frías de la tarde"], ["p3_02_bar_fachada.jpg", "Entrada en el centro y dos salidas de emergencia"], ["p3_03_bar_banos.jpg", "Baño de mujeres"]],
    floors: ["Barra de 5,7 m con ocho butacos, mesas con sillas tapizadas y reservados. Al guardar dos mesas quedan unos 13 m² de pista."],
    tables: [["Para abrir, en millones", [["Obra, pisos, baños y fachada", "$86", 0, "$138"], ["Barra, barriles y cocineta", "$35", 0, "$48"], ["Sonido, luces, televisores y cámaras", "$50", 0, "$64"], ["Muebles, aviso y caja", "$40", 0, "$56"], ["Primer inventario y licencias", "$19", 0, "$32"], ["Aislamiento de ruido", "$40 a $60", 0, "$55 a $85"], ["Arriendo y tres meses de caja", "$20 a $30", 0, "$40 a $75"], ["Total", "$290 a $320", 1, "$433 a $498"]], ["Neiva", "Bogotá"]]],
    why: ["De día vende a familias y oficinas; de noche, a la rumba. El mismo local trabaja dos veces.", "Cocineta sin estufa ni campana: montaje y operación más sencillos.", "Un acuerdo con una cervecera puede ahorrar entre $25 y $35 millones en equipos.", "El plano sirve para cualquier local de 10 × 14 m."],
    pending: ["Escoger el local y revisar el uso del suelo antes de firmar.", "Definir con abogado y alcaldía cómo se registra: familias de día y discoteca de noche.", "Pedir el registro de la marca Casa Tardeo antes de mandar a hacer los avisos."]
  },
  res: {
    photo: "p4_01_torre.jpg", pos: "50% 62%", name: "Casa y renta", line: "Un café, tres apartaestudios, dos apartamentos y una casa con terraza.",
    facts: [["Dónde", "Santa Margarita, Cedritos o Galerías, en Bogotá"], ["Área", "606 m² construidos y terraza de 17,5 m²"], ["Inversión", "$3.436 a $3.881 millones con lote"], ["Arriendos", "$10,3 millones al mes, sin contar el café"]],
    photos: [["p4_03_tu_casa.jpg", "Casa del piso 4, abierta a la terraza"], ["p4_09_301_sala.jpg", "Apartamento 301"], ["p4_36_302_sala.jpg", "Apartamento 302"], ["p4_06_apartaestudio.jpg", "Apartaestudio 202"], ["p4_04_garaje.jpg", "Cuatro carros en dos plataformas"]],
    floors: ["Café de 16,1 m², entrada con doble puerta, cuatro carros, motos, bicicletas y depósitos", "Tres apartaestudios de 40 a 44 m²", "Dos apartamentos de 59 y 69 m²", "Casa de 119 m² con tres alcobas y terraza de 17,5 m²"],
    tables: [["Inversión, en millones", [["Lote de 258 m² a $3,5 millones por m²", "$903"], ["Escrituras y demolición", "$63"], ["Construcción, con ascensor y plataformas", "$2.110"], ["Constructor", "$317"], ["Diseños, licencia y conexiones", "$272"], ["Imprevistos", "$216"], ["Total en el caso medio", "$3.881", 1]]],
      ["Cada mes", [["Tres apartaestudios", "$4,9M"], ["Apartamento 301", "$2,6M"], ["Apartamento 302", "$2,8M"], ["Gastos del edificio", "−$5,3M"], ["Queda libre, sin contar el café", "$5,0M", 1], ["Arriendo que se ahorra quien vive en el piso 4", "$6,0M"]]]],
    why: ["Se vive arriba y los arriendos pagan los gastos del edificio.", "Cada apartamento se puede vender por separado, con su parqueadero.", "Entra sin portero: citófono con pantalla, llavero y cámaras.", "Vale como casa propia con renta. Como inversión pura rinde poco: cerca de 1,5% anual, o 3,4% contando el arriendo ahorrado."],
    pending: ["Escoger el lote: 12 m de frente y 21,5 m de fondo.", "Cotizar las plataformas de los carros.", "Confirmar altura y uso del café en SINUPOT."]
  },
  rop: {
    photo: "p5_01_fachada.jpg", pos: "50% 55%", name: "Tienda Urban Style", line: "Ropa nacional y económica para toda la familia, en un local más grande.",
    facts: [["Dónde", "Bosa La Libertad, Bogotá, sobre la avenida"], ["Local", "8 × 16 m, 128 m², en arriendo"], ["Surtido", "2.000 prendas a la vista y 500 en bodega"], ["Para abrir", "$74 a $123 millones"]],
    photos: [["p5_02_interior.jpg", "La tienda desde la entrada"], ["p5_03_caja.jpg", "Caja con mostrador de vidrio"], ["p5_17_promociones.jpg", "Promociones por el centro"], ["p5_10_vestidores.jpg", "Cuatro vestidores"]],
    floors: ["Entrada abierta y dos vitrinas, caja adelante, promociones por el centro, paredes llenas de ropa y cuatro vestidores al fondo. Bodega y baño atrás."],
    tables: [["Para abrir, en millones", [["Pintura, paredes livianas, vestidores y baño", "$9", 0, "$16"], ["Luz y tablero eléctrico", "$4", 0, "$7"], ["Cortina metálica, vitrinas y aviso", "$6", 0, "$10"], ["Malla, percheros, mesas y mostrador", "$7", 0, "$13"], ["Caja, sistema, cámaras y alarma", "$4", 0, "$7"], ["Maniquíes, bolsas y carteles", "$2", 0, "$5"], ["Mercancía", "$24", 0, "$40"], ["Primeros arriendos y tres meses de caja", "$18", 0, "$25"], ["Total", "$74", 1, "$123"]], ["Con lo básico", "Como en las fotos"]]],
    why: ["Está sobre la avenida, por donde pasa la gente todo el día.", "Una sola tienda viste a toda la familia, con precios entre $25.000 y $50.000.", "No se compra local: la plata va a mercancía y muebles, que se pueden trastear.", "Con unas 35 prendas al día se cubren los gastos, con un arriendo de $5 millones."],
    pending: ["Escoger el local, medirlo y revisar el uso del suelo antes de firmar.", "Confirmar el arriendo: las cuentas suponen $5 millones al mes.", "Consultar el nombre con un abogado: ya hay una marca Urban Style de ropa."]
  }
};
