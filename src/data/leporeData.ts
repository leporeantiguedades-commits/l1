import comodaFrancesaImg from '../assets/images/comoda_francesa_1796409005812.jpg';
import plateriaAntiguaImg from '../assets/images/plateria_antigua_1796409005472.jpg';
import aranaMuranoImg from '../assets/images/arana_murano_1796409006415.jpg';
import ceramicaArtDecoImg from '../assets/images/ceramica_art_deco_1796409006954.jpg';

export const WHATSAPP_PHONE = '5491144905810';
export const WHATSAPP_DISPLAY = '+54 9 11 4490-5810';
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyewzjrv';
export const YOUTUBE_EMBED_URL =
  'https://www.youtube.com/embed/xLJOSqgIJOg?autoplay=0&rel=0&modestbranding=1';
export const GOOGLE_MAPS_URL =
  'https://maps.google.com/?q=Defensa+1082+San+Telmo+Buenos+Aires';

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj2E2YtR6JXPALgL98ExbU59slItf89B4dicgkhxoEFuwJCvHXBh3Jgq6MAClnjB_Q7V5geXOh7aFnJ1YGx90zsNd9ENDHj1CO2tvXnvanWvfa_HqoyK-Y8Bw0_shBGOzmUK-PcxuUUwc2iT_BtPVrmUkZzjxZP0OlHOq4M9UpPtsYcy-6w__8pguY2zBDJadClbg53GbKAYd5TTTlIBOlKVi64BwQv4ho4ybjQxLDUfPz3rG3S7SKMA',
  comodaFrancesa: comodaFrancesaImg,
  plateriaJarra: plateriaAntiguaImg,
  aranaMurano: aranaMuranoImg,
  ceramicaArtDeco: ceramicaArtDecoImg,
  pinturas:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUbjSRhUQJjKpfb7nbAiIINyvqHt-n9tLKNrXqFCp0odReGAwTqDwEjJPYVGWcP8gFk4mJVfcjLgElQF5sdKQ0hw8xETjYFquEvKsFJwzpl9fTsbRFfk8SAOXvdXzJztTd1t4iWK1g7BtbJKXUzRp4fmOfZ-dYGzghRdVdySVxvVviH6VOndPWSZvvlsISaNBorz3wLblDfI2cMepFG1CBS5EvCc381jJ3oKc__1-i',
  esculturasJoyas:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDjYcvtgkUt0ybW-MvDx7qjhzPdCP9k-ZUHXRiX9VKIG9odvHhptsrrCAhiHw_x_PWPJpdiVnHPi1RBDWRz5R2E0vSM7ydZ3pOtzpl1sM2LiETUuNz95o18ijoqP4L9CVcIrvcoQZlPbQAUHUmXHMffmR3QejGUaKteJ0NK_EmkEoPF5OwwV6V60RE2phxaWgFsVIWTx53TjX_QgpS6NTbGy7n-toGe7dQIPsdd8AjD',
  sanTelmoShowroom:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCQy9BPrb8XYjLolKagE0I3A-n3OZsuC-gILPBDLiMrjWyndZjy4D-7sTaBWJgZVXRP0XCFKKbLww6gtLJ7tmqPugoyBPj3SojsVgDxRWfkPys7_l6Sia7DKx2UKw1AYMzo4mPh2_1vlOKssCZeKTchVYnOujkSCurLEX1GbHUU5DKPb64_OgLY6ZwcXByFAmZ9NcDutbVLTrD24a2F8_ZFVNqfM5HyPmvAtQpjGp0e',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface CategoryItem {
  id: string;
  filterGroup: 'mobiliario' | 'plateria' | 'arte';
  tag: string;
  heroTag?: string;
  heroTitle?: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  valuedDetails: string[];
  appraisalTip: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'muebles',
    filterGroup: 'mobiliario',
    tag: 'Mobiliario de Época',
    heroTag: 'Mobiliario',
    heroTitle: 'Muebles Franceses',
    title: 'Muebles Antiguos',
    description:
      'Estilos Luis XV, Luis XVI, Imperio, Chippendale, Victoriano, Boulle, y piezas Art Nouveau / Art Deco. Cómodas, mesas, escritorios, aparadores y sillones franceses.',
    ctaLabel: 'Cotizar muebles',
    whatsappMessage: 'Hola, tengo Muebles Antiguos para cotizar.',
    image: IMAGES.comodaFrancesa,
    imageAlt: 'Cómoda Luis XV Francesa Antigua con ormolú y marquetería',
    valuedDetails: [
      'Cómodas bombé, petit meubles, vitrinas y secretaires franceses',
      'Juegos de comedor completos, bibliotecas y escritorios ministros',
      'Maderas nobles: nogal, caoba, roble, palo de rosa y marquetería',
      'Herrajes en bronce cincelado al mercurio (ormolú) y tapas de mármol',
    ],
    appraisalTip:
      'Envíe una foto general del mueble y un plano cercano de sus herrajes o marquetería. Retiramos con flete y peones sin cargo.',
  },
  {
    id: 'plateria',
    filterGroup: 'plateria',
    tag: 'Platería Fina',
    heroTag: 'Platería',
    heroTitle: 'Jarras & Juegos de Té',
    title: 'Platería Criolla y Europea',
    description:
      'Juegos de té y café, candelabros, centros de mesa, jarras cinceladas, cubiertería en plata 900 y 925, platería colonial y piezas Christofle.',
    ctaLabel: 'Cotizar platería',
    whatsappMessage: 'Hola, tengo piezas de Platería para cotizar.',
    image: IMAGES.plateriaJarra,
    imageAlt: 'Jarra de platería antigua cincelada con motivos florales',
    valuedDetails: [
      'Juegos de té, café y bandejas en plata sellada 800, 900 y 925',
      'Platería criolla: mates, bombillas, facones, rastras y recados',
      'Cubiertería completa en estuches (Christofle, Puiforcat, Reed & Barton)',
      'Candelabros, samovares, centros de mesa y soperas cinceladas',
    ],
    appraisalTip:
      'Si la pieza posee punzones o sellos en la base, tome una foto bien iluminada para identificar título, platero y época al instante.',
  },
  {
    id: 'iluminacion',
    filterGroup: 'mobiliario',
    tag: 'Luminarias',
    heroTag: 'Iluminación',
    heroTitle: 'Arañas de Murano',
    title: 'Iluminación Antigua',
    description:
      'Arañas de cristal de Murano, Venini, bronce macizo, caireles de cristal Baccarat, lámparas de pie francesas y apliques de pared de época.',
    ctaLabel: 'Cotizar arañas',
    whatsappMessage: 'Hola, tengo Arañas o Lámparas antiguas para cotizar.',
    image: IMAGES.aranaMurano,
    imageAlt: 'Araña de cristal murano de Toni Zuccheri Venini',
    valuedDetails: [
      'Arañas italianas de cristal de Murano, Venini, Seguso y Barovier & Toso',
      'Arañas francesas Imperio, María Teresa y de caireles Baccarat',
      'Luminarias de bronce fundido, tulipas opalinas y lámparas Gallé / Daum',
      'Apliques de pared, faroles y veladores antiguos en funcionamiento o para restaurar',
    ],
    appraisalTip:
      'Nuestro equipo se encarga del descuelgue técnico y embalaje seguro de arañas delicadas en techos altos sin costo adicional.',
  },
  {
    id: 'art-deco',
    filterGroup: 'arte',
    tag: 'Art Deco',
    heroTag: 'Colección',
    heroTitle: 'Art Deco & Objetos',
    title: 'Art Deco & Cerámicas',
    description:
      'Jarrones, piezas de porcelana de Sèvres, Meissen, Rosenthal, objetos vitrina de época y cerámicas firmadas de autor.',
    ctaLabel: 'Cotizar Art Deco',
    whatsappMessage: 'Hola, tengo objetos Art Deco o porcelanas para cotizar.',
    image: IMAGES.ceramicaArtDeco,
    imageAlt: 'Jarrón Art Deco esmaltado con figuras mitológicas',
    valuedDetails: [
      'Porcelanas europeas de Sèvres, Meissen, Royal Copenhagen, Herend y Limoges',
      'Cristalería firmada: René Lalique, Baccarat, Saint-Louis, Gallé y Daum Nancy',
      'Vajilla de colección completa, jarrones y centros Art Deco',
      'Cajas esmaltadas, marfiles antiguos, abanicos y objetos de vitrina',
    ],
    appraisalTip:
      'Fotografíe la pieza de frente y también la marca o firma en la base para confirmar manufactura y período.',
  },
  {
    id: 'pinturas',
    filterGroup: 'arte',
    tag: 'Bellas Artes',
    title: 'Pinturas Argentinas y Europeas',
    description:
      'Óleos, acuarelas y témperas de maestros argentinos clásicos, escuelas italianas, francesas y españolas. Cuadros firmados, paisajes, naturalezas muertas y marinas.',
    ctaLabel: 'Cotizar pinturas',
    whatsappMessage: 'Hola, tengo Pinturas o Cuadros para tasar.',
    image: IMAGES.pinturas,
    imageAlt:
      'Pintura al óleo clásica europea y argentina con marco dorado tallado en galería',
    valuedDetails: [
      'Maestros argentinos: Quinquela Martín, Berni, Soldi, Fader, Castagnino, Spilimbergo',
      'Escuelas europeas del siglo XIX y XX (italiana, francesa, española)',
      'Óleos sobre tela, tabla o cartón, pasteles, acuarelas y grabados numerados',
      'Cuadros con marcos dorados a la hoja y documentación de galería',
    ],
    appraisalTip:
      'Incluya una foto frontal sin reflejos, un detalle de la firma del artista y una foto del dorso de la tela o bastidor.',
  },
  {
    id: 'esculturas',
    filterGroup: 'plateria',
    tag: 'Esculturas & Joyas',
    title: 'Esculturas & Joyas Antiguas',
    description:
      'Esculturas en bronce con pátina original, mármol de Carrara y alabastro. Compramos alhajas, relojes de bolsillo y pulsera, oro y piedras preciosas.',
    ctaLabel: 'Cotizar esculturas y joyas',
    whatsappMessage: 'Hola, tengo Esculturas o Joyas antiguas para cotizar.',
    image: IMAGES.esculturasJoyas,
    imageAlt:
      'Escultura clásica europea en bronce y mármol junto a anillos de oro antiguos con esmeraldas',
    valuedDetails: [
      'Bronces europeos con sello de fundición, mármoles de Carrara y crisoelefantinas',
      'Relojes suizos de bolsillo y pulsera (Patek Philippe, Rolex, Omega, Longines, Vacheron)',
      'Alhajas antiguas Art Nouveau y Art Deco en oro 18k y platino',
      'Brillantes, esmeraldas, zafiros, rubíes y monedas antiguas de oro',
    ],
    appraisalTip:
      'Realizamos tasación reservada en nuestro local de San Telmo o en su domicilio con total discreción y pago inmediato.',
  },
];

