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
    gemsEyebrow: "Detalles que suelen pasar desapercibidos",
    gemsTitle: "Pequeñas joyas<br /><em>para vivir el lugar.</em>",
    gemsIntro: "Ideas sencillas para descubrir rincones y costumbres con otro ritmo.",
    tipsEyebrow: "Consejos de viaje",
    tipsTitle: "Consejos prácticos<br /><em>para viajar mejor.</em>",
    mapEyebrow: "Explora a tu ritmo",
    mapTitle: "Los lugares clave <br /><em>en el mapa.</em>",
    mapIntro: "Localiza los monumentos y rincones imprescindibles de la ciudad.",
    mapPlacesTitle: "Lugares destacados",
    mapDownload: "Imprimir / guardar como PDF",
    mapHint: "En la ventana de impresión, elige «Guardar como PDF» para descargar el mapa.",
    mapRegion: "Mapa interactivo de",
    mapLoading: "Cargando mapa…",
    mapPreparing: "Preparando el mapa para imprimir…",
    mapUnavailable: "No se pudo cargar el mapa. Comprueba tu conexión e inténtalo de nuevo.",
    mapTileError: "No se pudieron cargar algunas partes del mapa. Comprueba tu conexión.",
    nextEyebrow: "Sigue explorando",
    nextTitle: "Andalucía tiene<br /><em>mucho más que contar.</em>",
    tagline: "Descubre más.<br />Vive cada momento.",
    footerRoutes: "Itinerarios",
    footerGems: "Joyas locales",
    footerMadeFor: 'Hecho con amor por Andalucía <span aria-hidden="true">♥</span>',
    directoryGuide: "Ver guía de",
    route: "Ruta",
    experience: "Experiencia",
    gem: "JOYITA LOCAL",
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
    gemsEyebrow: "Little details worth discovering",
    gemsTitle: "Local gems<br /><em>to experience the place.</em>",
    gemsIntro: "Simple ideas for finding special corners and local traditions at your own pace.",
    tipsEyebrow: "Travel tips",
    tipsTitle: "Practical tips<br /><em>for a smoother trip.</em>",
    mapEyebrow: "Explore at your own pace",
    mapTitle: "Key places <br /><em>on the map.</em>",
    mapIntro: "Find the city's must-see landmarks and neighbourhoods.",
    mapPlacesTitle: "Places to discover",
    mapDownload: "Print / save as PDF",
    mapHint: "In the print window, choose “Save as PDF” to download the map.",
    mapRegion: "Interactive map of",
    mapLoading: "Loading map…",
    mapPreparing: "Preparing the map for printing…",
    mapUnavailable: "The map could not load. Check your connection and try again.",
    mapTileError: "Some map tiles could not load. Check your connection.",
    nextEyebrow: "Keep exploring",
    nextTitle: "Andalucía has<br /><em>so much more to tell.</em>",
    tagline: "Discover more.<br />Experience everything.",
    footerRoutes: "Itineraries",
    footerGems: "Local gems",
    footerMadeFor: 'Made for the love of Andalucía <span aria-hidden="true">♥</span>',
    directoryGuide: "View guide to",
    route: "Route",
    experience: "Experience",
    gem: "LOCAL GEM",
  },
};

const experiencePhotos = {
  sevilla: [
    {
      id: "photo-1721860983114-aab9363b604a",
      alt: { es: "Patio de piedra con una fuente en Sevilla", en: "Stone courtyard with a fountain in Seville" },
    },
    {
      id: "photo-1504609813442-a8924e83f76e",
      alt: { es: "Actuación de flamenco en Sevilla", en: "Flamenco performance in Seville" },
    },
    { id: "photo-1633102304702-2933f6a733ed", alt: { es: "Croquetas y vermut en una mesa", en: "Croquettes and vermouth on a table" } },
    {
      id: "photo-1661691050111-dfe0ada450df",
      alt: { es: "Callejuela adoquinada entre edificios históricos", en: "Cobblestone alley between historic buildings" },
    },
  ],
  cadiz: [
    {
      id: "photo-1781150044519-7600eba60662",
      alt: { es: "La Catedral de Cádiz sobre una plaza con palmeras", en: "Cádiz Cathedral overlooking a palm-lined square" },
    },
    {
      id: "photo-1725990161792-491c595b3b56",
      alt: { es: "Playa de La Caleta en Cádiz", en: "La Caleta Beach in Cádiz" },
    },
    {
      url: "https://live.staticflickr.com/65535/33912701758_9b1e6b7c08_b.jpg",
      alt: { es: "Paisaje de la Sierra de Grazalema, en Cádiz", en: "Landscape in the Sierra de Grazalema, Cádiz" },
    },
    {
      url: `../foto/${encodeURIComponent("WhatsApp Image 2026-12-28 at 3.44.24 PM (1).jpeg")}`,
      alt: { es: "Calle blanca de Arcos de la Frontera con el letrero «Bésame en este arco»", en: "Whitewashed lane in Arcos de la Frontera with a “Kiss me in this arch” sign" },
    },
    {
      id: "photo-1725990398561-c178e732c5e7",
      alt: { es: "Castillo de San Sebastián junto al mar en Cádiz", en: "San Sebastián Castle beside the sea in Cádiz" },
    },
    {
      url: `../foto/${encodeURIComponent("WhatsApp Image 2026-12-28 at 3.44.23 PM (1).jpeg")}`,
      alt: { es: "Letras de Arcos de la Frontera con el pueblo blanco al fondo", en: "Arcos de la Frontera sign with the white village in the background" },
    },
  ],
  malaga: [
    {
      id: "photo-1722600522612-015327f21250",
      alt: { es: "Teatro Romano y Alcazaba de Málaga", en: "Roman Theatre and Alcazaba of Málaga" },
    },
    {
      id: "photo-1730236828675-955b35c66d66",
      alt: { es: "Visitante contemplando una pintura en un museo", en: "Visitor looking at a painting in a museum" },
    },
    {
      id: "photo-1713474091201-8b4aa2ef127b",
      alt: { es: "Pasarela del Caminito del Rey en el desfiladero de los Gaitanes", en: "Caminito del Rey walkway in the Gaitanes Gorge" },
    },
    {
      id: "photo-1726565305996-08a316995026",
      alt: { es: "Playa de la Malagueta y costa de Málaga", en: "La Malagueta Beach on the Málaga coast" },
    },
  ],
  granada: [
    {
      id: "photo-1620677368158-32b1293fac36",
      alt: { es: "La Alhambra bañada por la luz dorada de la tarde", en: "The Alhambra in the golden light of late afternoon" },
    },
    {
      id: "photo-1564740603199-5f56138c6679",
      alt: { es: "Panorámica del Albaicín de Granada", en: "Panorama of Granada's Albaicín quarter" },
    },
    {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Sacromonte_Nasrid_wall_Granada_Spain.jpg/960px-Sacromonte_Nasrid_wall_Granada_Spain.jpg",
      alt: { es: "Cuevas y muralla nazarí en el barrio del Sacromonte, Granada", en: "Cave homes and Nasrid wall in Granada's Sacromonte quarter" },
    },
    { id: "photo-1776191707227-109f5f3f09d3", alt: { es: "Tapas y una copa de vino blanco", en: "Tapas and a glass of white wine" } },
  ],
  jerez: [
    { id: "photo-1510812431401-41d2bd2722f3", alt: { es: "Vino servido para una cata en Jerez", en: "Wine served for a tasting in Jerez" } },
    {
      id: "photo-1553284965-83fd3e82fa5a",
      alt: { es: "Caballo blanco en movimiento", en: "White horse in motion" },
    },
    { id: "photo-1504609813442-a8924e83f76e", alt: { es: "Actuación de flamenco en un tablao", en: "Flamenco performance in a tablao" } },
    {
      id: "photo-1772297219451-508acdeaed6e",
      alt: { es: "Tejados y avenida de naranjos en Jerez", en: "Rooftops and an avenue of orange trees in Jerez" },
    },
  ],
  cordoba: [
    { id: "photo-1632904080322-e71e16a5987f", alt: { es: "Arcos de la Mezquita-Catedral de Córdoba", en: "Arches inside Córdoba's Mosque-Cathedral" } },
    { id: "photo-1685968786613-54a1b4a73b3c", alt: { es: "Patio cordobés con macetas de flores", en: "Córdoba courtyard with flower pots" } },
    { id: "photo-1732799208399-38ad69434102", alt: { es: "Calle blanca con flores en Córdoba", en: "Whitewashed street with flowers in Córdoba" } },
    { id: "photo-1570874839030-fdd385fbcd72", alt: { es: "Mezquita-Catedral y puente romano al anochecer", en: "Mosque-Cathedral and Roman Bridge at dusk" } },
  ],
  ronda: [
    { id: "photo-1689958270296-0874646defbf", alt: { es: "Patio del Palacio de Mondragón en Ronda", en: "Courtyard of the Palacio de Mondragón in Ronda" } },
    { id: "photo-1721429432335-e838e01e12e1", alt: { es: "Puente Nuevo de Ronda sobre el desfiladero", en: "Puente Nuevo spanning Ronda's gorge" } },
    { id: "photo-1701074661542-1dd34a992289", alt: { es: "Plaza de Toros de Ronda", en: "Ronda's bullring" } },
    { id: "photo-1767022093158-4796b4e95180", alt: { es: "Paisaje montañoso cerca de Ronda", en: "Mountain landscape near Ronda" } },
  ],
};

