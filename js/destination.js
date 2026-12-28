const destinationCopy = {
  es: {
    back: "Volver a destinos",
    heroCta: "Explora los itinerarios",
    heroCaption: "GUÍA DE VIAJE",
    introEyebrow: "Una ciudad para vivirla sin prisa",
    itineraryEyebrow: "Elige tu ritmo",
    itineraryTitle: "Itinerarios para<br /><em>cada viaje.</em>",
    itineraryIntro: "Ideas flexibles para aprovechar el tiempo y descubrir la ciudad a tu manera.",
    experienceEyebrow: "Más que una visita",
    experienceTitle: "Experiencias para<br /><em>recordar.</em>",
    experienceIntro: "Planes locales para conocer la esencia de la ciudad.",
    tipsEyebrow: "Consejos de viaje",
    tipsTitle: "Unos detalles<br /><em>que marcan la diferencia.</em>",
    nextEyebrow: "Sigue explorando",
    nextTitle: "Andalucía tiene<br /><em>mucho más que contar.</em>",
    tagline: "Descubre más.<br />Vive cada momento.",
    footerRoutes: "Itinerarios",
    footerMadeFor: 'Hecho con amor por Andalucía <span aria-hidden="true">♥</span>',
    backTop: "Volver arriba",
    route: "Ruta",
    experience: "Experiencia",
  },
  en: {
    back: "Back to destinations",
    heroCta: "Explore itineraries",
    heroCaption: "TRAVEL GUIDE",
    introEyebrow: "A city to enjoy at your own pace",
    itineraryEyebrow: "Choose your pace",
    itineraryTitle: "Itineraries for<br /><em>every trip.</em>",
    itineraryIntro: "Flexible ideas to make the most of your time and discover the city your way.",
    experienceEyebrow: "More than a visit",
    experienceTitle: "Experiences to<br /><em>remember.</em>",
    experienceIntro: "Local plans to get to know the character of each place.",
    tipsEyebrow: "Travel tips",
    tipsTitle: "A few details<br /><em>make all the difference.</em>",
    nextEyebrow: "Keep exploring",
    nextTitle: "Andalucía has<br /><em>so much more to tell.</em>",
    tagline: "Discover more.<br />Experience everything.",
    footerRoutes: "Itineraries",
    footerMadeFor: 'Made for the love of Andalucía <span aria-hidden="true">♥</span>',
    backTop: "Back to top",
    route: "Route",
    experience: "Experience",
  },
};

const experiencePhotos = {
  sevilla: [
    "photo-1509840841025-9088ba78a826",
    "photo-1504609813442-a8924e83f76e",
    "photo-1510812431401-41d2bd2722f3",
    "photo-1539037116277-4db20889f2d4",
  ],
  cadiz: [
    "photo-1539037116277-4db20889f2d4",
    "photo-1500375592092-40eb2168fd21",
    "photo-1470770841072-f978cf4d019e",
    "photo-1509840841025-9088ba78a826",
  ],
  malaga: [
    "photo-1509840841025-9088ba78a826",
    "photo-1559386484-97dfc0e15539",
    "photo-1470770841072-f978cf4d019e",
    "photo-1500375592092-40eb2168fd21",
  ],
  granada: [
    "photo-1509840841025-9088ba78a826",
    "photo-1539037116277-4db20889f2d4",
    "photo-1504609813442-a8924e83f76e",
    "photo-1510812431401-41d2bd2722f3",
  ],
  jerez: [
    "photo-1510812431401-41d2bd2722f3",
    "photo-1553284965-83fd3e82fa5a",
    "photo-1504609813442-a8924e83f76e",
    "photo-1509840841025-9088ba78a826",
  ],
};

