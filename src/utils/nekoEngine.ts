import { Currency, Language, Product } from '../types';
import { CATEGORIES_LIST, PRODUCTS } from '../data/products';
import { formatPrice } from '../data/translations';

export interface NekoResponse {
  text: string;
  recommendedProducts: Product[];
  suggestedReplies: string[];
  showContactAction?: boolean;
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function detectLanguage(input: string, fallback: Language): Language {
  const q = normalize(input);
  if (/\b(hello|hi|shipping|price|plush|plushies|figure|figures|keychain|keychains|payment|return|returns|order|contact|help|mug|mugs|products|recommend)\b/.test(q)) {
    return 'en';
  }
  if (/\b(hola|envio|envios|precio|precios|peluche|peluches|llavero|llaveros|pago|devolucion|devoluciones|pedido|pedidos|ayuda|busco|regalo|taza|tazas|productos|recomienda)\b/.test(q)) {
    return 'es';
  }
  if (/\b(bon dia|hola|enviament|enviaments|preu|preus|peluix|peluixos|clauer|clauers|pagament|devolucio|devolucions|comanda|comandes|ajuda|busco|regal|tassa|tasses|productes|recomana)\b/.test(q)) {
    return 'ca';
  }
  return fallback;
}

export function getProductTitle(product: Product, lang: Language): string {
  if (lang === 'es') return product.nameEs;
  if (lang === 'en') return product.nameEn;
  return product.name;
}

export function getProductDescription(product: Product, lang: Language): string {
  if (lang === 'es') return product.descriptionEs;
  if (lang === 'en') return product.descriptionEn;
  return product.description;
}

export function getNekoResponse(
  rawInput: string,
  uiLanguage: Language,
  currency: Currency
): NekoResponse {
  const lang = detectLanguage(rawInput, uiLanguage);
  const q = normalize(rawInput);

  const quickDefaults: Record<Language, string[]> = {
    ca: ['Veure destacats', 'Clauers i peluixos', 'Enviaments i devolucions', 'Contactar amb la botiga'],
    es: ['Ver destacados', 'Llaveros y peluches', 'Envíos y devoluciones', 'Contactar con la tienda'],
    en: ['View featured', 'Keychains & plushies', 'Shipping & returns', 'Contact the store'],
  };

  // 1. Order tracking / live database check (Honest limitation, never invents orders)
  if (/\b(comanda|comandes|seguiment|pedido|pedidos|seguimiento|tracking|track|order|estado|estat|amai-)\b/.test(q)) {
    const text =
      lang === 'es'
        ? '¡Hola! Quiero ser totalmente transparente contigo: todavía no estoy conectado a una base de datos de pedidos en tiempo real, así que no puedo consultar ni inventar el estado de un envío.\n\nPara consultar cualquier pedido o solicitud, nuestro equipo te atenderá directamente en hola@amaiatelier.edu, en el +9462712372 o desde el formulario de contacto.'
        : lang === 'en'
        ? 'Konnichiwa! To be completely honest with you, I am not yet connected to a live order database, so I cannot look up or invent order statuses.\n\nFor personalized assistance with any order or inquiry, please contact our team at hola@amaiatelier.edu, call +9462712372, or use the Contact section below.'
        : 'Konnichiwa! Vull ser totalment honest amb tu: encara no estic connectat a una base de dades de comandes en temps real, així que no puc consultar ni inventar l’estat d’un enviament.\n\nPer a qualsevol consulta personalitzada, el nostre equip t’atendrà a hola@amaiatelier.edu, al +9462712372 o des de l’apartat de Contacte.';

    return {
      text,
      recommendedProducts: [],
      suggestedReplies:
        lang === 'es'
          ? ['Ver catálogo', 'Envíos internacionales', 'Métodos de pago']
          : lang === 'en'
          ? ['Browse catalog', 'International shipping', 'Payment methods']
          : ['Veure catàleg', 'Enviaments internacionals', 'Mètodes de pagament'],
      showContactAction: true,
    };
  }

  // 2. Contact / human support
  if (/\b(contacte|contacto|contact|telefon|telefono|phone|correo|correu|email|adreca|direccion|address|humana|persona|parlar|hablar)\b/.test(q)) {
    const text =
      lang === 'es'
        ? 'Puedes contactar con el equipo de AMAI ATELIER por:\n• Correo electrónico: hola@amaiatelier.edu\n• Teléfono: +9462712372\n• Formulario de contacto en la parte inferior de la web.\n\nLa dirección física de la tienda está actualmente pendiente de definición.'
        : lang === 'en'
        ? 'You can reach the AMAI ATELIER team via:\n• Email: hola@amaiatelier.edu\n• Phone: +9462712372\n• The Contact section at the bottom of the page.\n\nOur physical store address is currently pending definition.'
        : 'Pots contactar amb l’equip d’AMAI ATELIER a través de:\n• Correu electrònic: hola@amaiatelier.edu\n• Telèfon: +9462712372\n• Formulari de contacte a la part inferior del web.\n\nL’adreça física de la botiga està pendent de definició.';

    return {
      text,
      recommendedProducts: [],
      suggestedReplies: quickDefaults[lang],
      showContactAction: true,
    };
  }

  // 3. Payment methods
  if (/\b(pagament|pago|pagos|payment|tarjeta|targeta|paypal|bizum|pagar|metode|metodo|checkout)\b/.test(q)) {
    const text =
      lang === 'es'
        ? 'Los métodos de pago previstos para la tienda online de AMAI ATELIER son tarjeta bancaria (Visa / Mastercard), PayPal y Bizum con conexión segura.\n\nImportante: la pasarela de pago online todavía no está activada porque el proyecto se encuentra en fase de preparación educativa, por lo que no se realizan cobros reales.'
        : lang === 'en'
        ? 'Planned payment methods for AMAI ATELIER include debit/credit cards (Visa / Mastercard), PayPal, and Bizum over secure checkout.\n\nNote: the live payment gateway is not connected yet, so no real charges are processed on this site.'
        : 'Els mètodes de pagament previstos per a AMAI ATELIER són targeta bancària (Visa / Mastercard), PayPal i Bizum amb connexió segura.\n\nImportant: la passarel·la de pagament encara no està connectada i no es realitzen cobraments reals.';

    return {
      text,
      recommendedProducts: [],
      suggestedReplies:
        lang === 'es'
          ? ['Envíos y devoluciones', 'Ver productos destacados', 'Contactar']
          : lang === 'en'
          ? ['Shipping & returns', 'View featured products', 'Contact us']
          : ['Enviaments i devolucions', 'Veure destacats', 'Contactar'],
      showContactAction: true,
    };
  }

  // 4. Shipping & Returns
  if (/\b(enviament|enviaments|envio|envios|shipping|internacional|europa|espana|espanya|devolucio|devolucions|devolucion|devoluciones|canvi|cambio|returns|return)\b/.test(q)) {
    const text =
      lang === 'es'
        ? 'Nuestros envíos y devoluciones:\n• Fase 1 comercial: España y Unión Europea, ampliando progresivamente a otros mercados internacionales.\n• Cambios y devoluciones: plazo de 14 días naturales para productos sin abrir en su embalaje original.\n\nSi necesitas confirmar costes o plazos para un país concreto, puedes consultarnos directamente.'
        : lang === 'en'
        ? 'Shipping & returns at AMAI ATELIER:\n• Commercial Phase 1: Spain & European Union, progressively expanding to international destinations.\n• Returns & exchanges: 14 calendar days for unopened items in their original packaging.\n\nReach out to our team if you need specific destination details.'
        : 'Els nostres enviaments i devolucions:\n• Fase 1 comercial: Espanya i Unió Europea, amb ampliació progressiva a altres mercats internacionals.\n• Canvis i devolucions: termini de 14 dies naturals per a productes precintats en el seu embalatge original.\n\nSi vols confirmar terminis per a una destinació concreta, escriu-nos directament.';

    return {
      text,
      recommendedProducts: [],
      suggestedReplies:
        lang === 'es'
          ? ['Métodos de pago', 'Ver catálogo', 'Contactar con la tienda']
          : lang === 'en'
          ? ['Payment methods', 'Browse catalog', 'Contact the store']
          : ['Mètodes de pagament', 'Veure catàleg', 'Contactar amb la botiga'],
      showContactAction: true,
    };
  }

  // 5. Match by specific Anime / Character / Product / Category from REAL catalog
  const matchedProducts = PRODUCTS.filter((p) => {
    const haystack = normalize(
      [
        p.name,
        p.nameEs,
        p.nameEn,
        p.animeName,
        p.categoryName,
        p.sku,
        p.internalRef,
        p.officialLicense,
        ...(p.variants || []),
        ...p.tags,
      ].join(' ')
    );

    const keywords = q
      .split(/[\s,.;:!?¿¡()]+/)
      .filter((w) => w.length >= 3 && !['que', 'una', 'unos', 'para', 'con', 'del', 'los', 'las', 'por', 'the', 'for', 'with', 'busco', 'quiero', 'vull', 'tinc', 'tens', 'tienes', 'have', 'want', 'show', 'ver', 'veure', 'regal', 'regalo', 'gift', 'anime', 'producte', 'producto', 'product', 'preu', 'precio', 'price'].includes(w));

    if (keywords.length === 0) return false;
    return keywords.some((kw) => haystack.includes(kw));
  });

  if (matchedProducts.length > 0) {
    const top = matchedProducts.slice(0, 3);
    const lines = top
      .map((p) => {
        const priceTxt =
          p.priceEur !== undefined
            ? formatPrice(p.priceEur, currency)
            : lang === 'es'
            ? 'Precio a consultar'
            : lang === 'en'
            ? 'Price on request'
            : 'Preu a consultar';
        const availTxt =
          p.availability === 'in_stock'
            ? lang === 'es'
              ? 'Disponible'
              : lang === 'en'
              ? 'Available'
              : 'Disponible'
            : p.availability === 'on_request'
            ? lang === 'es'
              ? 'Bajo pedido'
              : lang === 'en'
              ? 'On request'
              : 'Sota comanda'
            : lang === 'es'
            ? 'Pendiente de reposición'
            : lang === 'en'
            ? 'Restock pending'
            : 'Pendent de reposició';
        return `• ${getProductTitle(p, lang)} (${p.sku}) — ${priceTxt} · ${availTxt}`;
      })
      .join('\n');

    const intro =
      lang === 'es'
        ? `¡Qué buena elección! He encontrado estas opciones reales en el catálogo de AMAI ATELIER:\n\n${lines}`
        : lang === 'en'
        ? `Great choice! Here are matching official items currently in the AMAI ATELIER catalog:\n\n${lines}`
        : `Quina bona elecció! He trobat aquestes opcions reals al catàleg d’AMAI ATELIER:\n\n${lines}`;

    return {
      text: intro,
      recommendedProducts: top,
      suggestedReplies:
        lang === 'es'
          ? ['Envíos y devoluciones', 'Métodos de pago', 'Ver más destacados']
          : lang === 'en'
          ? ['Shipping & returns', 'Payment methods', 'View more featured']
          : ['Enviaments i devolucions', 'Mètodes de pagament', 'Veure més destacats'],
    };
  }

  // 6. Categories overview / Browse catalog / Featured / Gift ideas
  if (/\b(categori|cataleg|catalogo|catalog|productes|productos|products|destacat|destacado|featured|novetat|novedad|new|regal|regalo|gift|recoman|recomiend|recommend)\b/.test(q)) {
    const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 3);
    const catNames = CATEGORIES_LIST.map((c) =>
      lang === 'es' ? c.nameEs : lang === 'en' ? c.nameEn : c.nameCa
    ).join(', ');

    const text =
      lang === 'es'
        ? `¡Konnichiwa! Estas son nuestras categorías actuales: ${catNames}.\n\nAquí tienes algunos de nuestros productos destacados con licencia oficial. Dime tu anime o personaje favorito (por ejemplo Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero o Persona 5) y te ayudo a elegir.`
        : lang === 'en'
        ? `Konnichiwa! Our current categories include: ${catNames}.\n\nHere are some featured officially licensed products. Tell me your favorite anime or character (e.g., Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero, or Persona 5) and I’ll recommend the best match!`
        : `Konnichiwa! Les nostres categories actuals són: ${catNames}.\n\nAquí tens alguns dels nostres productes destacats amb llicència oficial. Digues-me el teu anime o personatge preferit (per exemple Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero o Persona 5) i t’ajudo a triar!`;

    return {
      text,
      recommendedProducts: featured,
      suggestedReplies:
        lang === 'es'
          ? ['Demon Slayer', 'Hatsune Miku', 'Naruto', 'Jujutsu Kaisen']
          : lang === 'en'
          ? ['Demon Slayer', 'Hatsune Miku', 'Naruto', 'Jujutsu Kaisen']
          : ['Demon Slayer', 'Hatsune Miku', 'Naruto', 'Jujutsu Kaisen'],
    };
  }

