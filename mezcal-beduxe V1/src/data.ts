import { Variety, HistorySlide, ProcessStep } from './types';

export const HISTORY_SLIDES: HistorySlide[] = [
  {
    image: "/src/assets/images/horno_tierra_hero_1780951205260.png",
    label: "El Fuego Sagrado",
    title: "Horno de Tierra",
    spec: "Cocido lento bajo tierra por 3 a 5 días con piedra volcánica y leña de encino sutilmente ahumada.",
    quote: "\"El calor de la tierra adormece al maguey para despertar sus mieles más profundas.\""
  },
  {
    image: "/src/assets/images/mezcaleros_team_1780951229416.png",
    label: "La Cofradía Beduxe",
    title: "Nuestra Gente",
    spec: "Cinco guardianes y maestros artesanos preservando la tradición milenaria zapoteca de San Lorenzo.",
    quote: "\"El mezcal une a nuestra comunidad y custodia el latido histórico de nuestro pueblo.\""
  },
  {
    image: "/src/assets/images/tahona_molienda_1780951248242.png",
    label: "Molienda Ancestral",
    title: "La Tahona de Piedra",
    spec: "Triturado tradicional con una colosal rueda extraída de canteras locales, tirada por caballo en nuestro palenque.",
    quote: "\"Cada revolución de la piedra extrae el alma fibrosa del maguey silvestre maduro.\""
  },
  {
    image: "/src/assets/images/alambique_cobre_1780951264726.png",
    label: "Destilación Ritual",
    title: "Alambique de Cobre",
    spec: "Doble destilación al fuego directo de leña seleccionada, cuidando rigurosamente que cada lote sea una obra de arte.",
    quote: "\"El mezcal brota purificado en el hilillo de plata del alambique de cobre ancestral.\""
  },
  {
    image: "/src/assets/images/jicara_mezcal_1780951280863.png",
    label: "Tradición Líquida",
    title: "La Jícara Ancestral",
    spec: "Servido ritualmente en copas de jícara natural de coco para exaltar su perlado constante y notas frutales.",
    quote: "\"La jícara no solo sostiene el líquido; respira el perfume natural del maguey silvestre.\""
  }
];