export const HERO_TRUST_BADGES = [
  {icon: 'payments', label: '100% Efectivo'},
  {icon: 'local_shipping', label: 'Flete sin Cargo'},
  {icon: 'flash_on', label: 'Tasación Rápida'},
  {icon: 'storefront', label: 'San Telmo Real'},
];

export const VALUE_PILLARS = [
  {
    icon: 'search_insights',
    title: 'Tasación en el Acto',
    description:
      'Envíe fotos por WhatsApp o solicite una visita técnica a su hogar. Brindamos asesoramiento honesto respaldado por décadas de oficio en San Telmo.',
    footerLabel: 'Respuesta inmediata',
    accentBg: 'bg-surface-cream text-antique-gold-dark',
  },
  {
    icon: 'payments',
    title: 'Pago 100% Efectivo',
    description:
      'Abonamos la totalidad del valor acordado en el momento exacto de retirar las piezas. Sin intermediarios, sin cheques demorados ni comisiones ocultas.',
    footerLabel: 'Moneda a convenir',
    accentBg: 'bg-secondary-container text-secondary',
  },
  {
    icon: 'local_shipping',
    title: 'Fletes y Peones Sin Cargo',
    description:
      'No traslade muebles pesados ni frágiles arañas. Nuestro equipo especializado retira en casas, quintas o departamentos por escalera/ascensor sin costo.',
    footerLabel: 'CABA y GBA',
    accentBg: 'bg-surface-cream text-antique-gold-dark',
  },
  {
    icon: 'price_check',
    title: 'Superamos Ofertas',
    description:
      '¿Recibió presupuestos de otros anticuarios o casas de subasta? Consúltenos antes de cerrar; valoramos la auténtica calidad de sus objetos.',
    footerLabel: 'Mejor cotización',
    accentBg: 'bg-secondary-container text-secondary',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    icon: 'photo_camera',
    iconColor: 'text-navy-deep',
    title: 'Tome fotos con su celular',
    description:
      'Fotografíe de manera simple los muebles, vajilla, platería, cuadros u objetos de colección. Si tienen firmas o sellos visibles, incluya un primer plano.',
  },
  {
    number: '02',
    icon: 'send',
    iconColor: 'text-whatsapp-deep',
    title: 'Envíelas por WhatsApp',
    description:
      'Escríbanos al +54 9 11 4490-5810 indicando barrio de residencia y si precisa retiro urgente o tasación de lote por sucesión.',
  },
  {
    number: '03',
    icon: 'handshake',
    iconColor: 'text-antique-gold-dark',
    title: 'Cotización y Pago en Mano',
    description:
      'Coordinamos la visita. Si la oferta le satisface, abonamos en efectivo en el acto y retiramos todo con nuestros fletes y peones a cargo.',
  },
];