  // 7. Honest fallback when anime/product is not in catalog yet
  const fallbackText =
    lang === 'es'
      ? '¡Konnichiwa! De momento no tengo ese artículo exacto en el catálogo verificado de AMAI ATELIER, y prefiero no inventar precios ni existencias.\n\nActualmente tenemos productos oficiales de Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero, Persona 5 y Studio Ghibli. ¿Quieres ver alguno o prefieres consultar disponibilidad al equipo?'
      : lang === 'en'
      ? 'Konnichiwa! I don’t see that exact item in AMAI ATELIER’s verified catalog yet, and I never invent prices or stock.\n\nRight now we carry official items from Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero, Persona 5, and Studio Ghibli. Would you like to browse those or contact our team?'
      : 'Konnichiwa! De moment no trobo aquest article exacte al catàleg verificat d’AMAI ATELIER, i prefereixo no inventar preus ni existències.\n\nActualment disposem d’articles oficials de Demon Slayer, Hatsune Miku, Naruto, Dragon Ball, Jujutsu Kaisen, Re:Zero, Persona 5 i Studio Ghibli. Vols veure’n algun o consultar-ho amb l’equip?';

  return {
    text: fallbackText,
    recommendedProducts: PRODUCTS.filter((p) => p.isFeatured).slice(0, 2),
    suggestedReplies: quickDefaults[lang],
    showContactAction: true,
  };
}