const heroSlideshowPhotos = {
  sevilla: [
    {
      id: "photo-1534106659956-d02ca15d30fb",
      alt: { es: "La Catedral de Sevilla entre naranjos", en: "Seville Cathedral framed by orange trees" },
    },
    experiencePhotos.sevilla[3],
    experiencePhotos.sevilla[0],
    {
      id: "photo-1688404808661-92f72f2ea258",
      alt: { es: "La Plaza de España y su canal en Sevilla", en: "Plaza de España and its canal in Seville" },
    },
    {
      id: "photo-1661626341731-d51ae42b2c33",
      alt: { es: "Metropol Parasol, conocido como Las Setas de Sevilla", en: "Metropol Parasol, known as Las Setas in Seville" },
    },
  ],
  cadiz: [
    experiencePhotos.cadiz[0],
    experiencePhotos.cadiz[1],
    experiencePhotos.cadiz[4],
    {
      id: "photo-1655540801223-f2737a0f68dd",
      alt: { es: "La playa y la Catedral de Cádiz junto al mar", en: "Cádiz beach and cathedral beside the sea" },
    },
    {
      id: "photo-1757535758270-893357c073a3",
      alt: { es: "Plaza con palmeras en el centro de Cádiz", en: "Palm-lined plaza in central Cádiz" },
    },
  ],
  malaga: [
    experiencePhotos.malaga[0],
    {
      id: "photo-1512753360435-329c4535a9a7",
      alt: { es: "El puerto de Málaga al atardecer", en: "Málaga harbour at sunset" },
    },
    {
      id: "photo-1642872593087-eef0fa7a2f5d",
      alt: { es: "La Alcazaba y la Catedral de Málaga al atardecer", en: "Málaga's Alcazaba and cathedral at sunset" },
    },
    experiencePhotos.malaga[1],
    experiencePhotos.malaga[3],
  ],
  granada: [
    ...experiencePhotos.granada.slice(0, 3),
    {
      id: "photo-1564740603199-5f56138c6679",
      alt: { es: "La Alhambra y Sierra Nevada en Granada", en: "The Alhambra and Sierra Nevada in Granada" },
    },
    {
      id: "photo-1620677368158-32b1293fac36",
      alt: { es: "La Alhambra bañada por la luz dorada de la tarde", en: "The Alhambra in the golden light of late afternoon" },
    },
  ],
  jerez: [
    experiencePhotos.jerez[1],
    experiencePhotos.jerez[3],
    {
      id: "photo-1793452377954-cb41d218a912",
      alt: { es: "La cúpula de la Catedral de Jerez entre naranjos", en: "The dome of Jerez Cathedral framed by orange trees" },
    },
    {
      id: "photo-1765964971780-66edd5c31343",
      alt: { es: "El luminoso rótulo de Tío Pepe por la noche en Jerez", en: "The illuminated Tío Pepe sign at night in Jerez" },
    },
    {
      id: "photo-1563453738689-d0ada745b7ab",
      alt: { es: "Iglesia y naranjos en Jerez de la Frontera", en: "Church and orange trees in Jerez de la Frontera" },
    },
  ],
  cordoba: [
    experiencePhotos.cordoba[1],
    experiencePhotos.cordoba[0],
    experiencePhotos.cordoba[3],
    experiencePhotos.cordoba[2],
  ],
  ronda: [
    experiencePhotos.ronda[1],
    {
      id: "photo-1625043550007-21b255640e54",
      alt: { es: "Casas blancas de Ronda sobre la garganta", en: "White houses on the edge of Ronda's gorge" },
    },
    {
      id: "photo-1547039508-fa7d4620d7ca",
      alt: { es: "Puente Nuevo y edificios históricos de Ronda", en: "Puente Nuevo and historic buildings in Ronda" },
    },
    {
      id: "photo-1753468354676-c908c4d2c055",
      alt: { es: "Vista panorámica de Ronda y su garganta", en: "Panoramic view of Ronda and its gorge" },
    },
  ],
};

