// ============================================================
//  ARSENAL IA — PACK "100 PROMPTS PARA VENDER EN REDES CON IA"
//  100 prompts verificados, vendibles y actualizados (2026)
//  Compatibles con ChatGPT (GPT-5), Claude, Gemini, Grok
// ============================================================

const PACK_CATS = [
  { id: "all",        icon: "🗂️", name: "Todos" },
  { id: "redes",      icon: "📱", name: "Redes sociales" },
  { id: "copy",       icon: "✍️", name: "Copywriting y ventas" },
  { id: "ads",        icon: "🎯", name: "Facebook y Meta Ads" },
  { id: "viral",      icon: "🔥", name: "Contenido viral" },
  { id: "mensajes",   icon: "💬", name: "WhatsApp y email" },
  { id: "estrategia", icon: "🚀", name: "Estrategia y marca" }
];

const PACK_PROMPTS = [

  // ========== BLOQUE 1: REDES SOCIALES (1–20) ==========
  {
    cat: "redes",
    t: "Calendario de contenido para 30 días",
    desc: "Nunca más te quedes sin saber qué publicar. Genera un mes entero de ideas organizadas.",
    p: `Actúa como estratega de redes sociales con 10 años de experiencia. Mi negocio es [DESCRIBE TU NEGOCIO] y mi cliente ideal es [DESCRIBE A QUIÉN LE VENDES]. Crea un calendario de contenido para 30 días para [INSTAGRAM / FACEBOOK / TIKTOK]. Para cada día dame: 1) El tipo de publicación (educativo, venta, entretenimiento, testimonio, detrás de cámaras), 2) El tema o gancho específico, 3) Una idea de imagen o video. Distribuye el contenido con la regla 80/20: 80% valor y 20% venta directa. Organízalo en una tabla por semanas.`
  },
  {
    cat: "redes",
    t: "10 ideas de posts que enganchan",
    desc: "Rompe el bloqueo creativo. Ideas pensadas para detener el scroll de tu audiencia.",
    p: `Eres un creador de contenido viral experto en [TU NICHO]. Dame 10 ideas de publicaciones para redes sociales que generen mucha interacción (comentarios, guardados y compartidos). Para cada idea incluye: el gancho de la primera línea, el desarrollo en 2-3 frases, y un llamado a la acción al final. El tono debe ser cercano y conversacional, dirigido a [TU CLIENTE IDEAL]. Evita ideas genéricas: quiero ángulos originales que mi competencia no esté usando.`
  },
  {
    cat: "redes",
    t: "Bio de Instagram que convierte",
    desc: "Tu bio es tu vitrina. Conviértela en una máquina de captar seguidores y clientes.",
    p: `Actúa como consultor de marca personal en Instagram. Escribe 3 versiones de una biografía optimizada para mi perfil. Mi negocio es [DESCRIBE], lo que ofrezco es [PRODUCTO/SERVICIO] y mi cliente ideal es [DESCRIBE]. Cada bio debe: dejar claro qué hago y a quién ayudo en la primera línea, incluir un beneficio concreto, tener una llamada a la acción hacia mi enlace, y usar máximo 150 caracteres. Explícame por qué cada versión funciona.`
  },
  {
    cat: "redes",
    t: "Reel viral en 15 segundos",
    desc: "El formato que más alcance da hoy. Guion listo para grabar en minutos.",
    p: `Eres experto en Reels y TikToks virales. Crea el guion de un video corto (15-20 segundos) para promocionar [TU PRODUCTO/SERVICIO] sin que parezca un anuncio. Dame: 1) El gancho de los primeros 3 segundos (lo más importante), 2) El texto exacto que debo decir o poner en pantalla, segundo a segundo, 3) Sugerencia de qué grabar visualmente, 4) Texto para el copy del post y hashtags. El objetivo es que la gente lo vea completo y quiera saber más.`
  },
  {
    cat: "redes",
    t: "Carrusel educativo de 7 láminas",
    desc: "El contenido que más se guarda y comparte. Posiciona tu marca como experta.",
    p: `Actúa como diseñador de contenido educativo para redes. Crea el contenido completo de un carrusel de 7 láminas para Instagram sobre [TEMA RELACIONADO CON TU NEGOCIO]. Lámina 1: portada con un título irresistible que prometa un beneficio. Láminas 2 a 6: un punto clave por lámina, con texto corto y fácil de leer. Lámina 7: resumen + llamado a la acción para que me escriban o compren. El tono debe educar y al mismo tiempo demostrar que sé del tema.`
  },
  {
    cat: "redes",
    t: "Responde comentarios y convierte en ventas",
    desc: "Cada comentario es un cliente potencial. Aprende a llevarlo a la compra.",
    p: `Eres experto en conversión por redes sociales. Tengo este comentario en una de mis publicaciones: "[PEGA EL COMENTARIO]". Mi producto es [DESCRIBE]. Escríbeme 3 formas de responder ese comentario que: agreguen valor, generen confianza, y abran la puerta a llevar la conversación al privado para cerrar una venta, sin sonar desesperado ni vendedor. Que suene natural y humano.`
  },
  {
    cat: "redes",
    t: "30 hashtags estratégicos por nicho",
    desc: "Deja de usar hashtags al azar. Una mezcla que sí te trae el público correcto.",
    p: `Actúa como experto en alcance orgánico de Instagram. Mi negocio es [DESCRIBE] y mi público es [DESCRIBE]. Dame una lista de 30 hashtags organizados en 3 grupos: 10 hashtags grandes (mucho volumen), 10 medianos (nicho específico), y 10 pequeños (muy específicos y con poca competencia). Explícame brevemente la estrategia de mezclar los tres tamaños para ganar alcance real.`
  },
  {
    cat: "redes",
    t: "Historia de Instagram que vende",
    desc: "Las historias venden más que el feed. Secuencia diseñada para cerrar ventas.",
    p: `Eres estratega de ventas por historias de Instagram. Diseña una secuencia de 5 historias para vender [TU PRODUCTO/SERVICIO]. Historia 1: capta atención con un problema que tiene mi cliente. Historia 2: agita ese problema. Historia 3: presenta mi producto como la solución. Historia 4: prueba (testimonio, resultado, demostración). Historia 5: llamado a la acción con urgencia y sticker de enlace o "desliza para comprar". Dame el texto de cada historia y qué mostrar visualmente.`
  },
  {
    cat: "redes",
    t: "Convierte un testimonio en post de venta",
    desc: "La prueba social vende sola. Transforma un mensaje de cliente feliz en contenido.",
    p: `Actúa como copywriter especializado en prueba social. Tengo este testimonio de un cliente: "[PEGA EL TESTIMONIO O RESULTADO]". Conviértelo en una publicación de redes que genere deseo de comprar en quien la vea. Resalta el problema que tenía el cliente antes, el resultado que obtuvo, y termina invitando a otros a vivir lo mismo. Que no suene a comercial forzado, sino a una historia real e inspiradora.`
  },
  {
    cat: "redes",
    t: "Plan de contenido para lanzar un producto",
    desc: "¿Vas a lanzar algo nuevo? Crea expectativa los días antes para vender más.",
    p: `Eres experto en lanzamientos por redes sociales. Voy a lanzar [TU PRODUCTO/SERVICIO] en [FECHA]. Crea un plan de contenido de 7 días previos al lanzamiento para generar expectativa y deseo. Día por día, dime qué publicar para: despertar curiosidad, mostrar el problema que resuelve, dar adelantos, generar lista de interesados, y crear urgencia para el día del lanzamiento. Incluye ideas de posts e historias.`
  },
  {
    cat: "redes",
    t: "Caption que detiene el scroll",
    desc: "La primera línea lo es todo. Aprende a escribir textos que la gente sí lee.",
    p: `Actúa como copywriter de redes sociales. Escribe 5 captions (textos para publicaciones) sobre [TEMA O PRODUCTO]. Cada uno debe empezar con una primera línea tan potente que obligue a dejar de hacer scroll. Usa diferentes ganchos: una pregunta, un dato sorprendente, una afirmación polémica, una historia corta, y un error común. Cada caption debe terminar con un llamado a la acción claro. Tono cercano para [TU CLIENTE IDEAL].`
  },
  {
    cat: "redes",
    t: "Ideas de contenido para cuenta sin mostrar la cara",
    desc: "¿Te da pena salir en cámara? Crea contenido potente sin aparecer tú.",
    p: `Eres experto en cuentas "faceless" (sin mostrar el rostro). Mi nicho es [DESCRIBE]. Dame 15 ideas de contenido que pueda crear sin mostrar mi cara: usando texto en pantalla, grabaciones de objetos, capturas, voz en off, o material de archivo. Para cada idea dime el formato y el gancho. El objetivo es crecer y vender [TU PRODUCTO] sin tener que aparecer en cámara.`
  },
  {
    cat: "redes",
    t: "Convierte un artículo o video largo en 10 posts",
    desc: "Aprovecha al máximo cada contenido. Un solo tema, diez publicaciones.",
    p: `Actúa como estratega de reciclaje de contenido. Te voy a dar un tema o texto largo: "[PEGA TU CONTENIDO O TEMA]". Conviértelo en 10 publicaciones cortas e independientes para redes sociales. Cada una debe poder entenderse sola, tener su propio gancho, y aportar valor. Así aprovecho un solo contenido para llenar mi calendario de varios días.`
  },
  {
    cat: "redes",
    t: "Responde una objeción común en un post",
    desc: "\"Está muy caro\", \"no tengo tiempo\"... Resuelve las dudas que frenan tus ventas.",
    p: `Eres experto en ventas y manejo de objeciones. La objeción más común que recibo es: "[ESCRIBE LA OBJECIÓN, ej: está muy caro / no tengo tiempo / no sé si funciona]". Mi producto es [DESCRIBE]. Escribe una publicación de redes que responda esa objeción de forma inteligente, cambie la perspectiva del cliente, y lo acerque a comprar. Que no suene a que estoy a la defensiva, sino educando.`
  },
  {
    cat: "redes",
    t: "Gancho de apertura para 10 videos",
    desc: "Los primeros 3 segundos deciden si te ven o te ignoran. Domínalos.",
    p: `Actúa como guionista de contenido viral. Dame 10 ganchos de apertura (primeros 3 segundos) diferentes para videos cortos sobre [TU TEMA O PRODUCTO]. Cada gancho debe generar tanta curiosidad o emoción que sea imposible saltar el video. Usa fórmulas probadas: "deja de hacer esto...", "nadie te dijo que...", "el error que te cuesta...", "en 3 pasos...", etc. Que sean específicos para mi nicho.`
  },
  {
    cat: "redes",
    t: "Mini historia personal que conecta y vende",
    desc: "Las historias venden más que los datos. Crea una que enganche a tu audiencia.",
    p: `Eres experto en storytelling para marca personal. Ayúdame a contar una historia breve y poderosa para conectar con mi audiencia y vender [TU PRODUCTO/SERVICIO]. Mi historia o experiencia es: [CUENTA BREVEMENTE TU SITUACIÓN]. Estructúrala con: una situación inicial difícil, un punto de quiebre, la transformación, y cómo eso se conecta con lo que ofrezco hoy. Que emocione y genere identificación, sin ser dramática de más.`
  },
  {
    cat: "redes",
    t: "Publicación para volverte tendencia local",
    desc: "Si vendes en tu ciudad, atrae clientes cercanos con contenido local.",
    p: `Actúa como experto en marketing local. Mi negocio es [DESCRIBE] y está en [TU CIUDAD/ZONA]. Crea 5 ideas de publicaciones diseñadas para atraer clientes de mi zona: usando referencias locales, lugares conocidos, modismos de la región, y problemas específicos de la gente de aquí. El objetivo es que la gente local sienta que les hablo directamente a ellos y quieran comprarme.`
  },
  {
    cat: "redes",
    t: "Encuesta o pregunta para activar tu audiencia",
    desc: "Una audiencia que interactúa, compra. Reactiva a tus seguidores dormidos.",
    p: `Eres experto en engagement de redes sociales. Dame 10 ideas de preguntas, encuestas o dinámicas para publicar en historias o posts que: hagan que mi audiencia interactúe, me den información útil sobre lo que quieren comprar, y reactiven a los seguidores que ya no me prestan atención. Relacionadas con [TU NEGOCIO/NICHO]. Que sean fáciles de responder con un toque o un emoji.`
  },
  {
    cat: "redes",
    t: "Plan para crecer de 0 a 1.000 seguidores",
    desc: "Empieza desde cero con una estrategia clara, sin gastar en publicidad.",
    p: `Actúa como estratega de crecimiento orgánico en redes. Estoy empezando una cuenta nueva para [TU NEGOCIO/NICHO] desde cero. Dame un plan paso a paso para llegar a los primeros 1.000 seguidores reales e interesados sin pagar publicidad. Incluye: tipo de contenido a publicar, frecuencia, estrategia de interacción con otras cuentas, uso de tendencias, y cómo convertir esos seguidores en clientes. Sé concreto y realista.`
  },
  {
    cat: "redes",
    t: "Publicación de \"antes y después\"",
    desc: "El formato que más confianza genera. Muestra resultados que venden solos.",
    p: `Eres copywriter experto en demostrar resultados. Ayúdame a crear una publicación de "antes y después" para mi negocio [DESCRIBE]. El antes es: [SITUACIÓN/PROBLEMA DEL CLIENTE]. El después es: [RESULTADO QUE LOGRA CON MI PRODUCTO]. Escribe el texto que acompañe las imágenes, resaltando la transformación de forma que el lector piense "yo también quiero eso". Termina con un llamado a la acción.`
  },

  // ========== BLOQUE 2: COPYWRITING Y VENTAS (21–40) ==========
  {
    cat: "copy",
    t: "Texto de venta con fórmula AIDA",
    desc: "La fórmula más probada del marketing. Convierte lectores en compradores.",
    p: `Actúa como copywriter profesional de respuesta directa. Escribe un texto de venta para [TU PRODUCTO/SERVICIO] usando la fórmula AIDA: Atención (un gancho que pare al lector), Interés (desarrolla el problema que resuelve), Deseo (muestra los beneficios y la transformación), Acción (llamado claro a comprar). Mi cliente ideal es [DESCRIBE] y su mayor dolor es [DESCRIBE]. El tono debe ser persuasivo pero cercano.`
  },
  {
    cat: "copy",
    t: "Descripción de producto irresistible",
    desc: "Deja de describir características. Aprende a vender beneficios y emociones.",
    p: `Eres experto en fichas de producto que venden. Escribe una descripción persuasiva para [TU PRODUCTO]. Sus características son: [LISTA LAS CARACTERÍSTICAS]. En lugar de solo listar características, conviértelas en beneficios y emociones para el cliente. Incluye: un titular llamativo, el texto de venta, y 3 razones por las que comprarlo ya. Dirigido a [TU CLIENTE IDEAL].`
  },
  {
    cat: "copy",
    t: "5 titulares que hacen clic",
    desc: "El titular decide si leen o ignoran. Genera opciones que sí captan.",
    p: `Actúa como experto en titulares publicitarios. Dame 5 titulares irresistibles para promocionar [TU PRODUCTO/SERVICIO/CONTENIDO]. Usa diferentes técnicas: curiosidad, beneficio directo, urgencia, número específico, y miedo a perderse algo. Mi público es [DESCRIBE]. Cada titular debe generar ganas de saber más. Después dime cuál recomiendas y por qué.`
  },
  {
    cat: "copy",
    t: "Carta de ventas completa",
    desc: "El texto largo que vende productos de mayor valor. Estructura profesional.",
    p: `Eres copywriter de cartas de venta de alto nivel. Escribe una carta de ventas completa para [TU PRODUCTO/SERVICIO] que cuesta [PRECIO]. Estructura: titular impactante, identificación del problema, agitación del dolor, presentación de la solución, beneficios concretos, prueba social, oferta clara, manejo de objeciones, garantía, y llamado a la acción con urgencia. Cliente ideal: [DESCRIBE]. Que sea convincente y genere confianza.`
  },
  {
    cat: "copy",
    t: "Frase de cierre que rompe la indecisión",
    desc: "Para el cliente que \"lo va a pensar\". Empújalo a decidir hoy.",
    p: `Actúa como cerrador de ventas experto. Mi cliente está indeciso sobre comprar [TU PRODUCTO]. Dame 7 frases de cierre diferentes para usar en el momento final de la venta, que: generen urgencia real, eliminen el miedo a equivocarse, y lo motiven a decidir ahora sin presionarlo de forma agresiva. Que suenen naturales y empáticas, no manipuladoras.`
  },
  {
    cat: "copy",
    t: "Garantía que elimina el miedo a comprar",
    desc: "El miedo frena ventas. Una buena garantía las dispara.",
    p: `Eres experto en ofertas irresistibles. Ayúdame a redactar una garantía poderosa para [TU PRODUCTO/SERVICIO] que elimine el riesgo percibido por el cliente y lo anime a comprar con confianza. Dame 3 opciones de garantía diferentes y explícame los pros de cada una. Mi producto es [DESCRIBE] y la objeción principal de mis clientes es [DESCRIBE].`
  },
  {
    cat: "copy",
    t: "Oferta irresistible con bonos",
    desc: "Haz que el precio parezca un regalo. Estructura una oferta difícil de rechazar.",
    p: `Actúa como experto en construcción de ofertas. Mi producto principal es [DESCRIBE] y cuesta [PRECIO]. Ayúdame a construir una oferta irresistible agregando bonos de valor percibido. Sugiéreme: 3-4 bonos que pueda incluir (que sean fáciles de entregar), cómo presentar el valor total vs el precio que paga, y cómo comunicar la oferta para que sienta que es una ganga. El objetivo es que diga "sería tonto no aprovechar esto".`
  },
  {
    cat: "copy",
    t: "Texto que crea urgencia sin mentir",
    desc: "La urgencia acelera la decisión. Crea una honesta y efectiva.",
    p: `Eres copywriter ético experto en urgencia. Ayúdame a crear urgencia real para vender [TU PRODUCTO/SERVICIO] sin inventar mentiras. Dame 5 formas honestas de generar urgencia: cupos limitados reales, fecha límite real, bono por tiempo limitado, aumento de precio próximo, etc. Para cada una, escribe el texto exacto que usaría en mi publicación o mensaje. Adáptalo a [TU NEGOCIO].`
  },
  {
    cat: "copy",
    t: "Propuesta de valor en una sola frase",
    desc: "Si no puedes explicar tu negocio en una frase, pierdes clientes. Resuélvelo.",
    p: `Actúa como estratega de marca. Ayúdame a crear mi propuesta de valor en una sola frase clara y poderosa. Mi negocio es [DESCRIBE], ayudo a [TU CLIENTE IDEAL] a lograr [RESULTADO] sin [LO QUE QUIEREN EVITAR]. Dame 5 versiones diferentes de esa frase, que sean memorables y dejen claro por qué deberían elegirme a mí. Después recomiéndame la mejor.`
  },
  {
    cat: "copy",
    t: "Guion de venta para llamada o mensaje",
    desc: "Para cerrar ventas hablando o chateando. Paso a paso, sin improvisar.",
    p: `Eres experto en ventas consultivas. Escribe un guion de venta para cerrar [TU PRODUCTO/SERVICIO] por llamada o mensaje de WhatsApp. Estructura: saludo y conexión, preguntas para descubrir la necesidad del cliente, presentación de la solución adaptada a lo que dijo, manejo de las 3 objeciones más comunes ([LISTA TUS OBJECIONES]), y cierre. Que suene natural y consultivo, no a vendedor agresivo de teléfono.`
  },
  {
    cat: "copy",
    t: "Reescribe tu texto para que venda más",
    desc: "¿Tienes un texto que no convierte? Conviértelo en uno que sí vende.",
    p: `Actúa como editor de copywriting de ventas. Aquí está un texto que estoy usando para vender pero no me funciona bien: "[PEGA TU TEXTO ACTUAL]". Reescríbelo para que sea mucho más persuasivo: mejora el gancho, resalta beneficios en vez de características, agrega emoción, y fortalece el llamado a la acción. Explícame qué cambiaste y por qué la nueva versión convierte más.`
  },
  {
    cat: "copy",
    t: "Storytelling de marca que vende",
    desc: "La gente compra historias, no productos. Construye la de tu marca.",
    p: `Eres experto en narrativa de marca. Ayúdame a construir la historia de mi marca [NOMBRE] para conectar emocionalmente y vender más. Mi origen/motivación es: [CUENTA POR QUÉ EMPEZASTE]. Lo que ofrezco es [DESCRIBE]. Crea una historia de marca que: muestre el porqué detrás de mi negocio, genere identificación con mi cliente, y posicione mi producto como parte de algo más grande. Que inspire confianza y diferencie de la competencia.`
  },
  {
    cat: "copy",
    t: "Lista de beneficios que sí importan",
    desc: "Traduce lo que vendes en razones reales para comprar.",
    p: `Actúa como copywriter de beneficios. Mi producto es [DESCRIBE] con estas características: [LISTA]. Conviértelas en una lista de beneficios reales que le importen a mi cliente. Para cada característica usa la fórmula "esto significa que tú...". Después ordena los beneficios del más poderoso al menos, para que sepa cuáles destacar primero en mi publicidad.`
  },
  {
    cat: "copy",
    t: "Texto para el botón de compra",
    desc: "El detalle que mucha gente ignora. Un buen botón aumenta las ventas.",
    p: `Eres experto en optimización de conversión. Dame 10 opciones de texto para el botón de compra o llamado a la acción de [TU PRODUCTO/SERVICIO]. En vez del aburrido "Comprar", quiero opciones que generen más ganas de hacer clic, enfocadas en el beneficio o la transformación. Ejemplos del estilo que busco: "Quiero empezar ya", "Dame acceso ahora". Adáptalos a mi oferta.`
  },
  {
    cat: "copy",
    t: "Anuncio clasificado tipo Marketplace",
    desc: "Para vender en Facebook Marketplace o grupos. Texto que genera mensajes.",
    p: `Actúa como experto en ventas por Marketplace y grupos de Facebook. Escribe un anuncio para vender [TU PRODUCTO/SERVICIO] que genere muchos mensajes de interesados. Incluye: un título que destaque entre los demás, una descripción clara con los beneficios, manejo de la confianza (por qué comprarme a mí), y una llamada a escribirme. Tono directo y honesto, adaptado al público de [TU ZONA/CIUDAD].`
  },
  {
    cat: "copy",
    t: "Promesa principal de tu oferta",
    desc: "Define la gran promesa que hará que te compren. El corazón de tu marketing.",
    p: `Eres estratega de marketing de respuesta directa. Ayúdame a definir la GRAN PROMESA de mi oferta [DESCRIBE TU PRODUCTO]. Debe ser el resultado más deseado que mi cliente logra, expresado de forma específica y creíble. Dame 5 versiones de la promesa principal usando la estructura "logra [resultado deseado] en [tiempo] sin [obstáculo común]". Después dime cuál es más potente y por qué.`
  },
  {
    cat: "copy",
    t: "Microcopys para tu perfil y tienda",
    desc: "Los textos pequeños también venden. Optimiza cada palabra de tu negocio.",
    p: `Actúa como copywriter de detalles. Ayúdame a escribir los textos cortos (microcopys) de mi negocio [DESCRIBE]: el texto del destacado de Instagram, la descripción de mi catálogo, el mensaje de "gracias por tu compra", y el texto de mi enlace de bio. Cada uno corto, claro y con personalidad de marca. Tono [CERCANO / PROFESIONAL / DIVERTIDO según tu marca].`
  },
  {
    cat: "copy",
    t: "Convierte características técnicas en lenguaje simple",
    desc: "Si tu cliente no entiende, no compra. Habla su idioma.",
    p: `Eres experto en comunicación clara. Mi producto tiene estas características técnicas que mi cliente no entiende: "[PEGA LAS CARACTERÍSTICAS TÉCNICAS]". Tradúcelas a un lenguaje simple y cotidiano que cualquiera entienda, conectándolas con lo que el cliente realmente quiere lograr. Que después de leerlo, mi cliente piense "¡eso es justo lo que necesito!".`
  },
  {
    cat: "copy",
    t: "Texto de \"por qué elegirme a mí\"",
    desc: "Diferénciate de la competencia con un argumento que convence.",
    p: `Actúa como estratega de diferenciación. Ayúdame a escribir un texto persuasivo que responda "¿por qué comprarte a ti y no a la competencia?". Mi negocio es [DESCRIBE], lo que me hace diferente es [ESCRIBE TUS VENTAJAS O DUDA SI NO SABES]. Si no tengo clara mi diferenciación, ayúdame a encontrarla haciéndome preguntas. El resultado debe ser un argumento que genere confianza y haga que me elijan a mí.`
  },

  {
    cat: "copy",
    t: "Texto que conecta con el dolor del cliente",
    desc: "La gente compra para resolver un dolor. Háblale directo a lo que le molesta.",
    p: `Actúa como copywriter experto en psicología de ventas. Mi cliente ideal sufre este problema o frustración: "[DESCRIBE EL DOLOR DE TU CLIENTE]". Mi producto [DESCRIBE] lo soluciona. Escribe un texto de venta que conecte profundamente con ese dolor: descríbelo de forma que el cliente sienta "esto me pasa a mí", agita las consecuencias de no resolverlo, y presenta mi producto como el alivio. Que genere la urgencia de comprar para dejar de sufrir ese problema.`
  },

  // ========== BLOQUE 3: FACEBOOK Y META ADS (41–58) ==========
  {
    cat: "ads",
    t: "Anuncio de Facebook que convierte",
    desc: "El texto exacto para tu campaña pagada. Diseñado para generar ventas.",
    p: `Actúa como especialista en Facebook Ads con experiencia en ventas. Escribe un anuncio completo para promocionar [TU PRODUCTO/SERVICIO]. Incluye: 3 variaciones del texto principal (una corta, una media, una con historia), 5 titulares, y 2 descripciones. Mi cliente ideal es [DESCRIBE] y su mayor problema es [DESCRIBE]. El objetivo es [VENTAS / MENSAJES / TRÁFICO]. Que enganche en la primera línea y termine con un llamado claro.`
  },
  {
    cat: "ads",
    t: "Segmentación de público para tu anuncio",
    desc: "El error #1 en ads es apuntarle a todos. Define a quién mostrarle tu anuncio.",
    p: `Eres experto en segmentación de Meta Ads. Mi producto es [DESCRIBE] y mi cliente ideal es [DESCRIBE LO QUE SEPAS: edad, género, ubicación, intereses]. Ayúdame a definir la mejor segmentación para mi anuncio: rangos de edad recomendados, ubicaciones, intereses y comportamientos a incluir, y a quién excluir. Dame también 2 públicos diferentes para probar y ver cuál funciona mejor.`
  },
  {
    cat: "ads",
    t: "5 ganchos para probar en tus anuncios",
    desc: "No sabes cuál funciona hasta que pruebas. Ten varios listos para testear.",
    p: `Actúa como estratega de anuncios pagados. Dame 5 ganchos (primeras líneas) completamente diferentes para anuncios de [TU PRODUCTO/SERVICIO], para probar cuál genera más resultados. Usa ángulos distintos: el problema, el deseo, la curiosidad, la objeción, y la prueba/resultado. Mi público es [DESCRIBE]. Cada gancho debe detener el scroll en el feed de Facebook o Instagram.`
  },
  {
    cat: "ads",
    t: "Presupuesto y estrategia para empezar con poco",
    desc: "¿Poco dinero para ads? Aprende a invertirlo bien desde el primer día.",
    p: `Eres consultor de publicidad para presupuestos pequeños. Quiero promocionar [TU PRODUCTO/SERVICIO] en Facebook/Instagram pero tengo un presupuesto bajo de [TU PRESUPUESTO]. Dame una estrategia realista: cuánto invertir por día, qué tipo de campaña elegir, cuántos anuncios probar, qué métricas mirar para saber si funciona, y cuándo escalar. Explícamelo simple, no tengo experiencia avanzada en ads.`
  },
  {
    cat: "ads",
    t: "Anuncio para generar mensajes de WhatsApp",
    desc: "El formato ideal para cobro manual. Lleva clientes directo a tu chat.",
    p: `Actúa como experto en campañas de mensajes. Escribe un anuncio diseñado para que la gente me escriba por WhatsApp para comprar [TU PRODUCTO/SERVICIO]. El texto debe: generar interés, dejar claro el beneficio, y motivar a dar clic en "Enviar mensaje". Incluye también el mensaje automático de bienvenida que recibirán al escribirme, que continúe la conversación hacia la venta. Producto: [DESCRIBE]. Precio: [PRECIO].`
  },
  {
    cat: "ads",
    t: "Diagnóstico: por qué mi anuncio no vende",
    desc: "¿Gastaste y no vendiste? Encuentra qué está fallando.",
    p: `Eres auditor de campañas de Facebook Ads. Mi anuncio para [TU PRODUCTO] no está generando ventas. Esto es lo que tengo: texto del anuncio "[PEGA EL TEXTO]", público al que le llega [DESCRIBE], y resultados hasta ahora [DESCRIBE: clics, costo, ventas]. Analiza qué podría estar fallando (el gancho, la oferta, el público, la imagen, el precio) y dame recomendaciones concretas para mejorar.`
  },
  {
    cat: "ads",
    t: "Texto para imagen o creativo del anuncio",
    desc: "La imagen capta, el texto sobre ella convence. Crea el copy visual.",
    p: `Actúa como director creativo de anuncios. Para mi anuncio de [TU PRODUCTO/SERVICIO], dame el texto que debe ir SOBRE la imagen o video (el texto que se ve en el creativo). Quiero 5 opciones cortas y potentes que detengan el scroll y generen ganas de leer más. Que comuniquen el beneficio principal o despierten curiosidad en pocas palabras. Público: [DESCRIBE].`
  },
  {
    cat: "ads",
    t: "Embudo simple de anuncios para vender",
    desc: "No basta un solo anuncio. Aprende la secuencia que convierte desconocidos en clientes.",
    p: `Eres estratega de embudos de publicidad. Ayúdame a diseñar un embudo de anuncios simple para vender [TU PRODUCTO/SERVICIO]. Explícame: qué anuncio mostrar primero a gente que no me conoce (para captar atención), qué mostrarle después a quien interactuó (para generar confianza), y qué anuncio de cierre mostrar a quien ya mostró interés (para vender). Dame la idea de cada paso adaptada a mi negocio. Producto: [DESCRIBE].`
  },
  {
    cat: "ads",
    t: "Anuncio basado en una objeción",
    desc: "Convierte la duda de tu cliente en el ángulo de tu anuncio.",
    p: `Actúa como copywriter de anuncios. La razón principal por la que la gente NO compra [TU PRODUCTO] es: "[ESCRIBE LA OBJECIÓN]". Escribe un anuncio que ataque directamente esa objeción desde el inicio, la desmonte con argumentos o pruebas, y convierta esa duda en una razón para comprar. Que el cliente sienta "ah, eso era justo lo que me preocupaba, y ya no es problema".`
  },
  {
    cat: "ads",
    t: "Públicos similares y retargeting explicado",
    desc: "Las dos estrategias que más venden en Meta. Aprende a usarlas en tu negocio.",
    p: `Eres experto en Meta Ads. Explícame de forma simple y aplicada a mi negocio [DESCRIBE] cómo usar dos estrategias clave: 1) Retargeting: volver a mostrar anuncios a quien ya visitó mi página o interactuó conmigo. 2) Públicos similares: encontrar gente parecida a mis clientes actuales. Dime paso a paso cómo aprovecharlas para vender más [TU PRODUCTO], incluso si estoy empezando.`
  },
  {
    cat: "ads",
    t: "Anuncio con prueba social",
    desc: "Los testimonios en ads venden el doble. Estructura uno alrededor de un resultado.",
    p: `Actúa como copywriter de anuncios con prueba social. Tengo este testimonio o resultado de cliente: "[PEGA EL TESTIMONIO/RESULTADO]". Escribe un anuncio de Facebook/Instagram que use esa prueba social como elemento central para vender [TU PRODUCTO]. Que genere credibilidad y haga que el lector piense "si le funcionó a esa persona, a mí también". Incluye el texto y un llamado a la acción.`
  },
  {
    cat: "ads",
    t: "Calendario de anuncios para una semana",
    desc: "Organiza tu inversión publicitaria con un plan claro de 7 días.",
    p: `Eres planificador de campañas publicitarias. Ayúdame a organizar mis anuncios para una semana de promoción de [TU PRODUCTO/SERVICIO]. Día por día, dime: qué tipo de anuncio mostrar, a qué público, con qué objetivo, y qué ángulo usar. La meta es generar [VENTAS/MENSAJES] de forma progresiva. Tengo un presupuesto de [TU PRESUPUESTO] para la semana. Sé práctico y concreto.`
  },
  {
    cat: "ads",
    t: "Anuncio de oferta por tiempo limitado",
    desc: "La urgencia multiplica resultados en ads. Crea una campaña de oferta.",
    p: `Actúa como experto en campañas de promoción. Voy a hacer una oferta especial de [TU PRODUCTO] con [DESCUENTO/BONO] por tiempo limitado hasta [FECHA]. Escribe el anuncio que genere urgencia y empuje a comprar ya. Incluye: gancho con la oferta, beneficios, la urgencia de la fecha límite, y llamado a la acción. Dame 2 versiones para probar. Público: [DESCRIBE].`
  },
  {
    cat: "ads",
    t: "Convierte un post orgánico exitoso en anuncio",
    desc: "Si una publicación funcionó gratis, impúlsala con pauta. Adáptala primero.",
    p: `Eres estratega de pauta. Tengo una publicación que funcionó bien de forma orgánica: "[PEGA EL TEXTO DEL POST]". Ayúdame a convertirla en un anuncio pagado optimizado: ajusta el texto para que funcione como publicidad, fortalece el gancho y el llamado a la acción, y dime a qué público mostrarlo. Producto/objetivo: [DESCRIBE].`
  },
  {
    cat: "ads",
    t: "Métricas que sí importan en tus anuncios",
    desc: "Deja de mirar likes. Aprende qué números deciden si ganas o pierdes dinero.",
    p: `Actúa como analista de Facebook Ads para principiantes. Explícame de forma simple cuáles son las métricas que DEBO mirar para saber si mi anuncio de [TU PRODUCTO] está funcionando o estoy perdiendo dinero. Para cada métrica importante (como costo por resultado, CTR, etc.) dime: qué es en palabras simples, qué valor es bueno o malo, y qué hacer si está mal. Sin tecnicismos complicados.`
  },
  {
    cat: "ads",
    t: "Anuncio en formato historia/testimonio",
    desc: "El formato que no parece anuncio. La gente lo lee porque parece una historia real.",
    p: `Eres copywriter de anuncios narrativos. Escribe un anuncio para [TU PRODUCTO/SERVICIO] en formato de historia real, que no parezca publicidad. Estructura: empieza con una situación con la que mi cliente se identifica, cuenta un problema, muestra el descubrimiento de mi producto como solución, y el resultado. Que se sienta auténtico y humano. Producto: [DESCRIBE]. Cliente ideal: [DESCRIBE].`
  },
  {
    cat: "ads",
    t: "Plan para tu primera campaña paso a paso",
    desc: "¿Nunca has pautado? Aquí está tu guía desde cero hasta publicar.",
    p: `Actúa como mentor de Facebook Ads para principiantes absolutos. Nunca he hecho un anuncio pagado y quiero promocionar [TU PRODUCTO/SERVICIO]. Dame una guía paso a paso, desde cero, de lo que debo hacer para lanzar mi primera campaña: qué definir antes de empezar, qué objetivo elegir, cómo armar el público, qué presupuesto poner, y qué revisar después de publicar. Explícamelo como si nunca hubiera tocado el administrador de anuncios.`
  },

  {
    cat: "ads",
    t: "Variaciones de un anuncio que ya funciona",
    desc: "Cuando algo funciona, no lo cambies: multiplícalo. Crea variantes para no quemar tu anuncio.",
    p: `Eres experto en optimización de campañas de Meta Ads. Tengo un anuncio que está funcionando bien: "[PEGA EL TEXTO DEL ANUNCIO QUE FUNCIONA]". Para evitar que la audiencia se canse de verlo y seguir escalando, dame 5 variaciones del mismo anuncio que mantengan el ángulo ganador pero cambien la redacción, el gancho o el enfoque. Así puedo rotarlos y mantener el rendimiento. Producto: [DESCRIBE].`
  },

  // ========== BLOQUE 4: CONTENIDO VIRAL (59–72) ==========
  {
    cat: "viral",
    t: "Idea de video con potencial viral",
    desc: "Lo que se vuelve viral no es suerte, es estructura. Genera ideas con gancho real.",
    p: `Actúa como experto en contenido viral de TikTok e Instagram. Mi nicho es [DESCRIBE]. Dame 10 ideas de videos cortos con alto potencial de volverse virales. Para cada una incluye: el concepto, el gancho de los primeros segundos, y por qué tiene potencial de ser compartido masivamente. Usa formatos que están funcionando ahora: tutoriales rápidos, errores comunes, transformaciones, datos sorprendentes, opiniones polémicas. Que se relacionen con mi negocio para atraer clientes, no solo vistas.`
  },
  {
    cat: "viral",
    t: "Aprovecha una tendencia para tu negocio",
    desc: "Súbete a lo que ya es tendencia, pero conéctalo con lo que vendes.",
    p: `Eres experto en marketing de tendencias. Hay una tendencia/audio/formato popular ahora mismo que es: [DESCRIBE LA TENDENCIA O DUDA SI NO SABES]. Mi negocio es [DESCRIBE]. Ayúdame a crear contenido que aproveche esa tendencia pero conectándola con mi producto, sin que se vea forzado. Si no conozco ninguna tendencia actual, dame ideas de formatos virales atemporales que pueda adaptar a mi nicho.`
  },
  {
    cat: "viral",
    t: "Hook viral con la fórmula del bucle abierto",
    desc: "Mantén a la gente viendo hasta el final con curiosidad imposible de resistir.",
    p: `Actúa como guionista viral. Crea 5 ganchos de video usando la técnica del "bucle abierto": empezar con algo que genere tanta curiosidad que la persona NECESITE ver el video completo para saber la respuesta. Tema: [TU NICHO O PRODUCTO]. Ejemplos del estilo: "Hice esto y pasó algo que no esperaba...", "El error que el 90% comete sin saber...". Adáptalos a mi negocio.`
  },
  {
    cat: "viral",
    t: "Serie de contenido que engancha y fideliza",
    desc: "Una serie hace que vuelvan por más. Crea contenido que genere seguidores fieles.",
    p: `Eres estratega de contenido seriado. Ayúdame a crear el concepto de una serie de contenido recurrente para mis redes (ej: "Lunes de tips", "El error de la semana"). Mi nicho es [DESCRIBE]. Dame 3 ideas de series diferentes, cada una con: el nombre, el concepto, por qué la gente querría seguirla, y 5 ideas de episodios. El objetivo es que mi audiencia espere mi contenido y se vuelva fiel.`
  },
  {
    cat: "viral",
    t: "Contenido polémico (pero inteligente)",
    desc: "Una opinión fuerte genera debate y alcance. Aprende a usarla con cabeza.",
    p: `Actúa como estratega de contenido de opinión. Mi nicho es [DESCRIBE]. Dame 5 opiniones o afirmaciones polémicas (pero defendibles y profesionales) que pueda publicar para generar debate, comentarios y alcance, sin dañar mi marca ni ofender innecesariamente. Para cada una, dame el argumento que la respalda. El objetivo es destacar y generar conversación que atraiga a mi cliente ideal.`
  },
  {
    cat: "viral",
    t: "Video educativo que se hace viral",
    desc: "Enseñar también vende. Crea tutoriales rápidos que la gente quiere guardar.",
    p: `Eres creador de contenido educativo viral. Crea el guion de un video corto donde enseño algo útil de [TU TEMA/NICHO] en menos de 60 segundos. Estructura: gancho que promete el aprendizaje, los pasos o tips concretos (rápidos y claros), y un cierre que invite a seguirme por más. El contenido debe ser tan valioso que la gente quiera guardarlo y compartirlo. Conéctalo sutilmente con lo que vendo: [DESCRIBE].`
  },
  {
    cat: "viral",
    t: "Reto o dinámica viral para tu audiencia",
    desc: "Los retos generan participación masiva. Crea uno para tu marca.",
    p: `Actúa como experto en campañas participativas. Diseña un reto, dinámica o concurso para mis redes que genere mucha participación y comparta mi marca [DESCRIBE]. Dame: el concepto del reto, las reglas simples, el incentivo para participar, y cómo lo conecto con vender [TU PRODUCTO]. Que sea fácil de participar y motive a la gente a etiquetar a otros y compartir.`
  },
  {
    cat: "viral",
    t: "Adapta un formato viral a tu nicho",
    desc: "Los formatos que funcionan se repiten. Aprende a aplicarlos a tu negocio.",
    p: `Eres experto en formatos de contenido. Hay formatos virales que funcionan en todos los nichos (ej: "cosas que ojalá supiera antes", "expectativa vs realidad", "3 errores que cometes", "responde a un comentario"). Mi negocio es [DESCRIBE]. Toma 7 de estos formatos probados y adáptalos específicamente a mi nicho con ideas concretas de contenido para cada uno.`
  },
  {
    cat: "viral",
    t: "Texto en pantalla que retiene la atención",
    desc: "El texto sobre el video decide si lo ven completo. Optimízalo.",
    p: `Actúa como editor de videos virales. Para un video sobre [TU TEMA/PRODUCTO], dame el texto que debe aparecer en pantalla a lo largo del video para mantener la atención y que lo vean completo. Quiero el texto dividido por momentos del video (inicio, desarrollo, cierre), pensado para que cada frase genere ganas de seguir viendo. Tema del video: [DESCRIBE].`
  },
  {
    cat: "viral",
    t: "Idea de contenido detrás de cámaras",
    desc: "Mostrar el proceso humaniza tu marca y genera conexión. Aprende a hacerlo.",
    p: `Eres experto en contenido auténtico. Dame 10 ideas de contenido "detrás de cámaras" para mi negocio [DESCRIBE] que humanicen mi marca, generen confianza y conexión con mi audiencia, y al mismo tiempo muestren valor o el cuidado que pongo en lo que vendo. Que la gente sienta que me conoce y quiera comprarme por la cercanía. Para cada idea dime qué mostrar y el ángulo.`
  },
  {
    cat: "viral",
    t: "Contenido de comparación que genera interés",
    desc: "Las comparaciones captan atención. Úsalas para mostrar el valor de lo que vendes.",
    p: `Actúa como creador de contenido comparativo. Crea 5 ideas de contenido tipo comparación para mi nicho [DESCRIBE] que generen interés: "esto vs aquello", "lo barato vs lo que vale la pena", "antes vs ahora", "lo que crees vs la realidad". Cada idea debe captar atención y, sutilmente, posicionar mi producto [DESCRIBE] como la mejor opción.`
  },
  {
    cat: "viral",
    t: "Gancho que usa la curiosidad del cliente",
    desc: "La curiosidad es el motor de lo viral. Despiértala en tu audiencia.",
    p: `Eres experto en psicología del contenido. Dame 8 ganchos que exploten la curiosidad de mi cliente ideal [DESCRIBE] sobre temas de [TU NICHO]. Usa técnicas como: revelar un secreto, contradecir una creencia común, prometer una respuesta a algo que se preguntan, o anunciar algo que no sabían. El objetivo es que sea irresistible no seguir viendo o leyendo.`
  },
  {
    cat: "viral",
    t: "Plan de contenido viral para 1 semana",
    desc: "Una semana enfocada en crecer. Ideas diseñadas para maximizar alcance.",
    p: `Actúa como estratega de crecimiento viral. Diseña un plan de contenido de 7 días enfocado en maximizar el alcance y atraer nuevos seguidores a mi cuenta de [DESCRIBE TU NEGOCIO]. Cada día, dame una idea de contenido con potencial de alcance, alternando formatos (educativo, entretenido, polémico, tendencia, historia). El objetivo es crecer rápido en una semana para luego convertir esos nuevos seguidores en clientes.`
  },
  {
    cat: "viral",
    t: "Convierte preguntas frecuentes en contenido",
    desc: "Lo que más te preguntan, otros también se lo preguntan. Conviértelo en contenido viral.",
    p: `Eres creador de contenido basado en dudas reales. Estas son las preguntas que más me hacen mis clientes: "[LISTA TUS PREGUNTAS FRECUENTES]". Conviértelas en 10 ideas de contenido para redes (videos o posts), cada una respondiendo una duda de forma atractiva. Al responder lo que la gente ya se pregunta, el contenido conecta y se comparte. Conéctalo con lo que vendo: [DESCRIBE].`
  },

  // ========== BLOQUE 5: WHATSAPP Y EMAIL (73–86) ==========
  {
    cat: "mensajes",
    t: "Mensaje de bienvenida automático de WhatsApp",
    desc: "El primer mensaje cuando te escriben. Que venda mientras tú no estás.",
    p: `Actúa como experto en ventas por WhatsApp. Escribe el mensaje de bienvenida automático que recibirá quien me escriba por primera vez interesado en [TU PRODUCTO/SERVICIO]. Debe: saludar con calidez, confirmar que llegó al lugar correcto, generar confianza, y guiar el siguiente paso hacia la compra. Que no suene robótico. Mi producto es [DESCRIBE] y cuesta [PRECIO].`
  },
  {
    cat: "mensajes",
    t: "Guion de venta completo por WhatsApp",
    desc: "Desde el \"hola\" hasta el \"ya pagué\". El paso a paso para cerrar por chat.",
    p: `Eres cerrador de ventas por WhatsApp. Escribe un guion completo de conversación para vender [TU PRODUCTO] por chat, desde que el cliente escribe interesado hasta el cierre. Incluye: respuesta inicial, preguntas para entender su necesidad, presentación adaptada del producto, manejo de las objeciones "[LISTA TUS OBJECIONES]", presentación del precio y métodos de pago, y cierre. Que suene natural, humano y consultivo, no a vendedor insistente.`
  },
  {
    cat: "mensajes",
    t: "Respuesta a \"¿cuánto cuesta?\" que no espanta",
    desc: "El momento clave de la venta. Da el precio sin perder al cliente.",
    p: `Actúa como experto en comunicación de precios. Cuando un cliente me pregunta directamente "¿cuánto cuesta?" sobre [TU PRODUCTO de PRECIO], muchas veces dar el precio de una hace que se vayan. Dame 3 formas inteligentes de responder esa pregunta que: primero refuercen el valor, presenten el precio en contexto, y mantengan al cliente interesado en lugar de espantarlo. Que se sienta natural.`
  },
  {
    cat: "mensajes",
    t: "Mensaje para recuperar un cliente que no respondió",
    desc: "El cliente que mostró interés y desapareció. Reactívalo sin ser pesado.",
    p: `Eres experto en seguimiento de ventas. Un cliente me escribió interesado en [TU PRODUCTO], avanzamos en la conversación, pero dejó de responder. Escríbeme 3 mensajes diferentes de seguimiento para reactivarlo sin sonar desesperado ni presionar: uno amable, uno que aporte un valor o dato nuevo, y uno con un incentivo o urgencia suave. Que lo motiven a retomar y comprar.`
  },
  {
    cat: "mensajes",
    t: "Email de bienvenida que engancha",
    desc: "El primer correo marca la relación. Causa una gran primera impresión.",
    p: `Actúa como experto en email marketing. Escribe un email de bienvenida para nuevos suscriptores/clientes de mi negocio [DESCRIBE]. Debe: dar la bienvenida de forma cálida, dejar claro qué pueden esperar de mí, entregar un primer valor o beneficio, y empezar a construir la relación hacia futuras ventas. Tono [CERCANO/PROFESIONAL]. Incluye una línea de asunto con alta tasa de apertura.`
  },
  {
    cat: "mensajes",
    t: "Secuencia de 3 emails para vender",
    desc: "Una venta por correo necesita varios toques. Esta es la secuencia que convierte.",
    p: `Eres estratega de email marketing de ventas. Crea una secuencia de 3 emails para vender [TU PRODUCTO/SERVICIO] a mi lista. Email 1: aporta valor y presenta el problema. Email 2: muestra mi producto como solución con prueba o testimonio. Email 3: oferta con urgencia y cierre. Para cada email dame la línea de asunto y el cuerpo. Cliente ideal: [DESCRIBE]. Producto: [DESCRIBE]. Que generen ganas de abrir y comprar.`
  },
  {
    cat: "mensajes",
    t: "Mensaje de difusión (broadcast) que vende",
    desc: "Para enviar a tu lista de WhatsApp. Un mensaje masivo que sí genera ventas.",
    p: `Actúa como experto en marketing por WhatsApp. Escribe un mensaje de difusión para enviar a mi lista de contactos promocionando [TU PRODUCTO/SERVICIO]. Debe: captar atención desde la primera línea (porque compite con muchos chats), comunicar el beneficio o la oferta de forma clara y breve, y tener un llamado a la acción directo. Que no se sienta spam, sino un mensaje que aporta. Producto: [DESCRIBE]. Oferta: [DESCRIBE SI HAY].`
  },
  {
    cat: "mensajes",
    t: "Líneas de asunto que se abren",
    desc: "Si no abren el correo, no venden. Genera asuntos irresistibles.",
    p: `Eres experto en líneas de asunto de email. Dame 15 líneas de asunto irresistibles para un correo sobre [TU TEMA/PRODUCTO/OFERTA]. Usa diferentes técnicas: curiosidad, urgencia, beneficio directo, pregunta, número, y personalización. Mi público es [DESCRIBE]. El objetivo es maximizar la tasa de apertura. Después dime cuáles 3 recomiendas y por qué.`
  },
  {
    cat: "mensajes",
    t: "Mensaje post-venta que fideliza y revende",
    desc: "Vender una vez es bueno, que vuelvan es mejor. Cuida al cliente después de comprar.",
    p: `Actúa como experto en fidelización. Escribe el mensaje que enviaré a un cliente justo después de que compró [TU PRODUCTO]. Debe: agradecer la compra, confirmar que tomó una buena decisión (reducir el arrepentimiento), explicar el siguiente paso o cómo aprovechar lo que compró, y abrir la puerta a futuras compras o recomendaciones. Que se sienta atendido y feliz. Tono cálido y cercano.`
  },
  {
    cat: "mensajes",
    t: "Respuesta a \"lo voy a pensar\"",
    desc: "La objeción más común. Una respuesta que mantiene viva la venta.",
    p: `Eres cerrador de ventas experto. Cuando un cliente me dice "lo voy a pensar" sobre comprar [TU PRODUCTO], normalmente significa que tiene una duda no resuelta. Dame 3 formas de responder ese "lo voy a pensar" que: descubran la verdadera razón detrás, resuelvan la objeción real, y mantengan la venta viva sin presionar. Que sea empático y genuino, no manipulador.`
  },
  {
    cat: "mensajes",
    t: "Mensaje para pedir referidos a clientes felices",
    desc: "Tus clientes contentos son tu mejor publicidad. Aprende a pedir recomendaciones.",
    p: `Actúa como experto en marketing de referidos. Escribe el mensaje que enviaré a un cliente satisfecho de [TU PRODUCTO] para pedirle que me recomiende con otras personas. Debe: agradecer su confianza, pedir el referido de forma natural sin que se sienta incómodo, y opcionalmente ofrecer un incentivo. Que el cliente quiera recomendarme con gusto. Tono cercano y agradecido.`
  },
  {
    cat: "mensajes",
    t: "Mensaje para clientes antiguos (reactivación)",
    desc: "Vender a quien ya te compró es más fácil. Reactiva a tus clientes pasados.",
    p: `Eres experto en reactivación de clientes. Escribe un mensaje para enviar a clientes que me compraron antes pero hace tiempo no sé de ellos. Mi negocio es [DESCRIBE]. El mensaje debe: reconectar de forma cálida, recordarles el valor que les di, y presentar una razón para volver a comprar (novedad, oferta, mejora). Que se sientan recordados y especiales, no que les estoy vendiendo por vender.`
  },
  {
    cat: "mensajes",
    t: "Plantilla de respuestas rápidas de WhatsApp",
    desc: "Ahorra tiempo con respuestas listas para las preguntas de siempre.",
    p: `Actúa como experto en atención al cliente por WhatsApp. Crea un set de respuestas rápidas listas para las situaciones más comunes en mi negocio [DESCRIBE]: saludo inicial, precio del producto, métodos de pago, cómo funciona la entrega/acceso, garantía, y despedida. Que sean profesionales, cálidas y eficientes, para copiar y pegar. Producto: [DESCRIBE]. Métodos de pago: [DESCRIBE].`
  },
  {
    cat: "mensajes",
    t: "Mensaje de oferta de último día",
    desc: "El empujón final de una promoción. Crea urgencia honesta para cerrar ventas.",
    p: `Eres copywriter de campañas de urgencia. Escribe un mensaje para enviar el último día de una oferta de [TU PRODUCTO] con [DESCUENTO/BONO]. Debe: recordar que la oferta termina hoy, reforzar lo que se pierden si no aprovechan, y dar un llamado a la acción urgente pero honesto. Que genere ese empujón final para los indecisos. Producto: [DESCRIBE]. Oferta: [DESCRIBE].`
  },

  // ========== BLOQUE 6: ESTRATEGIA Y MARCA (87–100) ==========
  {
    cat: "estrategia",
    t: "Define tu cliente ideal en detalle",
    desc: "Si le vendes a todos, no le vendes a nadie. Define exactamente a quién apuntar.",
    p: `Actúa como estratega de marketing. Ayúdame a definir mi cliente ideal en detalle para vender mejor [TU PRODUCTO/SERVICIO]. Hazme las preguntas necesarias o, con lo que te doy ([DESCRIBE LO QUE SEPAS]), constrúyeme un perfil completo: quién es, qué edad, qué problemas y deseos tiene, qué lo frustra, dónde pasa su tiempo online, y qué lo haría comprarme. Con eso, dime cómo debería comunicarme con él.`
  },
  {
    cat: "estrategia",
    t: "Plan de marketing de 30 días",
    desc: "Deja de improvisar. Un plan claro de qué hacer cada semana para vender.",
    p: `Eres consultor de marketing digital. Crea un plan de marketing de 30 días para mi negocio [DESCRIBE], con el objetivo de [VENDER MÁS / CONSEGUIR CLIENTES / CRECER]. Organízalo por semanas, indicando: qué acciones tomar, qué contenido publicar, qué estrategia de captación usar, y qué medir. Tengo [RECURSOS: tiempo, presupuesto]. Que sea realista y accionable para alguien que trabaja solo.`
  },
  {
    cat: "estrategia",
    t: "Encuentra tu diferenciador frente a la competencia",
    desc: "Destacar es vender. Descubre qué te hace único en tu mercado.",
    p: `Actúa como estratega de posicionamiento. Mi negocio es [DESCRIBE] y mi competencia hace [DESCRIBE LO QUE HACEN]. Ayúdame a encontrar mi factor diferenciador: aquello que me hace único y por lo que la gente debería elegirme a mí. Hazme preguntas si es necesario y dame 3-5 ángulos de diferenciación posibles, con una recomendación de cuál explotar en mi marketing.`
  },
  {
    cat: "estrategia",
    t: "Estrategia de precios para vender más",
    desc: "El precio correcto vende más que el precio bajo. Define el tuyo con estrategia.",
    p: `Eres consultor de estrategia de precios. Mi producto/servicio es [DESCRIBE] y actualmente lo vendo (o pienso venderlo) a [PRECIO]. Ayúdame a definir una estrategia de precios inteligente: si el precio actual está bien, si puedo crear diferentes niveles o paquetes, cómo presentar el precio para que parezca una ganga, y técnicas para vender más sin necesariamente bajar el precio. Mi cliente ideal es [DESCRIBE].`
  },
  {
    cat: "estrategia",
    t: "Ideas para escalar un producto que ya vende",
    desc: "Si algo funciona, multiplícalo. Estrategias para vender más de lo que ya tienes.",
    p: `Actúa como consultor de crecimiento. Tengo un producto/servicio que ya vende: [DESCRIBE]. Quiero escalar las ventas. Dame ideas concretas para crecer: aumentar el valor del ticket (vender más caro o complementos), llegar a más clientes, crear ofertas de mayor valor, automatizar la venta, o abrir nuevos canales. Prioriza las ideas según el esfuerzo y el impacto.`
  },
  {
    cat: "estrategia",
    t: "Convierte seguidores en clientes",
    desc: "Tener seguidores no es vender. Aprende a transformar audiencia en compras.",
    p: `Eres estratega de conversión. Tengo seguidores en mis redes pero no se traducen en suficientes ventas de [TU PRODUCTO]. Ayúdame a crear una estrategia para convertir esos seguidores en clientes: cómo construir confianza, qué tipo de contenido los lleva a comprar, cómo y cuándo hacer ofertas, y cómo guiarlos del "me gusta" a la compra. Dame un plan claro de pasos.`
  },
  {
    cat: "estrategia",
    t: "Crea una oferta escalonada (paquetes)",
    desc: "Diferentes bolsillos, diferentes paquetes. Vende más con opciones inteligentes.",
    p: `Actúa como experto en diseño de ofertas. Mi producto/servicio principal es [DESCRIBE] a [PRECIO]. Ayúdame a crear una oferta escalonada con 3 paquetes (básico, intermedio, premium) para captar diferentes tipos de cliente y aumentar mis ingresos. Para cada paquete sugiéreme: qué incluir, a qué precio, y a qué tipo de cliente apunta. Usa la estrategia de hacer que el paquete del medio sea el más atractivo.`
  },
  {
    cat: "estrategia",
    t: "Plan para conseguir tus primeros 10 clientes",
    desc: "Empezar es lo más difícil. Una hoja de ruta para tus primeras ventas sin audiencia.",
    p: `Eres mentor de emprendedores. Estoy empezando con [TU PRODUCTO/SERVICIO] y necesito conseguir mis primeros 10 clientes sin tener audiencia ni presupuesto grande. Dame una estrategia paso a paso de prospección orgánica: dónde encontrar clientes potenciales, cómo contactarlos de forma natural, qué decirles, y cómo cerrar esas primeras ventas. Sé concreto y realista para alguien que empieza desde cero.`
  },
  {
    cat: "estrategia",
    t: "Analiza tu negocio y dime qué mejorar",
    desc: "A veces necesitas una mirada externa. Un diagnóstico de tu negocio.",
    p: `Actúa como consultor de negocios digitales. Analiza mi negocio y dime qué priorizar para vender más. Mi negocio: [DESCRIBE]. Lo que vendo: [DESCRIBE]. Mi situación actual: [DESCRIBE: ventas, clientes, canales que uso]. Mi mayor problema: [DESCRIBE]. Dame: 1) qué está funcionando, 2) qué está frenando mi crecimiento, 3) las 3 acciones más importantes que debo tomar en los próximos 30 días.`
  },
  {
    cat: "estrategia",
    t: "Crea un imán de clientes (lead magnet)",
    desc: "Atrae clientes regalando valor primero. Diseña un gancho gratuito que capta interesados.",
    p: `Eres experto en captación de clientes. Ayúdame a crear un "imán de clientes": algo de valor que pueda regalar para atraer interesados y luego venderles [TU PRODUCTO]. Mi nicho es [DESCRIBE]. Dame 5 ideas de imanes (guía, plantilla, checklist, mini curso, etc.) que sean fáciles de crear, irresistibles para mi cliente ideal, y que conecten naturalmente con lo que vendo. Recomiéndame el mejor.`
  },
  {
    cat: "estrategia",
    t: "Estrategia de contenido que vende sin ser pesado",
    desc: "Vender en cada post cansa. Aprende a vender aportando valor.",
    p: `Actúa como estratega de contenido de valor. Quiero vender [TU PRODUCTO] a través de mi contenido sin que mi audiencia sienta que solo le vendo. Dame una estrategia de contenido equilibrada: qué proporción de contenido educativo, de conexión y de venta usar, qué tipo de publicaciones venden sin parecer comerciales, y cómo hacer ofertas de forma natural. El objetivo es vender constantemente sin saturar ni espantar seguidores.`
  },
  {
    cat: "estrategia",
    t: "Nombre y eslogan para tu producto o marca",
    desc: "Un buen nombre se recuerda y se vende. Genera opciones con personalidad.",
    p: `Eres experto en branding. Ayúdame a crear nombres y eslóganes para [MI MARCA/PRODUCTO que trata de: DESCRIBE]. Dame 10 opciones de nombre que sean: memorables, fáciles de pronunciar, relacionados con el beneficio, y disponibles como idea (luego verifico). Para los 3 mejores, agrégale un eslogan corto y potente. Mi cliente ideal es [DESCRIBE] y el tono de mi marca es [DESCRIBE: serio, divertido, premium, cercano].`
  },
  {
    cat: "estrategia",
    t: "Calendario de fechas comerciales para vender",
    desc: "Aprovecha cada fecha del año para hacer ofertas y campañas.",
    p: `Actúa como planificador de campañas comerciales. Mi negocio es [DESCRIBE]. Dame un calendario de las principales fechas y temporadas comerciales del año que puedo aprovechar para hacer promociones y vender más (fechas conocidas y también ideas creativas de "días" inventados para mi nicho). Para cada fecha relevante, dame una idea de campaña u oferta que pueda lanzar. Enfócate en oportunidades reales para mi tipo de producto.`
  },
  {
    cat: "estrategia",
    t: "Auditoría de tu perfil de redes para vender más",
    desc: "Tu perfil es tu tienda. Revisa que esté optimizado para convertir visitantes en clientes.",
    p: `Eres auditor de perfiles de redes sociales orientados a ventas. Ayúdame a revisar y optimizar mi perfil de [INSTAGRAM/FACEBOOK/TIKTOK] para que convierta más visitantes en clientes. Mi negocio es [DESCRIBE]. Dame una lista de verificación de todo lo que debe estar optimizado (foto, bio, enlace, destacados, contenido fijado, etc.) y cómo debería estar cada elemento para maximizar conversiones. Si quieres, te describo mi perfil actual para que me des feedback específico.`
  }

];

// Total: 100 prompts
