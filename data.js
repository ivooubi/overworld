window.OVERWORLD_DATA = {
topics: {
"Minerales": "Los minerales aparecen en vetas bajo tierra y se extraen con herramientas adecuadas. El hierro y el cobre requieren pico de piedra o superior; el oro, redstone, diamante y esmeralda requieren pico de hierro o superior. La distribución exacta depende de la versión y la altura.",
"Granjas": "Las granjas automatizan la obtención de recursos. Empieza por cultivos con agua, caña de azúcar, bambú y animales. Después estudia aldeanos, tolvas, observadores y mecanismos de redstone. Comprueba siempre las diferencias entre Java y Bedrock.",
"Aldeanos": "Los aldeanos tienen profesiones que dependen de bloques de trabajo. Pueden intercambiar objetos mediante esmeraldas y sus ofertas cambian según profesión, nivel y edición. Protege la aldea e ilumina sus alrededores.",
"Comandos": "Los comandos permiten cambiar reglas, teletransportarse, gestionar entidades y probar mecánicas. Se escriben en el chat con / y requieren permisos adecuados en el mundo.",
"Pesca": "La pesca permite conseguir peces, basura y tesoros. La caña puede encantarse con Suerte marina, Atracción e Irrompibilidad. Los resultados y condiciones varían por edición.",
"Encantamientos y yunque": "La mesa de encantamientos ofrece opciones aleatorias según los niveles y estanterías cercanas. El yunque combina libros y equipo, repara objetos y puede aumentar el coste de trabajos sucesivos.",
"Actualizaciones": "Minecraft recibe actualizaciones periódicas con cambios en bloques, criaturas, estructuras y mecánicas. Consulta las notas oficiales de la versión que juegas antes de seguir una guía."
},
articles: {
"diamantes": {title:"Cómo encontrar diamantes",intro:"La altura y la exploración de cuevas influyen en la búsqueda de diamantes. La generación puede cambiar entre versiones.",points:["En versiones modernas, los diamantes son más frecuentes cuanto más bajas son las capas del mundo normal.","Consulta la pantalla de depuración o las coordenadas para conocer tu altura Y.","Lleva un pico de hierro o superior: otros picos no obtienen el diamante como recurso.","Explorar cuevas profundas puede descubrir vetas expuestas, pero exige preparar comida, escudo y luz.","Fortuna puede aumentar la cantidad obtenida por mena."]},
"granjas": {title:"Primeras granjas útiles",intro:"Automatiza recursos básicos sin complicar demasiado tus primeras construcciones.",points:["Granja de trigo, zanahoria o patata con agua y tierra de cultivo.","Caña de azúcar junto al agua para papel y otros usos.","Bambú para combustible y materiales de construcción.","Usa tolvas y cofres para recoger objetos automáticamente.","Las mecánicas de aparición y crecimiento pueden diferir entre Java y Bedrock."]},
"aldeanos": {title:"Comercio con aldeanos",intro:"Los aldeanos permiten conseguir objetos difíciles y renovar recursos mediante intercambios.",points:["Cada profesión utiliza un bloque de trabajo específico.","El atril corresponde al bibliotecario; el compostador al granjero.","Protege a los aldeanos de criaturas hostiles y evita que escapen.","Las ofertas suben de nivel a medida que comercies.","Las reglas de curación y descuentos han cambiado en distintas versiones: verifica tu edición."]},
"pociones": {title:"Preparación de pociones",intro:"El soporte para pociones transforma frascos de agua en mezclas con efectos.",points:["Combustible: polvo de blaze.","La verruga del Nether suele crear una poción rara, base para muchas recetas.","Añade el ingrediente que determina el efecto, como azúcar para rapidez o crema de magma para resistencia al fuego.","Polvo de redstone suele ampliar duración; polvo de piedra luminosa puede aumentar potencia en recetas compatibles.","Pólvora convierte una poción en arrojadiza."]}
},
blocks: [
{name:"Piedra",icon:"🪨",type:"Construcción",detail:"Bloque común del subsuelo. Se obtiene con pico; sin toque de seda suele soltar roca."},
{name:"Madera",icon:"🪵",type:"Material",detail:"Los troncos se convierten en tablones, palos y numerosos objetos."},
{name:"Mineral de hierro",icon:"⛓️",type:"Mineral",detail:"Se funde para obtener lingotes de hierro. Necesita pico de piedra o superior."},
{name:"Mineral de diamante",icon:"💎",type:"Mineral",detail:"Se extrae con pico de hierro o superior. Fortuna puede aumentar su drop."},
{name:"Polvo de redstone",icon:"🔴",type:"Redstone",detail:"Transporta señales y conecta componentes de circuitos."},
{name:"Obsidiana",icon:"⬛",type:"Construcción",detail:"Bloque muy resistente. Se usa para construir portales al Nether."},
{name:"Arena",icon:"🟨",type:"Construcción",detail:"Se encuentra en playas y desiertos. Se funde para obtener vidrio."},
{name:"Cofre",icon:"📦",type:"Funcional",detail:"Almacena objetos. Dos cofres adyacentes pueden formar uno doble."}
],
mobs: [
{name:"Creeper",icon:"💚",kind:"Hostil",detail:"Se acerca al jugador y explota. La iluminación y la distancia ayudan a prevenir encuentros."},
{name:"Enderman",icon:"🟪",kind:"Neutral",detail:"Se vuelve hostil si lo miras directamente o lo atacas. Puede recoger ciertos bloques."},
{name:"Aldeano",icon:"🧑‍🌾",kind:"Pasivo",detail:"Vive en aldeas y ofrece intercambios según su profesión."},
{name:"Blaze",icon:"🔥",kind:"Hostil",detail:"Aparece en fortalezas del Nether y puede soltar varas de blaze."},
{name:"Warden",icon:"👁️",kind:"Hostil",detail:"Criatura muy peligrosa de la oscuridad profunda. Evita hacer ruido y prioriza retirarte."},
{name:"Ajolote",icon:"🦎",kind:"Pasivo",detail:"Criatura acuática que puede ayudar durante combates bajo el agua."}
],
biomes: [
{name:"Llanuras",icon:"🌾",detail:"Terreno abierto, aldeas y espacio sencillo para construir."},
{name:"Desierto",icon:"🏜️",detail:"Arena, cactus, templos y aldeas de desierto."},
{name:"Jungla",icon:"🌴",detail:"Vegetación densa, bambú y templos de jungla."},
{name:"Taiga",icon:"🌲",detail:"Bosques de abetos, zorros y aldeas en algunas variantes."},
{name:"Picos helados",icon:"🏔️",detail:"Montañas nevadas y terreno escarpado."},
{name:"Océano",icon:"🌊",detail:"Monumentos oceánicos, naufragios y ruinas submarinas."}
],
redstone: [
{name:"Repetidor",icon:"🔺",detail:"Retrasa, refuerza y dirige señales de redstone."},
{name:"Comparador",icon:"📐",detail:"Compara señales y puede leer estados de ciertos bloques."},
{name:"Observador",icon:"👀",detail:"Detecta cambios en el bloque que tiene delante y emite un pulso."},
{name:"Pistón",icon:"⬆️",detail:"Empuja bloques cuando recibe energía; el pistón pegajoso también puede tirar de ellos."},
{name:"Tolva",icon:"⏬",detail:"Transfiere objetos entre inventarios y puede recoger objetos del mundo."},
{name:"Antorcha de redstone",icon:"🔴",detail:"Fuente de señal que también puede invertir señales en circuitos."}
],
enchantments: [
{name:"Eficiencia",detail:"Aumenta la velocidad de minería."},
{name:"Fortuna",detail:"Puede aumentar drops de determinados bloques."},
{name:"Toque de seda",detail:"Permite obtener ciertos bloques directamente."},
{name:"Irrompibilidad",detail:"Reduce la probabilidad de consumir durabilidad."},
{name:"Reparación",detail:"Usa experiencia para reparar el objeto equipado."},
{name:"Protección",detail:"Reduce parte del daño recibido."},
{name:"Filo",detail:"Aumenta el daño cuerpo a cuerpo de la espada."},
{name:"Poder",detail:"Aumenta el daño de las flechas del arco."}
],
potions: [
{name:"Rapidez",ingredient:"Azúcar",effect:"Aumenta la velocidad de movimiento."},
{name:"Fuerza",ingredient:"Polvo de blaze",effect:"Aumenta el daño cuerpo a cuerpo."},
{name:"Resistencia al fuego",ingredient:"Crema de magma",effect:"Protege frente a fuego y lava."},
{name:"Visión nocturna",ingredient:"Zanahoria dorada",effect:"Mejora la visión en la oscuridad."},
{name:"Curación",ingredient:"Sandía reluciente",effect:"Restaura salud al instante."},
{name:"Regeneración",ingredient:"Lágrima de ghast",effect:"Recupera salud durante un tiempo."}
],
structures: [
{name:"Aldea",icon:"🏘️",detail:"Asentamiento con casas, aldeanos y puntos de trabajo. Su aspecto depende del bioma."},
{name:"Fortaleza del Nether",icon:"🏰",detail:"Estructura del Nether donde aparecen blazes y esqueletos wither."},
{name:"Bastión en ruinas",icon:"🧱",detail:"Estructura del Nether habitada por piglins y con cofres de botín."},
{name:"Mina abandonada",icon:"🚂",detail:"Red de túneles con raíles, cofres y generadores de arañas de cueva."},
{name:"Templo del desierto",icon:"🏜️",detail:"Estructura parcialmente enterrada en arena con una cámara de botín protegida."},
{name:"Monumento oceánico",icon:"🌊",detail:"Estructura submarina custodiada por guardianes y guardianes ancianos."},
{name:"Ciudad antigua",icon:"🌑",detail:"Estructura de la oscuridad profunda con sensores y chilladores de sculk."},
{name:"Fortaleza",icon:"🧭",detail:"Estructura subterránea que contiene el portal del End."}
],
equipment: [
{name:"Escudo",icon:"🛡️",detail:"Bloquea muchos ataques frontales. Se fabrica con tablones y un lingote de hierro."},
{name:"Arco",icon:"🏹",detail:"Arma a distancia que utiliza flechas y admite varios encantamientos."},
{name:"Ballesta",icon:"🎯",detail:"Arma a distancia que puede cargarse y disparar flechas o cohetes."},
{name:"Cubo",icon:"🪣",detail:"Permite transportar agua, lava, leche y algunas criaturas acuáticas."},
{name:"Elytra",icon:"🪽",detail:"Equipo que permite planear. Se encuentra en barcos del End asociados a ciudades del End."},
{name:"Tridente",icon:"🔱",detail:"Arma que puede usarse cuerpo a cuerpo o lanzarse."},
{name:"Mesa de encantamientos",icon:"📘",detail:"Permite aplicar encantamientos usando lapislázuli y niveles de experiencia."},
{name:"Yunque",icon:"⚒️",detail:"Combina objetos y libros, repara equipo y permite renombrar objetos."}
],
speedrun: [
"Practica el movimiento, los atajos de inventario y el crafteo rápido.",
"Aprende a gestionar comida, hierro, escudo y cubo de agua.",
"Estudia cómo construir un portal con lava y agua en las versiones que lo permiten.",
"En el Nether, busca una fortaleza y consigue varas de blaze.",
"Consigue perlas de ender y crea ojos de ender para localizar la fortaleza.",
"En el End, rompe los cristales de curación y prepara una estrategia segura para el dragón."
]
};