export const CRAFT_PILLARS = [
  {
    icon: 'storefront',
    accentBg: 'bg-surface-cream text-antique-gold-dark',
    title: 'Visítenos en el corazón de San Telmo',
    description:
      'Nuestro local sobre Defensa 1082 le permite una evaluación presencial, cómoda y directa sin intermediarios, con estacionamiento accesible en la zona.',
  },
  {
    icon: 'visibility',
    accentBg: 'bg-secondary-container text-secondary',
    title: 'Transparencia Total en Cada Tasación',
    description:
      'Tasamos frente al cliente, analizando orígenes, marcas, épocas y estado de conservación para brindar la cotización más alta del mercado en efectivo.',
  },
  {
    icon: 'history_edu',
    accentBg: 'bg-surface-cream text-antique-gold-dark',
    title: 'Atención personalizada y décadas de oficio',
    description:
      'Resolvemos desde piezas sueltas de platería o pintura hasta sucesiones y herencias patrimoniales completas con estricta reserva y seriedad.',
  },
];

export const PROPERTY_TYPES = [
  'Casa',
  'Depto 1 a 5 Piso',
  'Depto 5 a 10 Piso',
  'Depto 10 a 15 Piso',
  'Local Comercial',
  'Oficina',
] as const;

export type LegalModalKey = 'terminos' | 'privacidad' | 'protocolo';

