import { Currency, CurrencyRate, Language } from '../types';

export const CURRENCIES: Record<Currency, CurrencyRate> = {
  EUR: { code: 'EUR', symbol: '€', rate: 1.0, decimals: 2 },
  USD: { code: 'USD', symbol: '$', rate: 1.08, decimals: 2 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.85, decimals: 2 },
  JPY: { code: 'JPY', symbol: '¥', rate: 162.5, decimals: 0 },
};

export function formatPrice(priceEur: number, currency: Currency): string {
  const info = CURRENCIES[currency];
  const converted = priceEur * info.rate;
  if (info.decimals === 0) {
    return `${info.symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${info.symbol}${converted.toFixed(info.decimals)}`;
}

export const TRANSLATIONS: Record<
  Language,
  {
    brandName: string;
    slogan: string;
    nav: {
      home: string;
      products: string;
      tracking: string;
      about: string;
      contact: string;
      blog: string;
    };
    hero: {
      announcement: string;
      kicker: string;
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      ctaContact: string;
      licenseBadge: string;
      shippingBadge: string;
      catalogLink: string;
    };
    featured: {
      kicker: string;
      title: string;
      subtitle: string;
      viewCatalog: string;
    };
    catalog: {
      kicker: string;
      title: string;
      subtitle: string;
      allCategories: string;
      allAnime: string;
      animeFilter: string;
      sortBy: string;
      sortFeatured: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      sortNewest: string;
      inStockOnly: string;
      clearFilters: string;
      itemsCount: string;
      noResults: string;
      noResultsDesc: string;
      buyNow: string;
      addToCart: string;
      viewProduct: string;
      requestInfo: string;
      priceOnRequest: string;
      statusInStock: string;
      statusOnRequest: string;
      statusPending: string;
      newBadge: string;
      featuredBadge: string;
    };
    collectionsSection: {
      kicker: string;
      title: string;
      subtitle: string;
      explore: string;
    };
    productModal: {
      refLabel: string;
      skuLabel: string;
      materials: string;
      dimensions: string;
      weight: string;
      origin: string;
      license: string;
      availability: string;
      selectVariant: string;
      quantity: string;
      addedToCart: string;
      viewInCart: string;
      shippingNote: string;
    };
    aboutSection: {
      kicker: string;
      title: string;
      subtitle: string;
      storyP1: string;
      storyP2: string;
      storyP3: string;
      storyP4: string;
      storyP5: string;
      mvvTitle: string;
      missionTitle: string;
      missionDesc: string;
      visionTitle: string;
      visionDesc: string;
      valuesTitle: string;
      valuesDesc: string;
      roadmapTitle: string;
      roadmapSteps: { phase: string; title: string; desc: string }[];
      ctaCatalog: string;
      ctaContact: string;
    };
    blogSection: {
      kicker: string;
      title: string;
      subtitle: string;
      readArticle: string;
    };
    contactSection: {
      kicker: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      phoneLabel: string;
      addressLabel: string;
      addressPlaceholder: string;
      formTitle: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      send: string;
      formNotConnectedTitle: string;
      formNotConnectedDesc: string;
      openMailClient: string;
      shippingTitle: string;
      shippingNotice: string;
    };
    cart: {
      title: string;
      empty: string;
      emptyCta: string;
      subtotal: string;
      shippingEstimate: string;
      freeShippingAt: string;
      freeShippingQualified: string;
      checkout: string;
      checkoutNotice: string;
    };
    wishlist: {
      title: string;
      empty: string;
      explore: string;
    };
    footer: {
      description: string;
      categories: string;
      explore: string;
      legalTitle: string;
      contactTitle: string;
      legalNotice: string;
      privacy: string;
      cookies: string;
      terms: string;
      shippingReturns: string;
      legalPreparedNote: string;
      educationalDisclaimer: string;
    };
  }
> = {
  ca: {
    brandName: 'AMAI ATELIER',
    slogan: 'El teu univers anime, a un clic de casa.',
    nav: {
      home: 'Inici',
      products: 'Productes',
      tracking: 'Seguiment de comandes',
      about: 'Qui som',
      contact: 'Contacte',
      blog: 'Blog',
    },
    hero: {
      announcement:
        'AMAI ATELIER · Marxandatge anime i kawaii amb llicència oficial · Enviaments a Espanya i Europa',
      kicker: 'Botiga oficial de marxandatge anime i kawaii',
      title: 'El teu univers anime, a un clic de casa.',
      subtitle:
        'AMAI ATELIER és una botiga en línia especialitzada en marxandatge anime i productes kawaii originals, amb llicència i procedents de proveïdors oficials i distribuïdors autoritzats per a col·leccionistes amb vocació internacional.',
      ctaPrimary: 'Descobreix els productes',
      ctaSecondary: 'Veure novetats',
      ctaContact: 'Contactar amb nosaltres',
      licenseBadge: 'Productes originals amb llicència oficial',
      shippingBadge: 'Primera fase a Espanya i Europa · Vocació internacional',
      catalogLink: 'Accés directe al catàleg',
    },
    featured: {
      kicker: 'Selecció destacada i novetats',
      title: 'Productes Destacats',
      subtitle:
        'Una selecció de clauers acrílics, peluixos, mini figures, cartells i tasses oficials sobre fons blanc net.',
      viewCatalog: 'Descobrir tot el catàleg',
    },
    catalog: {
      kicker: 'Catàleg comercial',
      title: 'Catàleg de Productes',
      subtitle:
        'Explora totes les nostres categories amb referència interna, SKU, materials, mides i informació transparent de disponibilitat.',
      allCategories: 'Totes les categories',
      allAnime: 'Tots els animes',
      animeFilter: 'Anime',
      sortBy: 'Ordenar',
      sortFeatured: 'Destacats primer',
      sortPriceAsc: 'Preu: menor a major',
      sortPriceDesc: 'Preu: major a menor',
      sortNewest: 'Novetats recents',
      inStockOnly: 'Només disponibles',
      clearFilters: 'Reiniciar filtres',
      itemsCount: 'productes',
      noResults: 'Cap producte coincideix amb aquests filtres',
      noResultsDesc: 'Prova de reiniciar els filtres per veure tot el catàleg disponible.',
      buyNow: 'Comprar ara',
      addToCart: 'Afegir al carret',
      viewProduct: 'Consultar producte',
      requestInfo: 'Sol·licitar informació',
      priceOnRequest: 'Preu a consultar',
      statusInStock: 'Disponible',
      statusOnRequest: 'Sota comanda / Consultar',
      statusPending: 'Pendent de reposició',
      newBadge: 'Novetat',
      featuredBadge: 'Destacat',
    },
    collectionsSection: {
      kicker: 'Explorar col·leccions',
      title: 'Col·leccions per Anime',
      subtitle:
        'Filtra directament el catàleg per la teva sèrie o univers anime preferit.',
      explore: 'Explorar col·lecció',
    },
    productModal: {
      refLabel: 'Referència interna',
      skuLabel: 'Codi SKU',
      materials: 'Material',
      dimensions: 'Mides aprox.',
      weight: 'Pes aprox.',
      origin: 'Proveïdor',
      license: 'Llicència',
      availability: 'Disponibilitat',
      selectVariant: 'Variant / Personatge',
      quantity: 'Quantitat',
      addedToCart: 'Afegit al carret',
      viewInCart: 'Anar al carret',
      shippingNote:
        'Enviaments a Espanya i Europa en la primera fase comercial, amb ampliació progressiva a mercats internacionals.',
    },
    aboutSection: {
      kicker: 'Història de l’empresa',
      title: 'Qui som — AMAI ATELIER',
      subtitle: 'Passió pel col·leccionisme anime, transparència i llicències legítimes.',
      storyP1:
        'AMAI ATELIER neix amb la il·lusió d’oferir un catàleg cuidat d’articles anime i kawaii, fàcils de trobar i presentats en una web neta i lluminosa que respecta els colors de la nostra marca.',
      storyP2:
        'Treballem exclusivament amb proveïdors oficials i distribuïdors autoritzats per oferir productes originals i amb llicències legítimes.',
      storyP3:
        'Entre les marques i llicències de referència es troben Good Smile Company, Banpresto, Studio Ghibli i The Pokémon Company, sempre respectant els drets de propietat intel·lectual i les autoritzacions corresponents.',
      storyP4:
        'El nostre model de creixement comença amb un catàleg especialitzat en clauers, peluixos petits, mini figures, cartells, adhesius, pins i roba bàsica.',
      storyP5:
        'La primera fase comercial se centra a Espanya i Europa, abans d’ampliar progressivament les nostres rutes logístiques i arribar a nous mercats internacionals.',
      mvvTitle: 'Missió, Visió i Valors',
      missionTitle: 'Missió',
      missionDesc:
        'Apropar marxandatge anime i kawaii oficial als aficionats i col·leccionistes amb una experiència de compra clara, segura i honesta.',
      visionTitle: 'Visió',
      visionDesc:
        'Consolidar-nos com una botiga en línia de referència a Espanya i Europa, preparada per créixer progressivament cap a nous mercats internacionals.',
      valuesTitle: 'Valors',
      valuesDesc:
        'Autenticitat, respecte per la propietat intel·lectual, cura en la presentació dels productes i atenció propera al client.',
      roadmapTitle: 'Fases d’expansió comercial',
      roadmapSteps: [
        {
          phase: 'Fase 1 · Actual',
          title: 'Espanya',
          desc: 'Llançament del catàleg especialitzat amb atenció en català, castellà i anglès i enviaments clars.',
        },
        {
          phase: 'Fase 2 · Expansió',
          title: 'Unió Europea',
          desc: 'Consolidació d’enviaments europeus amb seguiment i ampliació de novetats oficials.',
        },
        {
          phase: 'Fase 3 · Internacional',
          title: 'Nous mercats',
          desc: 'Obertura progressiva de rutes logístiques internacionals segons demanda.',
        },
      ],
      ctaCatalog: 'Descobrir catàleg',
      ctaContact: 'Contactar amb nosaltres',
    },
    blogSection: {
      kicker: 'Actualitat anime i guies',
      title: 'Blog d’AMAI ATELIER',
      subtitle:
        'Novetats de marxandatge, recomanacions per a col·leccionistes, tendències kawaii i consells per triar figures i peluixos originals.',
      readArticle: 'Llegir article',
    },
    contactSection: {
      kicker: 'Atenció al client',
      title: 'Contacte i Dades de l’Empresa',
      subtitle:
        'Necessites informació sobre un producte, un SKU concret o les condicions d’enviament? Som aquí per ajudar-te.',
      emailLabel: 'Correu electrònic',
      phoneLabel: 'Telèfon',
      addressLabel: 'Adreça física de la botiga',
      addressPlaceholder:
        'Pendent de definició (espai preparat per introduir l’adreça oficial de la botiga).',
      formTitle: 'Envia’ns la teva consulta',
      name: 'Nom',
      email: 'Correu electrònic',
      subject: 'Assumpte',
      message: 'Missatge',
      send: 'Enviar missatge',
      formNotConnectedTitle: 'Sistema de formulari preparat (no connectat a servidor de correu)',
      formNotConnectedDesc:
        'Aquest formulari encara no està connectat a un servidor d’enviament automàtic de correus, per la qual cosa el missatge no s’ha enviat automàticament. Pots enviar la consulta directament des del teu gestor de correu o trucar al +9462712372.',
      openMailClient: 'Obrir correu cap a hola@amaiatelier.edu',
      shippingTitle: 'Informació d’enviaments i devolucions',
      shippingNotice:
        'Primera fase centrada a Espanya i Europa, amb ampliació internacional progressiva. Devolucions en 14 dies per a articles sense obrir en el seu embalatge original.',
    },
    cart: {
      title: 'El teu Carret',
      empty: 'El carret és buit.',
      emptyCta: 'Descobreix els productes',
      subtotal: 'Subtotal',
      shippingEstimate: 'Enviament',
      freeShippingAt: 'Afegeix {amount} més per a enviament gratuït a Espanya',
      freeShippingQualified: 'Enviament gratuït a Espanya desbloquejat',
      checkout: 'Finalitzar comanda',
      checkoutNotice:
        'La passarel·la de pagament encara no està connectada. Pots utilitzar el carret per preparar la teva selecció o contactar amb nosaltres a hola@amaiatelier.edu.',
    },
    wishlist: {
      title: 'Els teus Favorits',
      empty: 'Encara no has desat cap producte als favorits.',
      explore: 'Descobreix els productes',
    },
    footer: {
      description:
        'Botiga en línia especialitzada en marxandatge anime i productes kawaii originals amb llicència oficial.',
      categories: 'Categories',
      explore: 'Navegació',
      legalTitle: 'Informació Legal',
      contactTitle: 'Contacte',
      legalNotice: 'Avís legal',
      privacy: 'Política de privadesa',
      cookies: 'Política de galetes',
      terms: 'Condicions generals de compra',
      shippingReturns: 'Política d’enviaments i devolucions',
      legalPreparedNote:
        'Aquest apartat legal està preparat visualment i pendent d’incorporar el text jurídic definitiu abans de l’obertura comercial real.',
      educationalDisclaimer:
        'AVÍS: Aquesta pàgina web és un projecte fictici dedicat exclusivament a l’entorn educatiu. No és una botiga real ni processa pagaments.',
    },
  },
  es: {
    brandName: 'AMAI ATELIER',
    slogan: 'Tu universo anime, a un clic de casa.',
    nav: {
      home: 'Inicio',
      products: 'Productos',
      tracking: 'Seguimiento de pedidos',
      about: 'Quiénes somos',
      contact: 'Contacto',
      blog: 'Blog',
    },
    hero: {
      announcement:
        'AMAI ATELIER · Merchandising anime y kawaii con licencia oficial · Envíos en España y Europa',
      kicker: 'Tienda oficial de merchandising anime y kawaii',
      title: 'Tu universo anime, a un clic de casa.',
      subtitle:
        'AMAI ATELIER es una tienda online especializada en merchandising anime y productos kawaii originales, con licencia y procedentes de proveedores oficiales y distribuidores autorizados para coleccionistas con vocación internacional.',
      ctaPrimary: 'Descubre los productos',
      ctaSecondary: 'Ver novedades',
      ctaContact: 'Contactar con nosotros',
      licenseBadge: 'Productos originales con licencia oficial',
      shippingBadge: 'Primera fase en España y Europa · Vocación internacional',
      catalogLink: 'Acceso directo al catálogo',
    },
    featured: {
      kicker: 'Selección destacada y novedades',
      title: 'Productos Destacados',
      subtitle:
        'Una selección de llaveros acrílicos, peluches, mini figuras, carteles y tazas oficiales sobre fondo blanco limpio.',
      viewCatalog: 'Descubrir todo el catálogo',
    },
    catalog: {
      kicker: 'Catálogo comercial',
      title: 'Catálogo de Productos',
      subtitle:
        'Explora todas nuestras categorías con referencia interna, SKU, materiales, medidas e información transparente de disponibilidad.',
      allCategories: 'Todas las categorías',
      allAnime: 'Todos los animes',
      animeFilter: 'Anime',
      sortBy: 'Ordenar',
      sortFeatured: 'Destacados primero',
      sortPriceAsc: 'Precio: menor a mayor',
      sortPriceDesc: 'Precio: mayor a menor',
      sortNewest: 'Novedades recientes',
      inStockOnly: 'Solo disponibles',
      clearFilters: 'Reiniciar filtros',
      itemsCount: 'productos',
      noResults: 'Ningún producto coincide con estos filtros',
      noResultsDesc: 'Prueba a reiniciar los filtros para ver todo el catálogo disponible.',
      buyNow: 'Comprar ahora',
      addToCart: 'Añadir al carrito',
      viewProduct: 'Consultar producto',
      requestInfo: 'Solicitar información',
      priceOnRequest: 'Precio a consultar',
      statusInStock: 'Disponible',
      statusOnRequest: 'Bajo pedido / Consultar',
      statusPending: 'Pendiente de reposición',
      newBadge: 'Novedad',
      featuredBadge: 'Destacado',
    },
    collectionsSection: {
      kicker: 'Explorar colecciones',
      title: 'Colecciones por Anime',
      subtitle: 'Filtra directamente el catálogo por tu serie o universo anime favorito.',
      explore: 'Explorar colección',
    },
    productModal: {
      refLabel: 'Referencia interna',
      skuLabel: 'Número SKU',
      materials: 'Material',
      dimensions: 'Medidas aprox.',
      weight: 'Peso aprox.',
      origin: 'Proveedor',
      license: 'Licencia',
      availability: 'Disponibilidad',
      selectVariant: 'Variante / Personaje',
      quantity: 'Cantidad',
      addedToCart: 'Añadido al carrito',
      viewInCart: 'Ir al carrito',
      shippingNote:
        'Envíos en España y Europa en la primera fase comercial, con ampliación progresiva a mercados internacionales.',
    },
    aboutSection: {
      kicker: 'Historia de la empresa',
      title: 'Quiénes somos — AMAI ATELIER',
      subtitle: 'Pasión por el coleccionismo anime, transparencia y licencias legítimas.',
      storyP1:
        'AMAI ATELIER nace con la ilusión de ofrecer un catálogo cuidado de artículos anime y kawaii, fáciles de encontrar y presentados en una web limpia y luminosa que respeta los colores de nuestra marca.',
      storyP2:
        'Trabajamos exclusivamente con proveedores oficiales y distribuidores autorizados para ofrecer productos originales y con licencias legítimas.',
      storyP3:
        'Entre las marcas y licencias de referencia se encuentran Good Smile Company, Banpresto, Studio Ghibli y The Pokémon Company, siempre respetando los derechos de propiedad intelectual y las autorizaciones correspondientes.',
      storyP4:
        'Nuestro modelo de crecimiento comienza con un catálogo especializado en llaveros, peluches pequeños, mini figuras, carteles, adhesivos, pines y ropa básica.',
      storyP5:
        'La primera fase comercial se centra en España y Europa, antes de ampliar progresivamente nuestras rutas logísticas y llegar a nuevos mercados internacionales.',
      mvvTitle: 'Misión, Visión y Valores',
      missionTitle: 'Misión',
      missionDesc:
        'Acercar merchandising anime y kawaii oficial a aficionados y coleccionistas con una experiencia de compra clara, segura y honesta.',
      visionTitle: 'Visión',
      visionDesc:
        'Consolidarnos como tienda online de referencia en España y Europa, preparada para crecer progresivamente hacia nuevos mercados internacionales.',
      valuesTitle: 'Valores',
      valuesDesc:
        'Autenticidad, respeto por la propiedad intelectual, cuidado en la presentación de los productos y atención cercana al cliente.',
      roadmapTitle: 'Fases de expansión comercial',
      roadmapSteps: [
        {
          phase: 'Fase 1 · Actual',
          title: 'España',
          desc: 'Lanzamiento del catálogo especializado con atención en catalán, castellano e inglés y envíos claros.',
        },
        {
          phase: 'Fase 2 · Expansión',
          title: 'Unión Europea',
          desc: 'Consolidación de envíos europeos con seguimiento y ampliación de novedades oficiales.',
        },
        {
          phase: 'Fase 3 · Internacional',
          title: 'Nuevos mercados',
          desc: 'Apertura progresiva de rutas logísticas internacionales según demanda.',
        },
      ],
      ctaCatalog: 'Descubrir catálogo',
      ctaContact: 'Contactar con nosotros',
    },
    blogSection: {
      kicker: 'Actualidad anime y guías',
      title: 'Blog de AMAI ATELIER',
      subtitle:
        'Novedades de merchandising, recomendaciones para coleccionistas, tendencias kawaii y consejos para elegir figuras y peluches originales.',
      readArticle: 'Leer artículo',
    },
    contactSection: {
      kicker: 'Atención al cliente',
      title: 'Contacto y Datos de la Empresa',
      subtitle:
        '¿Necesitas información sobre un producto, un SKU concreto o las condiciones de envío? Estamos aquí para ayudarte.',
      emailLabel: 'Correo electrónico',
      phoneLabel: 'Teléfono',
      addressLabel: 'Dirección física de la tienda',
      addressPlaceholder:
        'Pendiente de definición (espacio preparado para introducir la dirección oficial de la tienda).',
      formTitle: 'Envíanos tu consulta',
      name: 'Nombre',
      email: 'Correo electrónico',
      subject: 'Asunto',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      formNotConnectedTitle: 'Sistema de formulario preparado (no conectado a servidor de correo)',
      formNotConnectedDesc:
        'Este formulario todavía no está conectado a un servidor de envío automático, por lo que el mensaje no se ha enviado. Puedes escribirnos directamente desde tu correo o llamar al +9462712372.',
      openMailClient: 'Abrir correo hacia hola@amaiatelier.edu',
      shippingTitle: 'Información de envíos y devoluciones',
      shippingNotice:
        'Primera fase centrada en España y Europa, con ampliación internacional progresiva. Devoluciones en 14 días para artículos precintados en su embalaje original.',
    },
    cart: {
      title: 'Tu Carrito',
      empty: 'El carrito está vacío.',
      emptyCta: 'Descubre los productos',
      subtotal: 'Subtotal',
      shippingEstimate: 'Envío',
      freeShippingAt: 'Añade {amount} más para envío gratis en España',
      freeShippingQualified: 'Envío gratis en España desbloqueado',
      checkout: 'Finalizar pedido',
      checkoutNotice:
        'La pasarela de pago todavía no está conectada. Puedes usar el carrito para preparar tu selección o escribirnos a hola@amaiatelier.edu.',
    },
    wishlist: {
      title: 'Tus Favoritos',
      empty: 'Todavía no has guardado ningún producto en favoritos.',
      explore: 'Descubre los productos',
    },
    footer: {
      description:
        'Tienda online especializada en merchandising anime y productos kawaii originales con licencia oficial.',
      categories: 'Categorías',
      explore: 'Navegación',
      legalTitle: 'Información Legal',
      contactTitle: 'Contacto',
      legalNotice: 'Aviso legal',
      privacy: 'Política de privacidad',
      cookies: 'Política de cookies',
      terms: 'Condiciones generales de compra',
      shippingReturns: 'Política de envíos y devoluciones',
      legalPreparedNote:
        'Este apartado legal está preparado visualmente y pendiente de incorporar el texto jurídico definitivo antes de la apertura comercial real.',
      educationalDisclaimer:
        'AVISO: Esta página web es un proyecto ficticio dedicado exclusivamente al entorno educativo. No es una tienda real ni procesa pagos.',
    },
  },
  en: {
    brandName: 'AMAI ATELIER',
    slogan: 'Your anime universe, one click from home.',
    nav: {
      home: 'Home',
      products: 'Products',
      tracking: 'Order tracking',
      about: 'About Us',
      contact: 'Contact',
      blog: 'Blog',
    },
    hero: {
      announcement:
        'AMAI ATELIER · Officially licensed anime & kawaii merchandise · Spain & Europe shipping',
      kicker: 'Official Anime & Kawaii Merchandise Store',
      title: 'Your anime universe, one click from home.',
      subtitle:
        'AMAI ATELIER is an online store specializing in original, officially licensed anime merchandise and kawaii collectibles sourced exclusively from authorized distributors for collectors worldwide.',
      ctaPrimary: 'Discover products',
      ctaSecondary: 'See new arrivals',
      ctaContact: 'Contact us',
      licenseBadge: 'Original officially licensed products',
      shippingBadge: 'Phase 1 in Spain & Europe · International growth',
      catalogLink: 'Direct access to catalog',
    },
    featured: {
      kicker: 'Featured & New Arrivals',
      title: 'Featured Products',
      subtitle:
        'A curated selection of acrylic keychains, plushies, mini figures, wall scrolls, and official mugs on crisp white backgrounds.',
      viewCatalog: 'Discover full catalog',
    },
    catalog: {
      kicker: 'Commercial Catalog',
      title: 'Product Catalog',
      subtitle:
        'Browse all categories with internal reference, SKU, materials, approximate dimensions, and transparent availability.',
      allCategories: 'All categories',
      allAnime: 'All anime series',
      animeFilter: 'Anime',
      sortBy: 'Sort by',
      sortFeatured: 'Featured first',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortNewest: 'Newest arrivals',
      inStockOnly: 'Available only',
      clearFilters: 'Reset filters',
      itemsCount: 'products',
      noResults: 'No products match these filters',
      noResultsDesc: 'Try resetting your filters to explore the entire catalog.',
      buyNow: 'Buy now',
      addToCart: 'Add to cart',
      viewProduct: 'View product',
      requestInfo: 'Request info',
      priceOnRequest: 'Price on request',
      statusInStock: 'Available',
      statusOnRequest: 'On request / Inquire',
      statusPending: 'Restock pending',
      newBadge: 'New',
      featuredBadge: 'Featured',
    },
    collectionsSection: {
      kicker: 'Explore collections',
      title: 'Collections by Anime',
      subtitle: 'Filter the catalog directly by your favorite anime series.',
      explore: 'Explore collection',
    },
    productModal: {
      refLabel: 'Internal reference',
      skuLabel: 'SKU number',
      materials: 'Material',
      dimensions: 'Approx. dimensions',
      weight: 'Approx. weight',
      origin: 'Supplier',
      license: 'License',
      availability: 'Availability',
      selectVariant: 'Variant / Character',
      quantity: 'Quantity',
      addedToCart: 'Added to cart',
      viewInCart: 'Go to cart',
      shippingNote:
        'Phase 1 shipping across Spain & Europe, progressively expanding to international markets.',
    },
    aboutSection: {
      kicker: 'Company Story',
      title: 'About Us — AMAI ATELIER',
      subtitle: 'Passion for anime collecting, transparency, and legitimate licenses.',
      storyP1:
        'AMAI ATELIER was created with the goal of offering a curated catalog of anime and kawaii items, easy to find and presented on a clean, bright website that honors our brand colors.',
      storyP2:
        'We work exclusively with official suppliers and authorized distributors to provide original products backed by legitimate licenses.',
      storyP3:
        'Reference brands and licensors include Good Smile Company, Banpresto, Studio Ghibli, and The Pokémon Company, always respecting intellectual property rights.',
      storyP4:
        'Our growth model starts with a focused catalog of keychains, small plushies, mini figures, posters, stickers, pins, and basic anime apparel.',
      storyP5:
        'Phase 1 focuses on Spain and Europe before progressively expanding our logistics routes to new international markets.',
      mvvTitle: 'Mission, Vision & Values',
      missionTitle: 'Mission',
      missionDesc:
        'Bring officially licensed anime and kawaii merchandise to fans and collectors through a clear, reliable, and honest online shopping experience.',
      visionTitle: 'Vision',
      visionDesc:
        'Become a trusted online anime boutique in Spain and Europe, built to expand progressively into international markets.',
      valuesTitle: 'Values',
      valuesDesc:
        'Authenticity, respect for intellectual property, clean product presentation, and helpful customer care.',
      roadmapTitle: 'Commercial Expansion Phases',
      roadmapSteps: [
        {
          phase: 'Phase 1 · Current',
          title: 'Spain',
          desc: 'Launch of our curated catalog with Catalan, Spanish, and English support and clear shipping.',
        },
        {
          phase: 'Phase 2 · Expansion',
          title: 'European Union',
          desc: 'Tracked European shipping consolidation and expanded official catalog releases.',
        },
        {
          phase: 'Phase 3 · International',
          title: 'Global Markets',
          desc: 'Progressive opening of international shipping routes based on collector demand.',
        },
      ],
      ctaCatalog: 'Discover catalog',
      ctaContact: 'Contact us',
    },
    blogSection: {
      kicker: 'Anime News & Guides',
      title: 'AMAI ATELIER Blog',
      subtitle:
        'Merchandise releases, collector essentials, kawaii trends, and guides for choosing authentic figures and plushies.',
      readArticle: 'Read article',
    },
    contactSection: {
      kicker: 'Customer Support',
      title: 'Contact & Company Details',
      subtitle:
        'Need details on a specific product, SKU, or shipping conditions? Get in touch with our team.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLabel: 'Physical store address',
      addressPlaceholder:
        'To be defined (dedicated field ready for the official physical store address).',
      formTitle: 'Send us a message',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send message',
      formNotConnectedTitle: 'Contact form ready (not yet connected to an email server)',
      formNotConnectedDesc:
        'This form is not yet connected to an automated email backend, so your message was not sent automatically. You can email us directly or call +9462712372.',
      openMailClient: 'Open email to hola@amaiatelier.edu',
      shippingTitle: 'Shipping & Returns Information',
      shippingNotice:
        'Phase 1 focuses on Spain & Europe with progressive international expansion. 14-day returns for unopened items in original packaging.',
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is currently empty.',
      emptyCta: 'Discover products',
      subtotal: 'Subtotal',
      shippingEstimate: 'Shipping',
      freeShippingAt: 'Add {amount} more for free shipping in Spain',
      freeShippingQualified: 'Free shipping in Spain unlocked',
      checkout: 'Proceed to checkout',
      checkoutNotice:
        'The payment gateway is not connected yet. You can prepare your product selection here or contact us at hola@amaiatelier.edu.',
    },
    wishlist: {
      title: 'Your Favorites',
      empty: 'You have not saved any favorite products yet.',
      explore: 'Discover products',
    },
    footer: {
      description:
        'Online store specializing in officially licensed anime merchandise and kawaii collectibles.',
      categories: 'Categories',
      explore: 'Navigation',
      legalTitle: 'Legal Information',
      contactTitle: 'Contact',
      legalNotice: 'Legal Notice',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      terms: 'General Terms of Purchase',
      shippingReturns: 'Shipping & Returns Policy',
      legalPreparedNote:
        'This legal section is visually prepared and ready for the final legal copy before commercial launch.',
      educationalDisclaimer:
        'NOTICE: This website is a fictional project dedicated exclusively to an educational environment. It is not a real store and does not process payments.',
    },
  },
};