const destinations = {
  sevilla: {
    es: {
      name: "Sevilla",
      eyebrow: "La capital con duende",
      tagline: "Patios escondidos, plazas llenas de vida y noches que piden una guitarra.",
      caption: "Sevilla, Andalucía",
      introTitle: ["Sevilla,", "a tu manera."],
      introCopy: "Descubre la ciudad por barrios: empieza entre los monumentos del centro, cruza el río hasta Triana y guarda tiempo para sentarte a tapear. Estos recorridos son propuestas flexibles; comprueba horarios y entradas antes de salir.",
      facts: [
        ["El centro, a pie", "Catedral, Alcázar y Santa Cruz quedan cerca; reserva entradas con antelación."],
        ["Cruza a Triana", "Dedica tiempo al mercado, sus calles y el paseo junto al Guadalquivir."],
        ["Deja espacio para la noche", "Flamenco y tapas se disfrutan mejor sin apretar demasiado el horario."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Sevilla imprescindible", summary: "Un primer paseo por el corazón histórico, con una pausa larga para comer y una vuelta al atardecer.", route: "Catedral y Giralda → Real Alcázar → Santa Cruz → Plaza de España" },
        { duration: "2 DÍAS", title: "Dos orillas, dos ritmos", summary: "Combina los grandes monumentos con el ambiente de Triana y una noche de flamenco.", route: "Día 1: Catedral, Alcázar y Santa Cruz · Día 2: Triana, río y flamenco" },
        { duration: "3 DÍAS", title: "Sevilla sin prisas", summary: "Añade parques, barrios y tiempo para explorar patios, mercados y rincones a tu aire.", route: "Centro histórico → Plaza de España y María Luisa → Triana y paseo del río" },
      ],
      experiences: [
        ["Cultura", "Visita guiada al Real Alcázar", "Recorre sus patios y jardines; consulta disponibilidad y reserva oficial."],
        ["Flamenco", "Noche de flamenco en Triana", "Una velada íntima de cante, baile y guitarra en uno de los barrios emblemáticos."],
        ["Gastronomía", "Ruta de tapas por el centro", "Prueba varias tapas en bares locales y deja que el paseo marque el orden."],
        ["A pie", "Paseo por Santa Cruz", "Callejuelas, plazas y patios en una ruta tranquila por el antiguo barrio."],
      ],
      tips: [
        ["Entradas", "La Catedral y el Alcázar pueden tener aforo y horarios limitados: revisa sus webs oficiales y reserva."],
        ["Calor", "En verano, organiza las visitas al aire libre temprano o al final de la tarde y lleva agua."],
        ["Cómo moverse", "El centro histórico se recorre bien a pie; tranvía, autobús y bicicleta ayudan en trayectos más largos."],
        ["Flamenco", "Consulta duración, ubicación y condiciones del espectáculo antes de reservar."],
      ],
    },
    en: {
      name: "Seville",
      eyebrow: "The soulful capital",
      tagline: "Hidden courtyards, lively plazas and evenings that call for a guitar.",
      caption: "Seville, Andalucía",
      introTitle: ["Seville,", "your way."],
      introCopy: "Explore the city by neighbourhood: start among the central landmarks, cross the river to Triana and leave time to linger over tapas. These routes are flexible suggestions; check opening times and tickets before setting out.",
      facts: [
        ["Walk the centre", "The Cathedral, Alcázar and Santa Cruz are close together; book tickets ahead."],
        ["Cross to Triana", "Make time for the market, its streets and the riverside walk along the Guadalquivir."],
        ["Save room for the evening", "Flamenco and tapas are best enjoyed without an overpacked schedule."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Seville essentials", summary: "A first walk through the historic heart, with a proper lunch break and an evening stroll.", route: "Cathedral & Giralda → Real Alcázar → Santa Cruz → Plaza de España" },
        { duration: "2 DAYS", title: "Two banks, two moods", summary: "Pair the major landmarks with Triana's atmosphere and an evening of flamenco.", route: "Day 1: Cathedral, Alcázar & Santa Cruz · Day 2: Triana, river & flamenco" },
        { duration: "3 DAYS", title: "Seville at a slower pace", summary: "Add parks, neighbourhoods and time to explore courtyards, markets and side streets.", route: "Historic centre → Plaza de España & María Luisa → Triana & riverside" },
      ],
      experiences: [
        ["Culture", "Real Alcázar guided visit", "Explore its courtyards and gardens; check availability and book through official channels."],
        ["Flamenco", "Flamenco night in Triana", "An intimate evening of song, dance and guitar in one of the city's emblematic districts."],
        ["Food", "Tapas walk in the centre", "Try a few local tapas bars and let the walk decide the order."],
        ["On foot", "Stroll through Santa Cruz", "A relaxed route through lanes, squares and courtyards in the old quarter."],
      ],
      tips: [
        ["Tickets", "The Cathedral and Alcázar can have limited capacity and timeslots: check official sites and book ahead."],
        ["Heat", "In summer, plan outdoor visits early or late in the day and carry water."],
        ["Getting around", "The historic centre is easy on foot; tram, bus and bicycle help with longer trips."],
        ["Flamenco", "Check show duration, location and booking conditions before you reserve."],
      ],
    },
  },
  cadiz: {
    es: {
      name: "Cádiz",
      eyebrow: "Brisa atlántica y pueblos blancos",
      tagline: "Una costa luminosa, una ciudad milenaria y caminos que enlazan pueblos blancos entre montañas.",
      caption: "Cádiz y su provincia, Andalucía",
      introTitle: ["Cádiz,", "entre mar y sierra."],
      introCopy: "Combina el casco antiguo y las playas de Cádiz con una escapada por la Sierra de Grazalema. Los Pueblos Blancos están repartidos por una zona amplia: el coche facilita las conexiones y conviene revisar carreteras, tiempos y aparcamiento antes de cada etapa.",
      facts: [
        ["Cádiz capital", "El Pópulo, la catedral, el mercado y La Caleta forman un paseo perfecto a pie."],
        ["Pueblos Blancos", "Arcos, Grazalema, Zahara, Olvera, Setenil y otros pueblos permiten crear rutas distintas."],
        ["Mejor con tiempo", "Las carreteras serranas son sinuosas: reduce el número de paradas para disfrutar cada pueblo."],
      ],
      itineraries: [
        { duration: "1 DÍA · CÁDIZ", title: "Casco antiguo y mar", summary: "Un día urbano para recorrer plazas, mercado y el paseo marítimo sin salir de la ciudad.", route: "El Pópulo → Mercado Central → Catedral → La Caleta al atardecer" },
        { duration: "2 DÍAS · SIERRA", title: "Arcos y Grazalema", summary: "Una primera ruta serrana con paradas en pueblos blancos; duerme en la zona para evitar prisas.", route: "Día 1: Arcos de la Frontera y El Bosque · Día 2: Grazalema y Zahara de la Sierra" },
        { duration: "3 DÍAS · PUEBLOS BLANCOS", title: "Un circuito por la sierra", summary: "Amplía la ruta clásica con pueblos de la sierra. Comprueba los tiempos reales y el estado de las carreteras.", route: "Arcos → Grazalema → Zahara de la Sierra → Olvera → Setenil de las Bodegas" },
        { duration: "4 DÍAS · COSTA Y SIERRA", title: "Del Atlántico a los pueblos", summary: "Combina costa y montaña, con una noche en Cádiz y dos en la sierra para viajar con calma.", route: "Cádiz → Vejer de la Frontera → Arcos → Grazalema → Zahara / Setenil" },
        { duration: "5 DÍAS · RUTA AMPLIA", title: "Pueblos Blancos con tiempo", summary: "Un recorrido más largo para sumar pueblos y hacer paradas; adapta las noches y el orden a tu punto de salida.", route: "Día 1: Arcos y Bornos · Día 2: El Bosque y Grazalema · Día 3: Zahara y Algodonales · Día 4: Olvera y Setenil · Día 5: Benaocaz, Villaluenga y Ubrique" },
      ],
      experiences: [
        ["Historia", "Paseo por El Pópulo", "Descubre calles históricas, plazas y rincones del casco antiguo."],
        ["Mar", "Atardecer en La Caleta", "Camina por la playa y el paseo; consulta las condiciones del mar si planeas bañarte."],
        ["Naturaleza", "Miradores de Grazalema", "Explora senderos señalizados y miradores respetando las normas del parque natural."],
        ["Pueblos", "Ruta de los Pueblos Blancos", "Elige unas pocas paradas entre Arcos, Grazalema, Zahara, Olvera y Setenil."],
      ],
      tips: [
        ["En la sierra", "Un coche ayuda a enlazar pueblos; comprueba cierres, aparcamiento y tiempos de conducción en mapas actualizados."],
        ["Rutas de senderismo", "Consulta alertas, permisos y condiciones del Parque Natural Sierra de Grazalema antes de salir."],
        ["Planifica menos", "No intentes ver todos los pueblos en un día: las carreteras de montaña requieren tiempo."],
        ["Verano", "Reserva alojamiento con antelación y lleva agua, protección solar y calzado cómodo."],
        ["Añade paradas", "Bornos, Espera, Villamartín, El Gastor, Torre Alháquime, Alcalá del Valle y Prado del Rey permiten diseñar variantes."],
      ],
    },
    en: {
      name: "Cádiz",
      eyebrow: "Atlantic breeze & white villages",
      tagline: "A sunlit coast, an ancient city and roads linking white villages among the mountains.",
      caption: "Cádiz and its province, Andalucía",
      introTitle: ["Cádiz,", "between sea and hills."],
      introCopy: "Pair Cádiz's old town and beaches with a trip into the Sierra de Grazalema. The White Villages are spread across a wide area: a car makes connections easier, and it's worth checking roads, timings and parking before each leg.",
      facts: [
        ["Cádiz city", "El Pópulo, the cathedral, the market and La Caleta make a lovely walking day."],
        ["White Villages", "Arcos, Grazalema, Zahara, Olvera, Setenil and others offer different route combinations."],
        ["Allow time", "Mountain roads are winding: choose fewer stops so you can enjoy each village."],
      ],
      itineraries: [
        { duration: "1 DAY · CÁDIZ", title: "Old town & sea", summary: "A city day among squares, the market and the waterfront, without leaving town.", route: "El Pópulo → Central Market → Cathedral → La Caleta at sunset" },
        { duration: "2 DAYS · SIERRA", title: "Arcos & Grazalema", summary: "A first mountain route with white-village stops; stay nearby to avoid rushing.", route: "Day 1: Arcos de la Frontera & El Bosque · Day 2: Grazalema & Zahara de la Sierra" },
        { duration: "3 DAYS · WHITE VILLAGES", title: "A Sierra circuit", summary: "Extend the classic route with more mountain villages. Check actual journey times and road conditions.", route: "Arcos → Grazalema → Zahara de la Sierra → Olvera → Setenil de las Bodegas" },
        { duration: "4 DAYS · COAST & HILLS", title: "From Atlantic to villages", summary: "Combine coast and mountains, with one night in Cádiz and two in the Sierra for an easier pace.", route: "Cádiz → Vejer de la Frontera → Arcos → Grazalema → Zahara / Setenil" },
        { duration: "5 DAYS · EXTENDED ROUTE", title: "White Villages at an easy pace", summary: "A longer trip to add villages and breaks; adapt overnight stops and the order to your starting point.", route: "Day 1: Arcos & Bornos · Day 2: El Bosque & Grazalema · Day 3: Zahara & Algodonales · Day 4: Olvera & Setenil · Day 5: Benaocaz, Villaluenga & Ubrique" },
      ],
      experiences: [
        ["History", "Walk through El Pópulo", "Explore historic streets, squares and corners of the old town."],
        ["Sea", "Sunset at La Caleta", "Walk along the beach and waterfront; check sea conditions if you plan to swim."],
        ["Nature", "Grazalema viewpoints", "Explore marked trails and viewpoints while following the natural park's rules."],
        ["Villages", "White Villages route", "Choose a few stops among Arcos, Grazalema, Zahara, Olvera and Setenil."],
      ],
      tips: [
        ["In the Sierra", "A car helps connect villages; check closures, parking and driving times on current maps."],
        ["Hiking routes", "Check alerts, permits and conditions in Sierra de Grazalema Natural Park before setting out."],
        ["Plan fewer stops", "Don't try to see every village in one day: mountain roads take time."],
        ["Summer", "Book accommodation ahead and bring water, sun protection and comfortable shoes."],
        ["Add a detour", "Bornos, Espera, Villamartín, El Gastor, Torre Alháquime, Alcalá del Valle and Prado del Rey make possible route variations."],
      ],
    },
  },
  malaga: {
    es: {
      name: "Málaga",
      eyebrow: "Arte, mar y naturaleza",
      tagline: "Una ciudad mediterránea que combina museos, barrios históricos y escapadas al aire libre.",
      caption: "Málaga, Andalucía",
      introTitle: ["Málaga,", "entre arte y mar."],
      introCopy: "Málaga funciona como base para combinar un paseo urbano, un día de costa y una excursión al interior. Para Caminito del Rey revisa disponibilidad, accesos y transporte oficial antes de organizar la jornada.",
      facts: [
        ["Centro histórico", "Alcazaba, Teatro Romano y calles peatonales se enlazan cómodamente a pie."],
        ["Costa del Sol", "El paseo marítimo y los barrios de playa ofrecen una pausa junto al Mediterráneo."],
        ["Escapada activa", "Caminito del Rey requiere planificación y entradas reservadas con antelación."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Málaga entre historia y arte", summary: "Un recorrido por el centro, con una parada cultural y tiempo para probar la cocina local.", route: "Alcazaba → Teatro Romano → Museo Picasso → mercado / centro histórico" },
        { duration: "2 DÍAS", title: "Ciudad y Mediterráneo", summary: "Reparte las visitas urbanas y reserva medio día para el paseo marítimo y la playa.", route: "Día 1: centro histórico y museos · Día 2: puerto, Muelle Uno y Pedregalejo" },
        { duration: "3 DÍAS", title: "Málaga y una excursión", summary: "Añade una jornada en Caminito del Rey o una escapada a un pueblo cercano, según disponibilidad.", route: "Málaga ciudad → Caminito del Rey (día completo) → costa y barrios" },
      ],
      experiences: [
        ["Historia", "Alcazaba y Teatro Romano", "Visita el conjunto monumental y consulta entradas, horarios y accesos."],
        ["Arte", "Museo Picasso Málaga", "Reserva tiempo para las colecciones y revisa las exposiciones temporales."],
        ["Aventura", "Caminito del Rey", "Una ruta espectacular con acceso regulado: compra entradas oficiales y organiza el transporte."],
        ["Gastronomía", "Paseo y pescaíto en Pedregalejo", "Acércate al paseo marítimo y disfruta de una comida frente al mar."],
      ],
      tips: [
        ["Caminito del Rey", "Las entradas se agotan: consulta el canal oficial y las normas de acceso antes de viajar."],
        ["Desplazamientos", "Comprueba cómo llegar y volver de los senderos; no des por hecho que el transporte es circular."],
        ["Museos", "Revisa días de cierre, horarios y posibles entradas con franja horaria."],
        ["Playa", "Consulta el estado del mar y las banderas; sigue siempre las indicaciones locales."],
      ],
    },
    en: {
      name: "Málaga",
      eyebrow: "Art, sea & nature",
      tagline: "A Mediterranean city pairing museums, historic streets and escapes into the outdoors.",
      caption: "Málaga, Andalucía",
      introTitle: ["Málaga,", "between art and sea."],
      introCopy: "Málaga makes a good base for combining a city walk, a coastal day and an inland excursion. For Caminito del Rey, check availability, access and official transport before planning your day.",
      facts: [
        ["Historic centre", "The Alcazaba, Roman Theatre and pedestrian streets are easy to link on foot."],
        ["Costa del Sol", "The seafront and beach neighbourhoods make an easy Mediterranean break."],
        ["An active escape", "Caminito del Rey requires planning and advance ticket reservations."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Málaga: history & art", summary: "A route through the centre, with a cultural stop and time to try local food.", route: "Alcazaba → Roman Theatre → Picasso Museum → market / historic centre" },
        { duration: "2 DAYS", title: "City & Mediterranean", summary: "Spread out the city sights and save half a day for the waterfront and beach.", route: "Day 1: historic centre & museums · Day 2: port, Muelle Uno & Pedregalejo" },
        { duration: "3 DAYS", title: "Málaga with an excursion", summary: "Add a day at Caminito del Rey or a nearby village, depending on availability.", route: "Málaga city → Caminito del Rey (full day) → coast and neighbourhoods" },
      ],
      experiences: [
        ["History", "Alcazaba & Roman Theatre", "Visit the historic complex and check tickets, opening times and access."],
        ["Art", "Picasso Museum Málaga", "Set aside time for the collections and check temporary exhibitions."],
        ["Adventure", "Caminito del Rey", "A spectacular route with regulated access: buy official tickets and plan transport."],
        ["Food", "Seafront & pescaíto in Pedregalejo", "Head to the waterfront for a meal by the sea."],
      ],
      tips: [
        ["Caminito del Rey", "Tickets can sell out: check the official channel and entry rules before travelling."],
        ["Getting there", "Check how to reach and leave the trails; don't assume transport runs as a loop."],
        ["Museums", "Check closing days, opening times and timed-entry requirements."],
        ["Beach", "Check sea conditions and flags; always follow local guidance."],
      ],
    },
  },
  granada: {
    es: {
      name: "Granada",
      eyebrow: "Historia entre la Alhambra y Sierra Nevada",
      tagline: "Miradores, callejuelas y sabores para descubrir con calma, con la Alhambra como telón de fondo.",
      caption: "Granada, Andalucía",
      introTitle: ["Granada,", "historia a cada paso."],
      introCopy: "Reserva la Alhambra con antelación y organiza el resto por zonas: el centro, el Albaicín y las vistas desde sus miradores. Las cuestas y los adoquines hacen que un plan con pausas sea mucho más agradable.",
      facts: [
        ["Alhambra", "Compra entradas en el canal oficial y revisa la hora asignada a los Palacios Nazaríes."],
        ["Albaicín", "Recorre sus calles con calzado cómodo y contempla la Alhambra desde miradores públicos."],
        ["Más allá del centro", "Sierra Nevada y Sacromonte pueden completar la visita según temporada e intereses."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Granada esencial", summary: "Un día concentrado en el centro y el Albaicín; visita la Alhambra solo con entrada confirmada.", route: "Centro histórico → Catedral y Capilla Real → Albaicín → mirador al atardecer" },
        { duration: "2 DÍAS", title: "Alhambra y Albaicín", summary: "Dedica una jornada al conjunto monumental y otra a los barrios históricos y sus miradores.", route: "Día 1: Alhambra y Generalife · Día 2: centro, Albaicín y Sacromonte" },
        { duration: "3 DÍAS", title: "Ciudad y montaña", summary: "Explora Granada a otro ritmo y añade una excursión a Sierra Nevada si las condiciones lo permiten.", route: "Alhambra → Albaicín y Sacromonte → excursión según temporada" },
      ],
      experiences: [
        ["Patrimonio", "Alhambra y Generalife", "Planifica la visita completa y respeta los horarios asignados a cada espacio."],
        ["A pie", "Paseo por el Albaicín", "Descubre el barrio histórico y sus miradores en una ruta con tiempo para las cuestas."],
        ["Cultura", "Cuevas y flamenco en Sacromonte", "Consulta el programa y las condiciones de cada espectáculo."],
        ["Gastronomía", "Sabores del centro", "Explora bares y plazas; las costumbres y ofertas varían de un local a otro."],
      ],
      tips: [
        ["Entradas Alhambra", "Compra con antelación en la web oficial; lleva identificación y llega a la hora indicada."],
        ["Cuestas", "El Albaicín y Sacromonte tienen pendientes y pavimento irregular: usa calzado cómodo."],
        ["Transporte", "Comprueba las líneas de microbús y sus recorridos actualizados para subir a los barrios altos."],
        ["Sierra Nevada", "El tiempo y la temporada condicionan las excursiones; revisa avisos y accesos el mismo día."],
      ],
    },
    en: {
      name: "Granada",
      eyebrow: "History between the Alhambra & Sierra Nevada",
      tagline: "Viewpoints, winding lanes and local flavours to discover slowly, with the Alhambra as a backdrop.",
      caption: "Granada, Andalucía",
      introTitle: ["Granada,", "history at every turn."],
      introCopy: "Book the Alhambra ahead and organise the rest by area: the centre, Albaicín and its viewpoints. Hills and cobbled lanes make a plan with breaks much more enjoyable.",
      facts: [
        ["Alhambra", "Buy through the official channel and check your assigned Nasrid Palaces entry time."],
        ["Albaicín", "Explore its streets in comfortable shoes and enjoy Alhambra views from public viewpoints."],
        ["Beyond the centre", "Sierra Nevada and Sacromonte can round out your visit, depending on season and interests."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Granada essentials", summary: "A focused day in the centre and Albaicín; visit the Alhambra only with a confirmed ticket.", route: "Historic centre → Cathedral & Royal Chapel → Albaicín → viewpoint at sunset" },
        { duration: "2 DAYS", title: "Alhambra & Albaicín", summary: "Give one day to the monumental complex and another to historic districts and viewpoints.", route: "Day 1: Alhambra & Generalife · Day 2: centre, Albaicín & Sacromonte" },
        { duration: "3 DAYS", title: "City & mountains", summary: "Explore Granada at a slower pace and add a Sierra Nevada trip if conditions allow.", route: "Alhambra → Albaicín & Sacromonte → seasonal excursion" },
      ],
      experiences: [
        ["Heritage", "Alhambra & Generalife", "Plan a full visit and follow the timed entry for each area."],
        ["On foot", "Walk through Albaicín", "Explore the historic neighbourhood and viewpoints, allowing time for the hills."],
        ["Culture", "Caves & flamenco in Sacromonte", "Check the programme and booking conditions for each show."],
        ["Food", "Flavours of the centre", "Explore local bars and squares; customs and offers vary by venue."],
      ],
      tips: [
        ["Alhambra tickets", "Book ahead through the official website; bring ID and arrive at your timed entry."],
        ["Steep streets", "Albaicín and Sacromonte have slopes and uneven paving: wear comfortable shoes."],
        ["Transport", "Check current minibus routes and stops for reaching the upper neighbourhoods."],
        ["Sierra Nevada", "Weather and season affect excursions; check alerts and access on the day."],
      ],
    },
  },
  jerez: {
    es: {
      name: "Jerez de la Frontera",
      eyebrow: "Vino de Jerez, caballos y compás",
      tagline: "Bodegas históricas, tradición ecuestre y una cultura flamenca que se siente en cada barrio.",
      caption: "Jerez, Andalucía",
      introTitle: ["Jerez,", "tradición con carácter."],
      introCopy: "Jerez se disfruta combinando una visita a una bodega, un paseo por el centro y una experiencia cultural. Completa la escapada con Cádiz o El Puerto de Santa María si tienes más días y revisa horarios de tren y visitas.",
      facts: [
        ["Reserva la bodega", "Las visitas y catas suelen tener horarios concretos y requieren confirmar disponibilidad."],
        ["Centro histórico", "Alcázar, plazas y tabancos se pueden enlazar en un paseo por el casco antiguo."],
        ["Triángulo del Jerez", "Jerez, El Puerto de Santa María y Sanlúcar ofrecen una ruta regional para varios días."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Jerez en una jornada", summary: "Combina patrimonio, una visita reservada a una bodega y una cena tranquila en el centro.", route: "Alcázar → centro histórico → visita a bodega → tabanco" },
        { duration: "2 DÍAS", title: "Vino, caballos y flamenco", summary: "Deja una jornada para Jerez y otra para una experiencia ecuestre o cultural, según horarios.", route: "Día 1: centro y bodega · Día 2: espectáculo / experiencia ecuestre y barrios" },
        { duration: "3 DÍAS", title: "Ruta del Marco de Jerez", summary: "Usa Jerez como base para explorar localidades del Marco de Jerez; verifica conexiones y visitas.", route: "Jerez → El Puerto de Santa María → Sanlúcar de Barrameda → regreso" },
      ],
      experiences: [
        ["Vino", "Visita a una bodega de Jerez", "Conoce el proceso de crianza y reserva la cata directamente con la bodega."],
        ["Caballos", "Tradición ecuestre", "Consulta el calendario de exhibiciones y las condiciones de acceso."],
        ["Flamenco", "Flamenco en un tabanco", "Busca actuaciones anunciadas y confirma horarios antes de ir."],
        ["Historia", "Alcázar y casco antiguo", "Recorre el conjunto histórico y sus plazas a un ritmo tranquilo."],
      ],
      tips: [
        ["Catas", "Comprueba duración, idioma y si la visita incluye degustación antes de reservar."],
        ["Conducción", "Si participas en una cata, organiza un transporte alternativo y no conduzcas."],
        ["Horarios", "Las visitas a bodegas y espectáculos tienen programación propia; confirma el mismo día."],
        ["Escapada regional", "Para enlazar Jerez, El Puerto y Sanlúcar, revisa trenes, autobuses y horarios de vuelta."],
      ],
    },
    en: {
      name: "Jerez de la Frontera",
      eyebrow: "Sherry, horses & flamenco rhythm",
      tagline: "Historic bodegas, equestrian tradition and flamenco culture felt in every neighbourhood.",
      caption: "Jerez, Andalucía",
      introTitle: ["Jerez,", "tradition with character."],
      introCopy: "Enjoy Jerez by pairing a bodega visit with a walk through the centre and a cultural experience. Add Cádiz or El Puerto de Santa María if you have more days, and check train and tour times.",
      facts: [
        ["Book a bodega", "Tours and tastings usually have set times; confirm availability in advance."],
        ["Historic centre", "The Alcázar, squares and tabancos link up easily on a walk through the old town."],
        ["Sherry triangle", "Jerez, El Puerto de Santa María and Sanlúcar make a regional route for several days."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Jerez in a day", summary: "Pair heritage with a booked bodega visit and an unhurried dinner in the centre.", route: "Alcázar → historic centre → bodega visit → tabanco" },
        { duration: "2 DAYS", title: "Sherry, horses & flamenco", summary: "Set aside a day for Jerez and another for an equestrian or cultural experience, subject to schedules.", route: "Day 1: centre & bodega · Day 2: show / equestrian experience & neighbourhoods" },
        { duration: "3 DAYS", title: "Marco de Jerez route", summary: "Use Jerez as a base for nearby towns in the Sherry region; check connections and tour times.", route: "Jerez → El Puerto de Santa María → Sanlúcar de Barrameda → return" },
      ],
      experiences: [
        ["Sherry", "Visit a Jerez bodega", "Learn about the ageing process and book a tasting directly with the bodega."],
        ["Horses", "Equestrian tradition", "Check the performance calendar and entry conditions."],
        ["Flamenco", "Flamenco in a tabanco", "Look for announced performances and confirm times before you go."],
        ["History", "Alcázar & old town", "Explore the historic complex and its squares at an easy pace."],
      ],
      tips: [
        ["Tastings", "Check duration, language and whether a tasting is included before booking."],
        ["Driving", "If you take part in a tasting, arrange other transport and don't drive."],
        ["Schedules", "Bodega visits and performances follow their own calendars; confirm on the day."],
        ["Regional trip", "For Jerez, El Puerto and Sanlúcar, check trains, buses and return times."],
      ],
    },
  },
};

function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function renderHeading(element, parts) {
  element.replaceChildren(document.createTextNode(`${parts[0]} `));
  const emphasis = document.createElement("em");
  emphasis.textContent = parts[1];
  element.append(emphasis);
}

function renderCards(container, items, className, language) {
  container.replaceChildren();
  items.forEach((item, index) => {
    const card = createTextElement("article", className);
    if (className === "fact-card") {
      card.append(createTextElement("strong", "", item[0]), createTextElement("span", "", item[1]));
    } else if (className === "itinerary-card") {
      const topline = document.createElement("div");
      topline.className = "itinerary-topline";
      topline.append(
        createTextElement("span", "", `${destinationCopy[language].route} 0${index + 1}`),
        createTextElement("span", "", item.duration),
      );
      card.append(topline, createTextElement("h3", "", item.title), createTextElement("p", "", item.summary));
      card.append(createTextElement("div", "itinerary-route", item.route));
    } else if (className === "city-experience-card") {
      const photoId = experiencePhotos[document.body.dataset.destination][index];
      const image = document.createElement("img");
      image.className = "city-experience-photo";
      image.src = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
      image.alt = item[1];
      image.loading = "lazy";
      image.decoding = "async";

      const content = document.createElement("div");
      content.className = "city-experience-content";
      content.append(
        createTextElement("span", "experience-type", item[0]),
        createTextElement("h3", "", item[1]),
        createTextElement("p", "", item[2]),
      );
      card.append(image, content);
    } else {
      card.append(createTextElement("strong", "", item[0]), createTextElement("p", "", item[1]));
    }
    container.append(card);
  });
}

function renderDestination(language) {
  const slug = document.body.dataset.destination;
  const destination = destinations[slug];
  const content = destination && destination[language];
  if (!content) {
    console.error(`Missing destination content for "${slug}" in "${language}".`);
    return;
  }

  const common = destinationCopy[language];
  document.title = `${content.name} — Andalucía Experience`;
  document.querySelector('meta[name="description"]').content = content.introCopy;
  document.querySelector(".back-top").setAttribute("aria-label", common.backTop);
  document.querySelectorAll("[data-dest-i18n]").forEach((element) => {
    const key = element.dataset.destI18n;
    if (common[key]) element.textContent = common[key];
  });
  document.querySelectorAll("[data-dest-i18n-html]").forEach((element) => {
    const key = element.dataset.destI18nHtml;
    if (common[key]) element.innerHTML = common[key];
  });

  document.querySelectorAll("[data-city-field]").forEach((element) => {
    const key = element.dataset.cityField;
    if (key === "introTitle") renderHeading(element, content.introTitle);
    else if (content[key]) element.textContent = content[key];
  });

  renderCards(document.querySelector("#city-facts"), content.facts, "fact-card", language);
  renderCards(document.querySelector("#city-itineraries"), content.itineraries, "itinerary-card", language);
  renderCards(document.querySelector("#city-experiences"), content.experiences, "city-experience-card", language);
  renderCards(document.querySelector("#city-tips"), content.tips, "tip-card", language);
}

document.addEventListener("site-language-change", (event) => {
  renderDestination(event.detail.language);
});

renderDestination(document.documentElement.lang === "en" ? "en" : "es");