export const VARIETIES: Variety[] = [
  {
    id: 'espadin',
    name: 'Varietal Espadin',
    scientificName: 'Agave Angustifolia Haw (Espadín)',
    type: 'Artesanal Joven',
    alcVolume: '45% Alc. Vol.',
    color: 'Cristalino y brillante. Al servirlo, revela una firma térmica perfecta con la formación de perlas sutiles, símbolo de una destilación pura y honesta.',
    aroma: 'Libre de humos invasivos. Predominan las notas de tierra húmeda, toques cítricos vibrantes y el inconfundible aroma del agave dulce recién salido de nuestro horno de piedra cónica.',
    taste: 'Entrada amigable pero con carácter. Resalta la mineralidad del cobre de nuestros alambiques, el perfil herbáceo del agave Espadín y un final largo, cálido y sedoso que acaricia la garganta.',
    smokeIntensity: 2,
    sweetnessIntensity: 4,
    herbalIntensity: 4,
    fruitIntensity: 3,
    earthyIntensity: 4,
    masterMezcalero: 'Hermenegildo Rodríguez',
    origin: 'San Lorenzo Jilotepequillo, Yautepec, Oaxaca',
    pairing: 'Naranjas jugosas con sal de gusano oaxaqueña, tlayudas de tasajo, mole tradicional.',
    accentColor: '#48533C', // Verde Agave
    bgColor: 'bg-emerald-950/20',
    description: 'BEDUXE es nuestra expresión esencial, un tributo líquido a la resiliencia de la Sierra Sur. Elaborado de forma artesanal en San Lorenzo Jilotepequillo, este destilado representa el legado de cuatro generaciones, guiado por la maestría del Maestro Mezcalero Hermenegildo Rodríguez. Un mezcal que no se acelera, se respeta; diseñado tanto para tomarse derecho con calma, como para elevar la alta mixología.',
    quote: '"El Espadin representa la paciencia de la tierra, la nobleza del suelo y la herencia de generaciones."'
  },
  {
    id: 'espadilla',
    name: 'Varietal Espadilla',
    scientificName: 'Agave Rhodacantha',
    type: 'Cosecha Tradicional',
    alcVolume: '45% Alc. Vol.',
    color: 'Cristalino y brillante. Al servirlo, revela una firma térmica perfecta con la formación de perlas sutiles, símbolo de una destilación pura y honesta.',
    aroma: 'Libre de humos invasivos. Predominan las notas de tierra húmeda, toques cítricos vibrantes y el inconfundible aroma del agave dulce recién salido de nuestro horno de piedra cónica.',
    taste: 'Entrada amigable pero con carácter. Resalta la mineralidad del cobre de nuestros alambiques, el perfil herbáceo del agave Espadín y un final largo, cálido y sedoso que acaricia la garganta.',
    smokeIntensity: 2,
    sweetnessIntensity: 3,
    herbalIntensity: 5,
    fruitIntensity: 2,
    earthyIntensity: 4,
    masterMezcalero: 'Hermenegildo Rodríguez',
    origin: 'San Lorenzo Jilotepequillo, Yautepec, Oaxaca',
    pairing: 'Postres cítricos, mariscos con pimienta, quesos de cabra curados.',
    accentColor: '#945912', // Oro viejo
    bgColor: 'bg-orange-950/20',
    description: 'BEDUXE es nuestra expresión esencial, un tributo líquido a la resiliencia de la Sierra Sur. Elaborado de forma artesanal en San Lorenzo Jilotepequillo, este destilado representa el legado de cuatro generaciones, guiado por la maestría del Maestro Mezcalero Hermenegildo Rodríguez. Un mezcal que no se acelera, se respeta; diseñado tanto para tomarse derecho con calma, como para elevar la alta mixología.',
    quote: '"Cada gota de Espadilla refleja la tenacidad ancestral y la sabiduría silvestre del cerro."'
  },
  {
    id: 'tobala',
    name: 'Varietal Tobala',
    scientificName: 'Agave Potatorum',
    type: 'Cosecha Silvestre',
    alcVolume: '46% Alc. Vol.',
    color: 'Cristalino y brillante. Al servirlo, revela una firma térmica perfecta con la formación de perlas sutiles, símbolo de una destilación pura y honesta.',
    aroma: 'Libre de humos invasivos. Predominan las notas de tierra húmeda, toques cítricos vibrantes y el inconfundible aroma del agave dulce recién salido de nuestro horno de piedra cónica.',
    taste: 'Entrada amigable pero con carácter. Resalta la mineralidad del cobre de nuestros alambiques, el perfil herbáceo del agave Espadín y un final largo, cálido y sedoso que acaricia la garganta.',
    smokeIntensity: 2,
    sweetnessIntensity: 5,
    herbalIntensity: 3,
    fruitIntensity: 4,
    earthyIntensity: 5,
    masterMezcalero: 'Hermenegildo Rodríguez',
    origin: 'San Lorenzo Jilotepequillo, Yautepec, Oaxaca',
    pairing: 'Chocolate oaxaqueño amargo con sal de gusano, frutas tropicales, carnes asadas.',
    accentColor: '#7F341E', // Terracota
    bgColor: 'bg-amber-950/20',
    description: 'BEDUXE es nuestra expresión esencial, un tributo líquido a la resiliencia de la Sierra Sur. Elaborado de forma artesanal en San Lorenzo Jilotepequillo, este destilado representa el legado de cuatro generaciones, guiado por la maestría del Maestro Mezcalero Hermenegildo Rodríguez. Un mezcal que no se acelera, se respeta; diseñado tanto para tomarse derecho con calma, como para elevar la alta mixología.',
    quote: '"El místico Tobala capta el aroma oculto del roble y la mímica pura del cañón silvestre."'
  },
  {
    id: 'chuparrosas',
    name: 'Varietal Chupaarrosas',
    scientificName: 'Agave Silvestre Salvaje Joven',
    type: 'Reliquia Silvestre',
    alcVolume: '47% Alc. Vol.',
    color: 'Cristalino y brillante. Al servirlo, revela una firma térmica perfecta con la formación de perlas sutiles, símbolo de una destilación pura y honesta.',
    aroma: 'Libre de humos invasivos. Predominan las notas de tierra húmeda, toques cítricos vibrantes y el inconfundible aroma del agave dulce recién salido de nuestro horno de piedra cónica.',
    taste: 'Entrada amigable pero con carácter. Resalta la mineralidad del cobre de nuestros alambiques, el perfil herbáceo del agave Espadín y un final largo, cálido y sedoso que acaricia la garganta.',
    smokeIntensity: 3,
    sweetnessIntensity: 4,
    herbalIntensity: 4,
    fruitIntensity: 5,
    earthyIntensity: 3,
    masterMezcalero: 'Hermenegildo Rodríguez',
    origin: 'San Lorenzo Jilotepequillo, Yautepec, Oaxaca',
    pairing: 'Carpaccios cítricos, carnes ahumadas delicadas, sales rituales.',
    accentColor: '#8B6B1E', // Ocre/Tierra
    bgColor: 'bg-yellow-950/20',
    description: 'BEDUXE es nuestra expresión esencial, un tributo líquido a la resiliencia de la Sierra Sur. Elaborado de forma artesanal en San Lorenzo Jilotepequillo, este destilado representa el legado de cuatro generaciones, guiado por la maestría del Maestro Mezcalero Hermenegildo Rodríguez. Un mezcal que no se acelera, se respeta; diseñado tanto para tomarse derecho con calma, como para elevar la alta mixología.',
    quote: '"El silvestre Chupaarrosas resguarda los secretos de la biodiversidad que florece en la sierra."'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Cosecha y Jima',
    description: 'Selección meticulosa de agaves maduros. El Maestro Mezcalero corta las pencas usando la coa tradicional de metal para develar el corazón sagrado: la piña.',
    curiosity: 'Un agave madura entre 8 y 15 años bajo el sol oaxaqueño para concentrar sus complejos azúcares.'
  },
  {
    number: '02',
    title: 'Cocción Lenta',
    description: 'Las piñas se hornean bajo tierra durante tres a cinco días en un horno de piedra volcánica rústica alimentado con leña de encino local, dotándolo de su firma ahumada.',
    curiosity: 'El calor absorbe las resinas minerales de las piedras volcánicas, caramelizando suavemente las fibras.'
  },
  {
    number: '03',
    title: 'Molienda en Tahona',
    description: 'Las piñas cocidas se trituran de forma ancestral en una tahona: un molino circular con una rueda gigante de piedra maciza, arrastrada lentamente por caballos.',
    curiosity: 'Este método lento y rústico evita que se caliente el material y preserva los aromas frutales florales primarios.'
  },
  {
    number: '04',
    title: 'Destilación de Cobre',
    description: 'Los mostos fermentados naturalmente en tinas de madera se someten a una refinada doble destilación artesanal en un alambique de cobre tradicional alimentado con fuego de leña directos.',
    curiosity: 'El agua cristalina utilizada en la destilación proviene de los manantiales puros de la sierra alta de Oaxaca.'
  }
];