const cityCardPhotos = {
  sevilla: {
    facts: [
      heroSlideshowPhotos.sevilla[0],
      { id: "photo-1688502700632-9690247e1914", alt: { es: "El río Guadalquivir junto al barrio de Triana", en: "The Guadalquivir River beside Triana" } },
      { id: "photo-1793665563308-efb2db2bb6ed", alt: { es: "Personas en un bar de Sevilla", en: "People in a Seville bar" } },
    ],
    itineraries: [
      { id: "photo-1653135752344-dc90a954b04f", alt: { es: "Calle de Sevilla con naranjos", en: "Seville street lined with orange trees" } },
      heroSlideshowPhotos.sevilla[4],
      heroSlideshowPhotos.sevilla[3],
    ],
  },
  cadiz: {
    facts: [experiencePhotos.cadiz[0], experiencePhotos.cadiz[3], experiencePhotos.cadiz[2]],
    itineraries: [
      experiencePhotos.cadiz[1],
      experiencePhotos.cadiz[5],
      { id: "photo-1689268245858-d4b1ebb3a576", alt: { es: "El pueblo blanco de Zahara de la Sierra sobre la colina", en: "The white village of Zahara de la Sierra on a hill" } },
      heroSlideshowPhotos.cadiz[3],
      { id: "photo-1684862363333-4f5ab43e7edf", alt: { es: "Calle de Setenil de las Bodegas bajo la roca", en: "A street beneath the rock in Setenil de las Bodegas" } },
    ],
  },
  malaga: {
    facts: [experiencePhotos.malaga[0], experiencePhotos.malaga[3], experiencePhotos.malaga[2]],
    itineraries: [
      { id: "photo-1662832712339-753eb52f6277", alt: { es: "Palmeras en la Plaza de la Constitución de Málaga", en: "Palm trees in Málaga's Plaza de la Constitución" } },
      heroSlideshowPhotos.malaga[1],
      { id: "photo-1714118118692-f70834ecbd02", alt: { es: "Paisaje montañoso del Caminito del Rey", en: "Mountain scenery at Caminito del Rey" } },
    ],
  },
  granada: {
    facts: [
      experiencePhotos.granada[0],
      { id: "photo-1721244982637-31b6474a0eb7", alt: { es: "Calle empedrada del Albaicín en Granada", en: "Cobblestone street in Granada's Albaicín" } },
      { id: "photo-1705269961920-37bc3a1d7a9e", alt: { es: "Granada y Sierra Nevada desde la Alhambra", en: "Granada and Sierra Nevada seen from the Alhambra" } },
    ],
    itineraries: [
      { id: "photo-1620840345351-98a2c565833a", alt: { es: "El Patio de los Leones en la Alhambra", en: "The Court of the Lions at the Alhambra" } },
      experiencePhotos.granada[2],
      experiencePhotos.granada[1],
    ],
  },
  jerez: {
    facts: [
      { id: "photo-1776191707458-d6cd07bd82c8", alt: { es: "Barricas de madera en una bodega", en: "Wooden barrels in a wine cellar" } },
      experiencePhotos.jerez[3],
      heroSlideshowPhotos.jerez[3],
    ],
    itineraries: [
      { id: "photo-1563453738689-d0ada745b7ab", alt: { es: "Iglesia y naranjos en Jerez de la Frontera", en: "Church and orange trees in Jerez de la Frontera" } },
      experiencePhotos.jerez[1],
      { id: "photo-1776191707278-12518beb9b95", alt: { es: "Viñedos junto a una bodega", en: "Vineyards beside a winery" } },
    ],
  },
  cordoba: {
    facts: [
      { id: "photo-1762847201712-d48b7d85d914", alt: { es: "Exterior de la Mezquita-Catedral de Córdoba", en: "Exterior of Córdoba's Mosque-Cathedral" } },
      { id: "photo-1641834474189-86de4e53a06f", alt: { es: "Patio con arcos y árboles en Córdoba", en: "Courtyard with arches and trees in Córdoba" } },
      { id: "photo-1732799208928-51f8a357952b", alt: { es: "Vista del puente romano de Córdoba desde una torre", en: "View of Córdoba's Roman Bridge from a tower" } },
    ],
    itineraries: [
      { id: "photo-1597151390092-ca5ad9a54ca4", alt: { es: "Columnas antiguas en el Alcázar de Córdoba", en: "Ancient columns at Córdoba's Alcázar" } },
      { id: "photo-1612180133380-57e9847396b5", alt: { es: "Jardines del Alcázar de los Reyes Cristianos en Córdoba", en: "Gardens of Córdoba's Alcázar de los Reyes Cristianos" } },
      { id: "photo-1732799205978-e182d6de0d54", alt: { es: "Arcos de piedra en Medina Azahara, Córdoba", en: "Stone arches at Medina Azahara, Córdoba" } },
    ],
  },
  ronda: {
    facts: [
      heroSlideshowPhotos.ronda[0],
      { id: "photo-1767022050657-8a55cafa10dc", alt: { es: "Calle empedrada entre casas blancas en Ronda", en: "Cobblestone street lined with white houses in Ronda" } },
      { id: "photo-1689268246022-e292a1be3e46", alt: { es: "Pueblo blanco y embalse entre montañas andaluzas", en: "White village and reservoir among Andalusian mountains" } },
    ],
    itineraries: [
      { id: "photo-1689268245011-7aa091ce698b", alt: { es: "Plaza y ayuntamiento de Ronda", en: "A square and the town hall in Ronda" } },
      { id: "photo-1625043550007-21b255640e54", alt: { es: "Casas blancas de Ronda sobre la garganta", en: "White houses on the edge of Ronda's gorge" } },
      { id: "photo-1684862363333-4f5ab43e7edf", alt: { es: "Calle de Setenil de las Bodegas bajo la roca", en: "A street beneath the rock in Setenil de las Bodegas" } },
    ],
  },
};

const destinationCoordinates = {
  sevilla: "37.3891° N, 5.9845° W",
  cadiz: "36.5271° N, 6.2886° W",
  malaga: "36.7213° N, 4.4214° W",
  granada: "37.1773° N, 3.5986° W",
  jerez: "36.6850° N, 6.1261° W",
  cordoba: "37.8882° N, 4.7794° W",
  ronda: "36.7462° N, 5.1612° W",
};

