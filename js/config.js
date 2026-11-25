const NOMBRE = "Ariana";
const EDAD = 18;
const FECHA_CUMPLE = "20 de diciembre";
const APODO = "Arivaro";

/* La presentación usa las fotos existentes 01.jpg–13.jpg y 15.jpg.
   Si agregas fotos, inclúyelas también en LOVE_PHOTOS dentro de js/app.js. */
/* Fondos opcionales: agrega estas imágenes en fotos/ o cambia las rutas. */
const FONDO_COMPARTIDO = "fotos/fondo-compartido.jpg";
const FONDO_HISTORIA = "fotos/fondo-historia.jpg";
const FONDO_NAVEGADOR = "fotos/fondonavegador.jpg";
const FONDO_MUSICA = "fotos/fondomusica.jpg";
const FONDO_MUSICA_COLLAGE = "fotos/fondo musica 2 .jpg";
const FONDO_CARTA = "fotos/fondocarta.jpg";
const FONDO_INICIO = "fotos/fotoinicio.jpg";

/* Música de fondo (opcional). Pon el mp3 en la carpeta "musica".
   music:{f:"musica/bruno.mp3", start:45, end:90}  -> suena de los 45 s a los 90 s y se repite.
   Si una diapositiva NO tiene music, sigue sonando la anterior. */
const VOL = 0.25;

/* [frase, música opcional] — se asocian por orden con LOVE_PHOTOS en js/app.js */
const S = [
 [`Qué curioso que el destino nos haya unido. Desde que llegaste, te volviste una parte fundamental de mi vida. Me encanta ver tus fotos y pensar en todos los momentos que todavía nos esperan. Quisiera que esta vida nos encuentre juntos: salir contigo, tomar tu mano, llenarte de besos y sacarte sonrisas todos los días. Sé que también habrá momentos difíciles, pero quiero que podamos resolverlos juntos. Mis sentimientos por ti crecen día a día; no sé cómo explicar cuánto me encantas. Solo quiero compartir muchos más momentos contigo. 💗`, {f:"musica/Can't Take My Eyes off You.mp3",start:0,end:40}],
 ["Capaz suene extraño, pero quisiera tenerte aquí a mi lado, abrazarte y guardar tu aroma en mi memoria. También quisiera demostrarte en persona lo importante que eres para mí. Me encantan tus buenos días, tus buenas tardes y tus buenas noches; aunque hoy estemos a distancia, cada mensaje y cada ocurrencia tuya me hacen sentir que seguimos muy cerca. Por ti haría lo imposible."],
 [`${NOMBRE} + Alvaro = ${APODO}: nuestros nombres juntos suenan mejor que separados. Siento que tú y yo estamos mejor juntos, y quisiera compartir contigo cada día, cada noche, mi vida y nuestro futuro.`],
 ["Estoy feliz de haberte encontrado y quisiera compartir mi vida contigo. Sé que no soy perfecto y que tengo errores, pero quiero seguir mejorando y esforzándome por hacerte feliz. Tus ojitos me tienen completamente loco de amor."],
 ["Quiero conocer todos tus lugares favoritos y descubrir cada parte de ti; ojalá también pueda convertirme en uno de esos lugares especiales. Hemos hablado de tantas cosas por mensaje y me ilusiona vivirlas contigo en persona, compartir nuestro futuro y despertarme cada mañana pensando en tus hermosos ojos."],
 ["Ya quiero tenerte cara a cara, ver tus ojitos y sentir tu calor. Me encanta imaginar el momento de abrazarte y darte un beso que te haga sentir todo lo que significas para mí."],
 ["No sé en qué segundo exacto ocurrió el flechazo; solo sé que un día desperté y ya estabas en mis pensamientos y en mis sueños. Tus mensajes, tu voz y tus ocurrencias hacen que aparezca una sonrisa enorme en mi rostro."],
 ["Gracias por escucharme, cuidarme y ser mi refugio de paz, aunque por ahora sea a través de una pantalla. De todas las canciones y melodías del mundo, el sonido de tu voz es mi favorito. Ya quiero tenerte frente a frente, respirar el mismo aire y darte un abrazo."],
 ["La distancia no siempre es fácil, pero cada mensaje y cada llamada hacen que te sienta un poquito más cerca. Si pudiera elegir de nuevo, volvería a elegirte a ti, con todo lo que eres y en cada una de tus versiones."],
 ["Quiero cuidar tu corazón, sacarte sonrisas todos los días y sostener tu mano en las buenas y en las malas. No hay noche en que me acueste ni mañana en que despierte sin pensar en ti; eres mi mundo, mi todo, perderia mi orgullo daria todo x ti."],
 [`Contigo entendí que, cuando el amor es de verdad, cada segundo de espera vale la pena. Hoy cumples ${EDAD} años y me siento afortunado de ser parte de tu historia. Te amo con toda mi alma, ${NOMBRE}; deseo que tengas un cumpleaños mágico y ojalá pudiera estar ahí para celebrarlo. 🎂💗 ya sea estando contigo o en la noche jajjajja xd, pero igual cuando vengas tenemos muchas cosas pendientes xd e dde igual manera tu y yo estaremso para siempre asi q el año q viene espero podamos celebrarlo juntos y asi y asi hasta celebaralo teniedno ya hijitos, nietos, te amo bb`]
];

/* Collage final: 4 recuadros. */
const VOZ   = "audio/mi-voz.mp3"; /* tu audio cantando */
const C = [
 {t:"Bruno Mars — Treasure", k:"audio", f:"musica/Bruno Mars — Treasure.mp3", cover:"fotos/trasure.jpg"},
 {t:"Grupo Frontera — Hecha Pa' Mí", k:"audio", f:"musica/Grupo Frontera - Hecha Pa' Mí .mp3", cover:"fotos/hachapami.jpg"},
 {t:"No soy cantante, pero grabé esto con mucho cariño para ti.", k:"voz"},
 {t:"Lo más bonito todavía está por venir. Ojalá pronto podamos compartirlo en persona.", k:"txt"}
];

/* 18 deseos, uno por cada año */
const W = [
 "Que nunca te falte una razón para sonreír.","Que tus sueños empiecen a cumplirse.","Que la vida te trate con cariño.",
 "Que siempre tengas un abrazo cuando lo necesites.","Que tu risa nunca se apague.","Que te sientas orgullosa de quien eres.",
 "Que cada meta que te propongas se haga realidad.","Que encuentres calma en los días difíciles.","Que viajes a todos los lugares que imaginas.",
 "Que tus estudios te lleven muy lejos.","Que tengas salud y energía de sobra.","Que los buenos amigos siempre te rodeen.",
 "Que nunca dejes de ser tan especial.","Que cada día tenga algo bonito para ti.","Que nuestro primer abrazo sea inolvidable.",
 "Que nuestra historia sea larga y bonita.","Que este sea tu mejor año hasta ahora.","Que siempre sepas cuánto te quiero."
];