export const LEGAL_MODAL_CONTENT: Record<
  LegalModalKey,
  {title: string; subtitle: string; sections: {heading: string; body: string}[]}
> = {
  terminos: {
    title: 'Términos y Condiciones',
    subtitle: 'Lepore Antigüedades · Defensa 1082, San Telmo',
    sections: [
      {
        heading: 'Alcance de las tasaciones',
        body: 'Las cotizaciones preliminares enviadas por WhatsApp o formulario web son orientativas y se confirman tras la inspección física presencial de la pieza, su estado de conservación, autenticidad y marcas de origen.',
      },
      {
        heading: 'Condiciones de compra y pago',
        body: 'Todas las operaciones acordadas se abonan al 100% en efectivo en el acto, previo al retiro de los objetos del domicilio o al momento de concretar la venta en nuestra galería de San Telmo.',
      },
      {
        heading: 'Logística de retiro',
        body: 'El servicio de flete y peones especializados en CABA y Gran Buenos Aires es sin cargo para el vendedor una vez acordada la compra de las piezas o de la sucesión.',
      },
    ],
  },
  privacidad: {
    title: 'Política de Privacidad',
    subtitle: 'Confidencialidad y resguardo de datos patrimoniales',
    sections: [
      {
        heading: 'Uso exclusivo para tasación',
        body: 'Los datos personales (nombre, teléfono, correo electrónico, localidad e imágenes enviadas) se utilizan exclusivamente para coordinar su tasación y logística de retiro.',
      },
      {
        heading: 'Discreción en domicilios y sucesiones',
        body: 'Nunca compartimos direcciones ni inventarios familiares con terceros. Las visitas domiciliarias se coordinan con reserva horaria y vehículos identificados únicamente cuando el cliente lo solicita.',
      },
    ],
  },
  protocolo: {
    title: 'Protocolo de Tasación',
    subtitle: 'Metodología de evaluación en 3 instancias',
    sections: [
      {
        heading: '1. Relevamiento visual inicial',
        body: 'Analizamos fotografías de frente, perfil, detalles constructivos, firmas pictóricas o punzones de platería para brindarle un rango estimado en menos de 2 horas.',
      },
      {
        heading: '2. Inspección técnica presencial',
        body: 'Nuestros tasadores evalúan maderas, herrajes, pátinas, pureza de metales y documentación de procedencia frente al propietario en domicilio o en Defensa 1082.',
      },
      {
        heading: '3. Oferta firme y retiro inmediato',
        body: 'Presentamos una oferta directa sin comisiones de subasta. De aceptarse, efectuamos el pago en el acto y coordinamos el retiro inmediato o programado con nuestro propio personal.',
      },
    ],
  },
};