const destinationMaps = {
  sevilla: {
    places: [
      { coordinates: [37.3861, -5.9925], name: { es: "Catedral y Giralda", en: "Cathedral & Giralda" } },
      { coordinates: [37.3839, -5.9901], name: { es: "Real Alcázar", en: "Royal Alcázar" } },
      { coordinates: [37.3773, -5.9869], name: { es: "Plaza de España", en: "Plaza de España" } },
      { coordinates: [37.3931, -5.9917], name: { es: "Las Setas de Sevilla", en: "Seville's Metropol Parasol" } },
      { coordinates: [37.3825, -5.9969], name: { es: "Torre del Oro", en: "Torre del Oro" } },
      { coordinates: [37.3842, -6.0042], name: { es: "Mercado de Triana", en: "Triana Market" } },
    ],
  },
  cadiz: {
    places: [
      { coordinates: [36.5295, -6.2920], name: { es: "Catedral de Cádiz", en: "Cádiz Cathedral" } },
      { coordinates: [36.5292, -6.2947], name: { es: "Mercado Central", en: "Central Market" } },
      { coordinates: [36.5295, -6.2928], name: { es: "Plaza de San Juan de Dios", en: "Plaza de San Juan de Dios" } },
      { coordinates: [36.5299, -6.3086], name: { es: "Playa de La Caleta", en: "La Caleta Beach" } },
      { coordinates: [36.5284, -6.3102], name: { es: "Castillo de San Sebastián", en: "San Sebastián Castle" } },
      { coordinates: [36.5337, -6.3040], name: { es: "Parque Genovés", en: "Genovés Park" } },
    ],
  },
  malaga: {
    places: [
      { coordinates: [36.7216, -4.4158], name: { es: "Alcazaba y Teatro Romano", en: "Alcazaba & Roman Theatre" } },
      { coordinates: [36.7201, -4.4200], name: { es: "Catedral de Málaga", en: "Málaga Cathedral" } },
      { coordinates: [36.7218, -4.4189], name: { es: "Museo Picasso Málaga", en: "Picasso Museum Málaga" } },
      { coordinates: [36.7189, -4.4240], name: { es: "Mercado de Atarazanas", en: "Atarazanas Market" } },
      { coordinates: [36.7233, -4.4080], name: { es: "Castillo de Gibralfaro", en: "Gibralfaro Castle" } },
      { coordinates: [36.7150, -4.4140], name: { es: "Muelle Uno", en: "Muelle Uno" } },
    ],
  },
  granada: {
    places: [
      { coordinates: [37.1760, -3.5881], name: { es: "Alhambra y Generalife", en: "Alhambra & Generalife" } },
      { coordinates: [37.1764, -3.5985], name: { es: "Catedral y Capilla Real", en: "Cathedral & Royal Chapel" } },
      { coordinates: [37.1814, -3.5928], name: { es: "Mirador de San Nicolás", en: "San Nicolás Viewpoint" } },
      { coordinates: [37.1777, -3.5937], name: { es: "Carrera del Darro", en: "Carrera del Darro" } },
      { coordinates: [37.1814, -3.5791], name: { es: "Sacromonte", en: "Sacromonte" } },
      { coordinates: [37.1804, -3.6032], name: { es: "Monasterio de San Jerónimo", en: "Monastery of San Jerónimo" } },
    ],
  },
  jerez: {
    places: [
      { coordinates: [36.6811, -6.1377], name: { es: "Catedral de Jerez", en: "Jerez Cathedral" } },
      { coordinates: [36.6798, -6.1391], name: { es: "Alcázar de Jerez", en: "Jerez Alcázar" } },
      { coordinates: [36.6823, -6.1375], name: { es: "Plaza del Arenal", en: "Plaza del Arenal" } },
      { coordinates: [36.6825, -6.1394], name: { es: "Bodegas González Byass", en: "González Byass Winery" } },
      { coordinates: [36.6858, -6.1356], name: { es: "Mercado Central de Abastos", en: "Central Market" } },
      { coordinates: [36.6919, -6.1275], name: { es: "Real Escuela Andaluza del Arte Ecuestre", en: "Royal Andalusian School of Equestrian Art" } },
    ],
  },
  cordoba: {
    places: [
      { coordinates: [37.8792, -4.7794], name: { es: "Mezquita-Catedral", en: "Mosque-Cathedral" } },
      { coordinates: [37.8750, -4.7794], name: { es: "Puente Romano", en: "Roman Bridge" } },
      { coordinates: [37.8746, -4.7795], name: { es: "Alcázar de los Reyes Cristianos", en: "Alcázar of the Christian Monarchs" } },
      { coordinates: [37.8894, -4.7747], name: { es: "Palacio de Viana", en: "Palacio de Viana" } },
      { coordinates: [37.8840, -4.7739], name: { es: "Plaza de la Corredera", en: "Plaza de la Corredera" } },
      { coordinates: [37.8799, -4.7804], name: { es: "Calleja de las Flores", en: "Calleja de las Flores" } },
    ],
  },
  ronda: {
    places: [
      { coordinates: [36.7394, -5.1672], name: { es: "Puente Nuevo", en: "Puente Nuevo" } },
      { coordinates: [36.7427, -5.1664], name: { es: "Plaza de Toros", en: "Bullring" } },
      { coordinates: [36.7438, -5.1656], name: { es: "Alameda del Tajo", en: "Alameda del Tajo" } },
      { coordinates: [36.7378, -5.1642], name: { es: "Baños Árabes", en: "Arab Baths" } },
      { coordinates: [36.7392, -5.1675], name: { es: "Mirador de Aldehuela", en: "Aldehuela Viewpoint" } },
      { coordinates: [36.7375, -5.1660], name: { es: "Casco histórico", en: "Old Town" } },
    ],
  },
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
      gems: [
        ["Triana al caer la tarde", "Cruza el puente y pasea por la calle Betis cuando baja el sol: desde la otra orilla se disfruta una vista abierta del centro."],
        ["Un respiro en María Luisa", "Entra al parque desde la Plaza de España y alarga el paseo por sus avenidas arboladas, lejos del ritmo del casco antiguo."],
        ["Desayuno de barrio", "Busca una cafetería concurrida por vecinos fuera de las calles monumentales y pide tostada con aceite y tomate."],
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
      gems: [
        ["Triana at golden hour", "Cross the bridge and stroll along Calle Betis as the sun drops; the opposite bank opens up a lovely view of the centre."],
        ["A pause in María Luisa Park", "Enter from Plaza de España and follow the tree-lined avenues for a quieter break from the historic centre."],
        ["A neighbourhood breakfast", "Look for a busy café away from the monument-lined streets and try toast with olive oil and tomato."],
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
        ["Mar", "Paseo en barco por la bahía", "Consulta las salidas locales y las condiciones del mar antes de reservar."],
        ["Pueblos", "Arcos de la Frontera", "Haz una parada en sus calles blancas y su casco histórico durante la ruta serrana."],
      ],
      tips: [
        ["En la sierra", "Un coche ayuda a enlazar pueblos; comprueba cierres, aparcamiento y tiempos de conducción en mapas actualizados."],
        ["Rutas de senderismo", "Consulta alertas, permisos y condiciones del Parque Natural Sierra de Grazalema antes de salir."],
        ["Planifica menos", "No intentes ver todos los pueblos en un día: las carreteras de montaña requieren tiempo."],
        ["Verano", "Reserva alojamiento con antelación y lleva agua, protección solar y calzado cómodo."],
        ["Añade paradas", "Bornos, Espera, Villamartín, El Gastor, Torre Alháquime, Alcalá del Valle y Prado del Rey permiten diseñar variantes."],
      ],
      gems: [
        ["La Caleta sin prisas", "Pasea hasta el castillo de San Sebastián y vuelve por la orilla; la luz cambia mucho al final de la tarde."],
        ["Mercado por la mañana", "Acércate al Mercado Central temprano para ver el ambiente local y hacer una parada para desayunar."],
        ["Mirador en Zahara", "Sube al castillo de Zahara de la Sierra si está abierto y reserva un rato para las vistas del embalse y la sierra."],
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
        ["Sea", "Boat trip around the bay", "Check local departures and sea conditions before booking."],
        ["White Villages", "Arcos de la Frontera", "Stop among its whitewashed streets and historic centre on the mountain route."],
      ],
      tips: [
        ["In the Sierra", "A car helps connect villages; check closures, parking and driving times on current maps."],
        ["Hiking routes", "Check alerts, permits and conditions in Sierra de Grazalema Natural Park before setting out."],
        ["Plan fewer stops", "Don't try to see every village in one day: mountain roads take time."],
        ["Summer", "Book accommodation ahead and bring water, sun protection and comfortable shoes."],
        ["Add a detour", "Bornos, Espera, Villamartín, El Gastor, Torre Alháquime, Alcalá del Valle and Prado del Rey make possible route variations."],
      ],
      gems: [
        ["La Caleta at an easy pace", "Walk out to San Sebastián Castle and return along the shore; the light changes beautifully in the late afternoon."],
        ["A morning market stop", "Visit Central Market early to catch the local buzz and pause for breakfast."],
        ["A Zahara viewpoint", "Climb to Zahara de la Sierra castle if it is open and allow time for views over the reservoir and mountains."],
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
      gems: [
        ["El mercado de Atarazanas", "Ve a media mañana para recorrer los puestos y fijarte en la vidriera histórica antes de elegir dónde picar algo."],
        ["Vistas desde Gibralfaro", "Sube con tiempo hasta el mirador para ver el puerto y la plaza de toros; comprueba el acceso y el transporte del día."],
        ["Espetos junto al mar", "Alarga el paseo hasta Pedregalejo y pregunta qué pescado está disponible; los espetos se preparan al momento en los merenderos."],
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
      gems: [
        ["Atarazanas Market", "Go mid-morning to browse the stalls, notice the historic stained-glass window and choose a spot for a snack."],
        ["Views from Gibralfaro", "Allow time to reach the viewpoint for views over the port and bullring; check access and transport for the day."],
        ["Espetos by the sea", "Continue your walk to Pedregalejo and ask what fish is available; espetos are grilled to order at the beach restaurants."],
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
      gems: [
        ["Un mirador menos concurrido", "Si te apetece caminar cuesta arriba, continúa desde el Albaicín hacia San Miguel Alto y consulta la puesta de sol desde allí."],
        ["Carrera del Darro temprano", "Pasea junto al río por la mañana, antes de que se llenen sus callejuelas y puentes."],
        ["Tapas sin itinerario", "Elige un bar con ambiente local y pregunta por la tapa del día; las costumbres y lo que se incluye varían según el establecimiento."],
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
      gems: [
        ["A quieter viewpoint", "If you are happy with an uphill walk, continue from Albaicín towards San Miguel Alto and check the sunset from there."],
        ["Carrera del Darro early", "Walk beside the river in the morning, before its narrow lanes and bridges get busy."],
        ["Tapas without a checklist", "Choose a bar with a local feel and ask about the tapa of the day; customs and what is included vary by venue."],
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
      gems: [
        ["Pregunta por un tabanco", "Pide una recomendación de vino por copa y acompáñalo con algo sencillo de la carta; cada local tiene su propio ambiente."],
        ["Paseo por San Miguel", "Alarga la visita al centro por las calles del barrio de San Miguel, ligado a la tradición flamenca de Jerez."],
        ["Bodega con tiempo", "Elige una visita guiada y deja un margen para recorrer el casco antiguo después, en vez de encadenar varias catas."],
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
      gems: [
        ["Ask about a tabanco", "Ask for a by-the-glass sherry recommendation and pair it with something simple from the menu; each place has its own feel."],
        ["Walk through San Miguel", "Extend your central stroll into the San Miguel neighbourhood, closely tied to Jerez's flamenco tradition."],
        ["Take your time at a bodega", "Choose one guided visit and leave room to explore the old town afterwards instead of rushing between tastings."],
      ],
    },
  },
  cordoba: {
    es: {
      name: "Córdoba",
      eyebrow: "Patios, historia y convivencia",
      tagline: "Arcos de la Mezquita, patios floridos y calles que cuentan siglos de historia.",
      caption: "Córdoba, Andalucía",
      introTitle: ["Córdoba,", "entre patios y culturas."],
      introCopy: "Recorre el casco histórico a pie y reserva tiempo para la Mezquita-Catedral, la Judería y el puente romano. Consulta horarios y entradas oficiales antes de viajar; en los meses cálidos, organiza las visitas exteriores a primera hora o al atardecer.",
      facts: [
        ["Mezquita-Catedral", "Reserva la visita y comprueba horarios y condiciones de acceso en la web oficial."],
        ["Judería y patios", "Pasea por sus calles y patios; algunos patios privados solo abren en fechas y horarios concretos."],
        ["Cruza el Guadalquivir", "El puente romano y la Torre de la Calahorra ofrecen un paseo agradable junto al río."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Córdoba imprescindible", summary: "Un día para los grandes monumentos, un paseo por la Judería y una pausa larga para probar la cocina local.", route: "Mezquita-Catedral → Judería → Puente Romano → paseo al atardecer" },
        { duration: "2 DÍAS", title: "Patios y palacios", summary: "Añade el Alcázar y el Palacio de Viana; confirma las aperturas y reserva las visitas que lo requieran.", route: "Día 1: Mezquita-Catedral y Judería · Día 2: Alcázar, Palacio de Viana y plazas" },
        { duration: "3 DÍAS", title: "Más allá del centro", summary: "Dedica una jornada a Medina Azahara o a una escapada cercana, revisando transporte y horarios con antelación.", route: "Centro histórico → Medina Azahara → regreso a Córdoba" },
      ],
      experiences: [
        ["Historia", "Visita a la Mezquita-Catedral", "Descubre sus distintas etapas históricas y consulta las visitas disponibles en los canales oficiales."],
        ["Patios", "Paseo por los patios cordobeses", "Busca patios visitables y comprueba sus fechas de apertura, especialmente fuera del festival de mayo."],
        ["A pie", "Ruta por la Judería", "Recorre callejas, plazas y rincones del casco antiguo sin apurar el horario."],
        ["Río", "Atardecer junto al puente romano", "Cruza el puente y contempla el perfil monumental desde la otra orilla."],
      ],
      tips: [
        ["Entradas", "Comprueba horarios, aforo y condiciones de acceso en las webs oficiales antes de la visita."],
        ["Calor", "En verano, lleva agua y deja los paseos al aire libre para primera hora o el final de la tarde."],
        ["Patios", "Los patios tienen calendarios distintos; confirma cuáles están abiertos durante tus fechas."],
        ["Cómo moverse", "El centro histórico se disfruta a pie; revisa las restricciones de acceso si llegas en coche."],
      ],
      gems: [
        ["Plaza de los Capuchinos", "Haz una pausa en esta plaza tranquila y busca el Cristo de los Faroles, especialmente bonito al caer la tarde."],
        ["Puerta de Almodóvar", "Entra en la Judería por una de las antiguas puertas de la ciudad y continúa el paseo sin prisa."],
        ["Una pausa en el mercado", "Acércate al Mercado Victoria para encontrar opciones variadas y descansar entre visitas."],
      ],
    },
    en: {
      name: "Córdoba",
      eyebrow: "Patios, history & shared cultures",
      tagline: "The Mosque-Cathedral's arches, flower-filled courtyards and streets shaped by centuries of history.",
      caption: "Córdoba, Andalucía",
      introTitle: ["Córdoba,", "between patios and cultures."],
      introCopy: "Explore the historic centre on foot and make time for the Mosque-Cathedral, the Jewish Quarter and the Roman Bridge. Check official opening times and tickets before travelling; in warm months, plan outdoor visits for early morning or late afternoon.",
      facts: [
        ["Mosque-Cathedral", "Book your visit and check opening times and entry conditions on the official website."],
        ["Jewish Quarter & patios", "Wander its streets and courtyards; some private patios open only on specific dates and times."],
        ["Cross the Guadalquivir", "The Roman Bridge and Calahorra Tower make for a pleasant riverside walk."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Córdoba essentials", summary: "A day for the major landmarks, a walk through the Jewish Quarter and a long break to try local food.", route: "Mosque-Cathedral → Jewish Quarter → Roman Bridge → sunset walk" },
        { duration: "2 DAYS", title: "Patios & palaces", summary: "Add the Alcázar and Palacio de Viana; check opening times and book visits where required.", route: "Day 1: Mosque-Cathedral & Jewish Quarter · Day 2: Alcázar, Palacio de Viana & plazas" },
        { duration: "3 DAYS", title: "Beyond the centre", summary: "Set aside a day for Medina Azahara or a nearby trip, checking transport and opening times in advance.", route: "Historic centre → Medina Azahara → return to Córdoba" },
      ],
      experiences: [
        ["History", "Visit the Mosque-Cathedral", "Discover its different historical periods and check available visits through official channels."],
        ["Patios", "Walk through Córdoba's patios", "Look for visitable courtyards and check opening dates, especially outside the May festival."],
        ["On foot", "Walk through the Jewish Quarter", "Explore lanes, squares and corners of the old town without rushing."],
        ["Riverside", "Sunset by the Roman Bridge", "Cross the bridge and take in the monumental skyline from the opposite bank."],
      ],
      tips: [
        ["Tickets", "Check opening times, capacity and entry conditions on official websites before your visit."],
        ["Heat", "In summer, carry water and save outdoor walks for early morning or late afternoon."],
        ["Patios", "Courtyards follow different schedules; confirm which ones are open during your stay."],
        ["Getting around", "The historic centre is best explored on foot; check access restrictions if arriving by car."],
      ],
      gems: [
        ["Plaza de los Capuchinos", "Pause in this peaceful square and look for the Cristo de los Faroles, especially lovely at dusk."],
        ["Puerta de Almodóvar", "Enter the Jewish Quarter through one of the city's old gates and continue your walk at an easy pace."],
        ["A break at the market", "Stop at Mercado Victoria for a range of food options and a rest between visits."],
      ],
    },
  },
  ronda: {
    es: {
      name: "Ronda",
      eyebrow: "Un puente entre historia y paisaje",
      tagline: "Puente Nuevo, calles blancas y vistas abiertas sobre el Tajo y la Serranía.",
      caption: "Ronda, Andalucía",
      introTitle: ["Ronda,", "entre la ciudad y la sierra."],
      introCopy: "Ronda se recorre a pie, con cuestas y miradores que invitan a parar. Combina el casco histórico con el Puente Nuevo y reserva tiempo para las vistas; si añades senderos o pueblos cercanos, comprueba accesos, transporte y condiciones locales.",
      facts: [
        ["Puente Nuevo", "Contempla el puente desde varios miradores y respeta siempre las barreras y caminos señalizados."],
        ["Dos barrios históricos", "Une la Ciudad y el Mercadillo a pie, pasando por plazas, palacios y calles empedradas."],
        ["La Serranía de Ronda", "La ciudad puede ser una base para explorar pueblos y naturaleza, mejor con una ruta bien planificada."],
      ],
      itineraries: [
        { duration: "1 DÍA", title: "Ronda imprescindible", summary: "Un recorrido por el puente, los miradores y el casco antiguo con tiempo para una comida tranquila.", route: "Alameda del Tajo → Plaza de Toros → Puente Nuevo → casco histórico" },
        { duration: "2 DÍAS", title: "Ronda y sus paisajes", summary: "Dedica un día a la ciudad y otro a una escapada cercana; revisa distancias y conexiones antes de salir.", route: "Día 1: centro y Puente Nuevo · Día 2: ruta por la Serranía o pueblos blancos" },
        { duration: "3 DÍAS", title: "Sierra sin prisas", summary: "Combina Ronda con pueblos de la Serranía y paseos señalizados, adaptando el plan al clima y al transporte.", route: "Ronda → Setenil de las Bodegas → Grazalema → regreso a Ronda" },
      ],
      experiences: [
        ["Historia", "Paseo por la Ciudad", "Descubre plazas, palacios y calles históricas dentro de la antigua medina."],
        ["Paisaje", "Miradores del Tajo", "Elige varios puntos señalizados para contemplar el desfiladero y el Puente Nuevo."],
        ["Cultura", "Plaza de Toros y museo", "Consulta horarios y exposiciones para conocer la historia de este conjunto monumental."],
        ["Naturaleza", "Ruta por la Serranía", "Escoge senderos señalizados y revisa dificultad, meteorología y avisos antes de salir."],
      ],
      tips: [
        ["Calzado", "Hay cuestas, escaleras y pavimento irregular: lleva calzado cómodo y reserva tiempo para las paradas."],
        ["Seguridad", "Mantente detrás de las barreras en los miradores y no te acerques al borde del desfiladero."],
        ["Excursiones", "Comprueba el estado de senderos, el clima y las conexiones antes de planificar una ruta fuera de la ciudad."],
        ["Transporte", "Si viajas en tren o autobús, confirma horarios de ida y vuelta; las conexiones pueden ser limitadas."],
      ],
      gems: [
        ["Alameda del Tajo", "Pasea por sus caminos sombreados hasta los miradores y disfruta de las vistas de la Serranía."],
        ["Ronda al atardecer", "Vuelve a los miradores cuando baja el sol: la luz sobre el Tajo cambia a lo largo del día."],
        ["Mercado de abastos", "Acércate al mercado para descubrir productos de la zona y hacer una pausa lejos de las calles más concurridas."],
      ],
    },
    en: {
      name: "Ronda",
      eyebrow: "Where history meets the landscape",
      tagline: "Puente Nuevo, whitewashed streets and wide views over the Tajo gorge and Serranía.",
      caption: "Ronda, Andalucía",
      introTitle: ["Ronda,", "between town and mountains."],
      introCopy: "Ronda is best explored on foot, with hills and viewpoints worth stopping for. Pair the old town with Puente Nuevo and allow time for the views; if you add trails or nearby villages, check access, transport and local conditions.",
      facts: [
        ["Puente Nuevo", "See the bridge from several viewpoints and always stay behind barriers and on marked paths."],
        ["Two historic quarters", "Walk between La Ciudad and El Mercadillo, passing squares, palaces and cobbled streets."],
        ["The Serranía de Ronda", "The town can be a base for nearby villages and nature, with a carefully planned route."],
      ],
      itineraries: [
        { duration: "1 DAY", title: "Ronda essentials", summary: "A route through the bridge, viewpoints and old town, with time for an unhurried meal.", route: "Alameda del Tajo → Plaza de Toros → Puente Nuevo → old town" },
        { duration: "2 DAYS", title: "Ronda & its landscapes", summary: "Spend one day in town and another on a nearby trip; check distances and connections before setting out.", route: "Day 1: centre & Puente Nuevo · Day 2: Serranía route or white villages" },
        { duration: "3 DAYS", title: "The Sierra at an easy pace", summary: "Combine Ronda with Serranía villages and marked walks, adapting plans to weather and transport.", route: "Ronda → Setenil de las Bodegas → Grazalema → return to Ronda" },
      ],
      experiences: [
        ["History", "Walk through La Ciudad", "Explore squares, palaces and historic streets in the old Moorish quarter."],
        ["Scenery", "Tajo viewpoints", "Choose several marked viewpoints for views of the gorge and Puente Nuevo."],
        ["Culture", "Bullring & museum", "Check opening times and exhibitions to learn about this historic complex."],
        ["Outdoors", "A route in the Serranía", "Choose marked trails and check difficulty, weather and local alerts before setting out."],
      ],
      tips: [
        ["Footwear", "There are hills, steps and uneven paving: wear comfortable shoes and allow time for breaks."],
        ["Stay safe", "Remain behind barriers at viewpoints and keep away from the edge of the gorge."],
        ["Day trips", "Check trail conditions, weather and connections before planning a trip beyond town."],
        ["Transport", "If travelling by train or bus, confirm return times; services can be limited."],
      ],
      gems: [
        ["Alameda del Tajo", "Follow its shaded paths to the viewpoints and enjoy views across the Serranía."],
        ["Ronda at sunset", "Return to the viewpoints as the sun drops; the light over the Tajo changes throughout the day."],
        ["Food market", "Stop by the market to find local produce and take a break away from the busiest streets."],
      ],
    },
  },
};

let heroSlideshowTimer = null;
let heroSlideshowIndex = 0;
let destinationMapInstance = null;
let destinationMapLayer = null;
let destinationMapMarkers = [];
let destinationMapBounds = [];
let destinationMapSlug = null;
let destinationMapTilesLoaded = false;
let destinationMapTileError = false;
let destinationMapTileErrorReported = false;
let destinationMapCopy = null;

function experiencePhotoUrl(photo, width = 800) {
  if (photo.url) {
    if (!document.body.dataset.destination && photo.url.startsWith("../foto/")) {
      return photo.url.slice(3);
    }
    return photo.url;
  }
  const quality = width > 800 ? 85 : 80;
  return `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

function initializeHeroSlideshow() {
  const container = document.querySelector("#city-hero-slideshow");
  const hero = container && container.closest(".city-hero");
  const slug = document.body.dataset.destination;
  const coordinates = destinationCoordinates[slug];
  if (hero && coordinates && !hero.querySelector(".city-coordinates")) {
    hero.append(createTextElement("span", "city-coordinates", coordinates));
  } else if (hero && !coordinates) {
    console.error(`Missing coordinates for destination "${slug}".`);
  }
  if (!container || container.dataset.initialized) return;

  const photos = heroSlideshowPhotos[slug];
  if (!photos || photos.length === 0) {
    console.error(`Missing hero photos for destination "${slug}".`);
    return;
  }

  photos.forEach((photo, index) => {
    const slide = document.createElement("div");
    slide.className = "city-hero-slide";
    const image = document.createElement("img");
    image.className = "city-hero-slide-image";
    image.src = experiencePhotoUrl(photo, 2200);
    slide.style.setProperty("--hero-photo", `url("${image.src}")`);
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.loading = "eager";
    image.decoding = "async";
    if (index === 0) image.fetchPriority = "high";
    slide.append(image);
    container.append(slide);
  });
  container.dataset.initialized = "true";

  const slides = Array.from(container.children);
  slides[0].classList.add("is-active");
  heroSlideshowIndex = 0;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const start = () => {
    if (heroSlideshowTimer !== null || prefersReducedMotion || document.hidden || slides.length < 2) return;
    heroSlideshowTimer = window.setInterval(() => {
      slides[heroSlideshowIndex].classList.remove("is-active");
      heroSlideshowIndex = (heroSlideshowIndex + 1) % slides.length;
      slides[heroSlideshowIndex].classList.add("is-active");
    }, 3000);
  };
  const stop = () => {
    if (heroSlideshowTimer === null) return;
    window.clearInterval(heroSlideshowTimer);
    heroSlideshowTimer = null;
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  start();
}

function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function ensureDestinationMapSection() {
  const existing = document.querySelector(".city-map-section");
  if (existing) return existing;

  const main = document.querySelector("main");
  if (!main) {
    console.error("Cannot create the destination map without a main element.");
    return null;
  }

  const section = document.createElement("section");
  section.className = "city-map-section";
  section.setAttribute("aria-labelledby", "city-map-title");

  const wrap = createTextElement("div", "section-wrap", "");
  const heading = createTextElement("div", "city-section-heading", "");
  const eyebrow = createTextElement("p", "eyebrow", "");
  const eyebrowLine = document.createElement("span");
  eyebrowLine.setAttribute("aria-hidden", "true");
  const eyebrowText = createTextElement("span", "", "");
  eyebrowText.dataset.destI18n = "mapEyebrow";
  eyebrow.append(eyebrowLine, eyebrowText);
  const title = createTextElement("h2", "", "");
  title.id = "city-map-title";
  title.dataset.destI18nHtml = "mapTitle";
  const intro = createTextElement("p", "", "");
  intro.dataset.destI18n = "mapIntro";
  heading.append(eyebrow, title, intro);

  const layout = createTextElement("div", "city-map-layout", "");
  const mapFrame = createTextElement("div", "city-map-frame", "");
  const canvas = createTextElement("div", "city-map-canvas", "");
  canvas.id = "city-map-canvas";
  canvas.setAttribute("role", "region");
  canvas.setAttribute("tabindex", "0");
  const status = createTextElement("p", "city-map-status", "");
  status.id = "city-map-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.dataset.destI18n = "mapLoading";
  mapFrame.append(canvas, status);

  const sidebar = createTextElement("aside", "city-map-sidebar", "");
  const placesHeading = createTextElement("h3", "", "");
  placesHeading.dataset.destI18n = "mapPlacesTitle";
  const places = createTextElement("ol", "city-map-places", "");
  places.id = "city-map-places";
  const actions = createTextElement("div", "city-map-actions", "");
  const downloadButton = createTextElement("button", "button button-light city-map-download", "");
  downloadButton.type = "button";
  downloadButton.dataset.cityMapPrint = "true";
  downloadButton.dataset.destI18n = "mapDownload";
  const hint = createTextElement("p", "city-map-hint", "");
  hint.dataset.destI18n = "mapHint";
  actions.append(downloadButton, hint);
  sidebar.append(placesHeading, places, actions);

  layout.append(mapFrame, sidebar);
  wrap.append(heading, layout);
  section.append(wrap);

  const nextSection = main.querySelector(".city-next");
  if (nextSection) main.insertBefore(section, nextSection);
  else main.append(section);
  return section;
}

function renderDestinationMap(slug, language, common, cityName) {
  const mapData = destinationMaps[slug];
  const section = ensureDestinationMapSection();
  if (!section) return;
  if (!mapData) {
    console.error(`Missing map data for destination "${slug}".`);
    return;
  }

  destinationMapCopy = common;
  const canvas = section.querySelector("#city-map-canvas");
  const status = section.querySelector("#city-map-status");
  const placesList = section.querySelector("#city-map-places");
  canvas.setAttribute("aria-label", `${common.mapRegion} ${cityName}`);
  placesList.replaceChildren();
  if (destinationMapTileError) status.textContent = common.mapTileError;
  else if (destinationMapTilesLoaded) status.textContent = "";

  if (!window.L) {
    status.textContent = common.mapUnavailable;
    section.querySelector("[data-city-map-print]").disabled = true;
    console.error("Leaflet did not load; the destination map is unavailable.");
    return;
  }

  if (!destinationMapInstance) {
    destinationMapInstance = window.L.map(canvas, { scrollWheelZoom: false, keyboard: true });
    destinationMapLayer = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
      updateWhenIdle: true,
    });
    destinationMapLayer.addTo(destinationMapInstance);
    destinationMapLayer.on("load", () => {
      destinationMapTilesLoaded = true;
      if (!destinationMapTileError) status.textContent = "";
    });
    destinationMapLayer.on("tileerror", () => {
      destinationMapTileError = true;
      status.textContent = destinationMapCopy.mapTileError;
      if (!destinationMapTileErrorReported) {
        console.error("One or more OpenStreetMap tiles failed to load.");
        destinationMapTileErrorReported = true;
      }
    });
    window.addEventListener("beforeprint", () => destinationMapInstance.invalidateSize());
    window.addEventListener("afterprint", () => destinationMapInstance.invalidateSize());
    section.querySelector("[data-city-map-print]").addEventListener("click", () => {
      if (destinationMapTileError) {
        status.textContent = destinationMapCopy.mapTileError;
        return;
      }
      destinationMapInstance.stop();
      destinationMapInstance.closePopup();
      destinationMapMarkers.forEach((marker) => marker.closePopup());
      destinationMapInstance.invalidateSize();
      if (destinationMapBounds.length) {
        destinationMapInstance.fitBounds(destinationMapBounds, { padding: [36, 36], maxZoom: 15, animate: false });
      }
      if (destinationMapTilesLoaded) {
        window.print();
        return;
      }
      status.textContent = destinationMapCopy.mapPreparing;
      destinationMapLayer.once("load", () => {
        status.textContent = "";
        window.print();
      });
    });
  }

  const destinationChanged = destinationMapSlug !== slug;
  if (destinationChanged) {
    destinationMapMarkers.forEach((marker) => destinationMapInstance.removeLayer(marker));
    destinationMapMarkers = [];
    destinationMapSlug = slug;
  }

  const bounds = [];
  mapData.places.forEach((place, index) => {
    const name = place.name[language];
    let marker = destinationMapMarkers[index];
    if (!marker) {
      const icon = window.L.divIcon({
        className: "city-map-marker",
        html: `<span>${index + 1}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      marker = window.L.marker(place.coordinates, { icon, title: name, alt: name }).addTo(destinationMapInstance);
      destinationMapMarkers[index] = marker;
    }
    marker.options.title = name;
    const markerElement = marker.getElement();
    if (markerElement) {
      markerElement.setAttribute("title", name);
      markerElement.setAttribute("aria-label", name);
    }
    marker.bindPopup(createTextElement("span", "", name));
    bounds.push(place.coordinates);

    const item = document.createElement("li");
    const button = createTextElement("button", "city-map-place-button", "");
    button.type = "button";
    button.append(
      createTextElement("span", "city-map-place-number", String(index + 1).padStart(2, "0")),
      createTextElement("span", "", name),
    );
    button.addEventListener("click", () => {
      destinationMapInstance.flyTo(place.coordinates, Math.max(destinationMapInstance.getZoom(), 16));
      marker.openPopup();
    });
    item.append(button);
    placesList.append(item);
  });

  if (destinationChanged) {
    destinationMapBounds = bounds;
    destinationMapInstance.fitBounds(destinationMapBounds, { padding: [36, 36], maxZoom: 15 });
  }
  window.requestAnimationFrame(() => destinationMapInstance.invalidateSize());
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
    if (className === "fact-card" || className === "itinerary-card") {
      const slug = document.body.dataset.destination;
      const photos = cityCardPhotos[slug];
      const photo = photos && photos[className === "fact-card" ? "facts" : "itineraries"][index];
      if (photo) {
        const image = document.createElement("img");
        image.className = "city-card-photo";
        image.src = experiencePhotoUrl(photo);
        image.alt = photo.alt[language];
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => {
          console.error(`Failed to load ${className} photo for destination "${slug}": ${image.src}`);
        }, { once: true });
        card.append(image);
      } else {
        console.error(`Missing ${className} photo ${index + 1} for destination "${slug}".`);
      }
    }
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
      const photo = experiencePhotos[document.body.dataset.destination][index];
      const image = document.createElement("img");
      image.className = "city-experience-photo";
      image.src = experiencePhotoUrl(photo);
      image.alt = photo.alt[language];
      image.loading = "lazy";
      image.decoding = "async";

      const content = document.createElement("div");
      content.className = "city-experience-content";
      content.append(
        createTextElement("span", "experience-type", item[0]),
        createTextElement("h3", "", item[1]),
        createTextElement("p", "", item[2]),
      );
      card.append(image);
      card.append(content);
    } else if (className === "gem-card") {
      card.append(
        createTextElement("span", "gem-index", `${String(index + 1).padStart(2, "0")} · ${destinationCopy[language].gem}`),
        createTextElement("h3", "", item[0]),
        createTextElement("p", "", item[1]),
      );
    } else {
      card.append(createTextElement("strong", "", item[0]), createTextElement("p", "", item[1]));
    }
    container.append(card);
  });
}

function renderExperienceDirectory(language) {
  const container = document.querySelector("#experience-directory-grid");
  if (!container) return;

  const directoryAnchors = {
    "sevilla:1": "flamenco",
    "cadiz:4": "barco",
    "malaga:2": "caminito",
    "jerez:0": "vino",
  };
  const common = destinationCopy[language];
  container.replaceChildren();

  Object.entries(destinations).forEach(([slug, destination]) => {
    const content = destination[language];
    const photos = experiencePhotos[slug];
    content.experiences.forEach((experience, index) => {
      const photo = photos[index];
      if (!photo) {
        console.error(`Missing experience photo ${index + 1} for "${slug}".`);
        return;
      }

      const cityUrl = `destinos/${slug}.html#experiences`;
      const card = createTextElement("article", "experience-card directory-experience-card", "");
      const anchorId = directoryAnchors[`${slug}:${index}`];
      if (anchorId) card.id = anchorId;

      const imageLink = document.createElement("a");
      imageLink.className = "experience-image directory-experience-image";
      imageLink.href = cityUrl;
      imageLink.setAttribute("aria-label", `${experience[1]} — ${content.name}`);
      const image = document.createElement("img");
      image.className = "directory-experience-photo";
      image.src = experiencePhotoUrl(photo);
      image.alt = photo.alt[language];
      image.loading = "lazy";
      image.decoding = "async";
      imageLink.append(image);

      const meta = document.createElement("div");
      meta.className = "experience-meta";
      meta.append(createTextElement("span", "", content.name), createTextElement("span", "", experience[0]));

      const guideLink = document.createElement("a");
      guideLink.className = "directory-guide-link";
      guideLink.href = cityUrl;
      guideLink.textContent = `${common.directoryGuide} ${content.name} ↗`;

      card.append(
        imageLink,
        meta,
        createTextElement("h3", "", experience[1]),
        createTextElement("p", "directory-experience-description", experience[2]),
      );

      card.append(guideLink);
      container.append(card);
    });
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

  ensureDestinationMapSection();
  initializeHeroSlideshow();
  const common = destinationCopy[language];
  document.title = `${content.name} — Andalucía Experience`;
  document.querySelector('meta[name="description"]').content = content.introCopy;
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
  renderCards(document.querySelector("#city-gems"), content.gems, "gem-card", language);
  renderCards(document.querySelector("#city-tips"), content.tips, "tip-card", language);
  renderDestinationMap(slug, language, common, content.name);
}

document.addEventListener("site-language-change", (event) => {
  if (document.body.dataset.destination) renderDestination(event.detail.language);
  else renderExperienceDirectory(event.detail.language);
});

if (document.body.dataset.destination) {
  renderDestination(document.documentElement.lang === "en" ? "en" : "es");
} else {
  renderExperienceDirectory(document.documentElement.lang === "en" ? "en" : "es");
}
