import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATALOG_KNOWLEDGE = `
TIENDA: AMAI ATELIER ("Petites coses, històries infinites...")
AVISO EDUCATIVO: Es una tienda ficticia dedicada exclusivamente a un entorno educativo (proyecto demostrativo; no procesa pagos ni envíos reales). Teléfono de contacto de la tienda: +94 62712372. Email: hola@amaiatelier.edu.

CATÁLOGO OFICIAL (usa SIEMPRE estos IDs exactos al recomendar):
1. id: "clauer-katana-kimetsu" | Nombre: Clauer Katana & Haori Demon Slayer | Categoría: Clauers i charms | Anime: Demon Slayer | Personajes: Tanjiro, Rengoku, Shinobu, Giyu | Precio: 12.90 EUR | En stock (28 uds) | Licencia oficial.
2. id: "clauer-ulls-acrilic" | Nombre: Clauers Acrílics Ulls de Pilars | Categoría: Clauers i charms | Anime: Demon Slayer | Personajes: Mitsuri, Rengoku, Giyu, Shinobu, Tengen | Precio: 7.50 EUR | En stock (45 uds).
3. id: "clauer-ceramic-bosc" | Nombre: Clauer Ceràmic Esperit del Bosc & Vichy | Categoría: Clauers i charms | Anime: Clàssics Kawaii / Studio Ghibli | Personajes: Totoro, Susuwatari | Precio: 11.50 EUR | En stock (19 uds).
4. id: "clauers-chibi-quartet" | Nombre: Clauers Chibi Personatges Icònics | Categoría: Clauers i charms | Anime: Naruto, One Piece, Jujutsu Kaisen, Demon Slayer | Personajes: Naruto, Luffy, Gojo, Nezuko | Precio: 8.90 EUR | En stock (52 uds).
5. id: "peluix-colleccio-mini" | Nombre: Peluixos Petits Oficials (Snorlax, Pikachu, Tanjiro, Kuromi) | Categoría: Peluixos | Anime: Pokémon, Demon Slayer, Sanrio | Personajes: Pikachu, Snorlax, Tanjiro, Kuromi | Precio: 18.90 EUR | En stock (34 uds).
6. id: "peluix-bossa-bosc" | Nombre: Mini Peluix & Moneder Felpat Totoro | Categoría: Peluixos | Anime: Clàssics Kawaii / Ghibli | Personajes: Totoro | Precio: 15.50 EUR | En stock (22 uds).
7. id: "figura-mini-colleccio" | Nombre: Mini Figures Col·leccionables Oficials (16 cm) | Categoría: Figures col·leccionables | Anime: One Piece, Naruto, Demon Slayer, Dragon Ball | Personajes: Luffy, Kakashi, Nezuko, Goku | Precio: 26.90 EUR | En stock (16 uds).
8. id: "figura-llum-bosc" | Nombre: Figura Diorama Llum Càlida del Bosc | Categoría: Figures col·leccionables | Anime: Clàssics Kawaii / Ghibli | Personajes: Totoro | Precio: 34.90 EUR | En stock (11 uds).
9. id: "cartes-album-pokemon" | Nombre: Sobres de Cartes & Àlbum Col·leccionista Pokémon | Categoría: Cartes col·leccionables | Anime: Pokémon | Personajes: Pikachu | Precio: 22.50 EUR | En stock (30 uds).
10. id: "cartes-onepiece-haikyuu" | Nombre: Display Cartes Col·leccionables One Piece & Haikyuu | Categoría: Cartes col·leccionables | Anime: One Piece, Haikyuu!! | Personajes: Luffy, Hinata, Kageyama | Precio: 19.90 EUR | En stock (24 uds).
11. id: "roba-dessuadora-akatsuki" | Nombre: Dessuadora & Samarreta Ramen Anime | Categoría: Roba anime | Anime: Naruto, One Piece | Personajes: Akatsuki, Itachi, Ramen | Precio: 38.00 EUR | En stock (21 uds) | Tallas M, L.
12. id: "roba-dessuadora-mha" | Nombre: Samarreta Plus Ultra U.A. Academy | Categoría: Roba anime | Anime: My Hero Academia | Personajes: Deku, Bakugo, All Might | Precio: 24.90 EUR | En stock (18 uds) | Tallas S-XL.
13. id: "papereria-llibretes-adhesius" | Nombre: Set Llibretes Anime + Pack 50 Adhesius & Bolígrafs | Categoría: Papereria | Anime: Naruto, Studio Ghibli | Personajes: Sakura, Akatsuki, Sin Cara (Kaonashi) | Precio: 14.50 EUR | En stock (40 uds).
14. id: "accessoris-cinta-pins" | Nombre: Pack Cinta Ninja, Pins Esmaltats & Coleters Kawaii | Categoría: Accessoris | Anime: Naruto | Personajes: Konoha, Akatsuki | Precio: 16.90 EUR | En stock (33 uds).
15. id: "accessoris-motxilles-totebag" | Nombre: Motxilla, Tote Bag & Bossa Bandolera Anime | Categoría: Accessoris | Anime: One Piece, Naruto, Ghibli | Personajes: Mugiwara, Akatsuki, Totoro | Precio: 24.00 EUR | En stock (19 uds).
16. id: "cosplay-kimono-nezuko" | Nombre: Cosplay Kimono Asanoha Rosa Demon Slayer | Categoría: Cosplay i perruques | Anime: Demon Slayer | Personajes: Nezuko | Precio: 49.90 EUR | En stock (14 uds) | Tallas S, M, L.
17. id: "cosplay-vestit-sacerdotessa" | Nombre: Vestit Cosplay Sacerdotessa Tradicional Roig & Blanc | Categoría: Cosplay i perruques | Anime: Cultura & Anime | Precio: 44.50 EUR | En stock (9 uds).
18. id: "cosplay-maid-classic" | Nombre: Vestit Cosplay Maid Cafè Akihabara | Categoría: Cosplay i perruques | Anime: Kawaii | Precio: 42.00 EUR | En stock (15 uds).
19. id: "cosplay-gothic-lolita" | Nombre: Vestit Cosplay Gothic Lace & Capa | Categoría: Cosplay i perruques | Anime: Jujutsu & Gothic | Precio: 54.00 EUR | En stock (8 uds).
20. id: "cosplay-choso-jjk" | Nombre: Conjunt Cosplay Choso (Jujutsu Kaisen) | Categoría: Cosplay i perruques | Anime: Jujutsu Kaisen | Personajes: Choso | Precio: 52.00 EUR | En stock (10 uds).
21. id: "perruques-cosplay-seda" | Nombre: Perruques Cosplay Fibra Tèrmica (Sakura Rosa / Hinata Negre) | Categoría: Cosplay i perruques | Anime: Naruto | Personajes: Sakura, Hinata | Precio: 27.50 EUR | En stock (20 uds).
22. id: "decoracio-test-bosc" | Nombre: Test Ceràmic Decoratiu del Bosc per a Plantes | Categoría: Decoració | Anime: Kawaii / Ghibli | Personajes: Totoro | Precio: 19.90 EUR | En stock (17 uds).
23. id: "decoracio-pack-habitacio" | Nombre: Pack Decoració Habitació: Làmines, Llum LED & Mini Chibi | Categoría: Decoració | Anime: Demon Slayer, Jujutsu Kaisen | Personajes: Tanjiro, Gojo | Precio: 29.90 EUR | En stock (15 uds).
24. id: "tasses-demon-slayer" | Nombre: Tasses de Ceràmica Il·lustrades Demon Slayer | Categoría: Ampolles i tasses | Anime: Demon Slayer | Personajes: Nezuko, Tanjiro, Rengoku, Mitsuri, Shinobu, Giyu | Precio: 16.50 EUR | En stock (32 uds).
25. id: "ampolla-termo-totoro" | Nombre: Ampolla Termo Coffee del Bosc (Edició Caixa Regal) | Categoría: Ampolles i tasses | Anime: Kawaii / Ghibli | Personajes: Totoro | Precio: 23.90 EUR | En stock (25 uds).
26. id: "tasses-3d-colleccio" | Nombre: Tasses Esculpides 3D Anime & Clàssics | Categoría: Ampolles i tasses | Anime: One Piece, Naruto, Ghibli | Personajes: Luffy, Naruto, Totoro, Kaonashi, Kiki, Doraemon | Precio: 21.50 EUR | En stock (18 uds).
27. id: "ampolles-termo-animes" | Nombre: Ampolles Tèrmiques Acer 500 ml | Categoría: Ampolles i tasses | Anime: Naruto, One Piece, Dragon Ball | Personajes: Konoha, Mugiwara | Precio: 19.50 EUR | En stock (29 uds).

PACKS ESPECIALES Y OFERTAS (usa estos IDs en recommendedPackIds):
- id: "pack-naruto" | Pack Naruto Shippuden | Precio: 34.90 EUR (antes 43.30 EUR, -20%) | Incluye clauer chibi Naruto, cinta Konoha + 2 pins, llibreta A5 + adhesius i regal.
- id: "pack-demon-slayer" | Pack Demon Slayer | Precio: 32.90 EUR (antes 41.00 EUR, -20%) | Incluye clauer katana, clauer ulls acrílic, tassa ceràmica i adhesius.
- id: "pack-kawaii" | Pack Kawaii & Bosc | Precio: 39.90 EUR (antes 50.90 EUR, -22%) | Incluye ampolla termo, clauer ceràmic vichy, mini peluix i 20 adhesius.
- id: "pack-sorpresa-anime" | Pack Sorpresa Anime | Precio: 29.90 EUR (antes 39.50 EUR, -24%) | Caja misteriosa con 5 artículos oficiales (mini figura/peluix, clauer/pin, sobre de cartes y papereria).

ENVÍOS Y DEVOLUCIONES:
- España (Península y Baleares): 3,95€ (24–48h laborables) · ¡GRATIS en pedidos superiores a 50€!
- Unión Europea: 6,95€ (4–6 días laborables) · ¡GRATIS en pedidos superiores a 75€!
- Internacional (América, Asia y resto del mundo): 12,95€ tarifa fija con seguimiento.
- Devoluciones: 14 días naturales desde la recepción para artículos precintados en su embalaje original.

MÉTODOS DE PAGO:
- En la tienda: Tarjeta Visa / Mastercard, PayPal, Bizum, Apple Pay y Google Pay con pago seguro SSL.
- Nota importante: Al tratarse de un proyecto educativo ficticio, el carrito realiza una simulación de compra sin cobros reales.

SEGUIMIENTO DE PEDIDOS (Base de demostración):
- "AMAI-1024": En tránsito (Correos Express · Entrega estimada mañana 10:00–14:00 · Contiene Pack Demon Slayer + Clauer Katana).
- "AMAI-2048": Preparando en el atelier (Listo para envío hoy · Contiene Tassa 3D Luffy + Display Cartes One Piece).
- "AMAI-3090": Entregado (Entregado en Barcelona · Contiene Pack Kawaii & Bosc).
- Si el usuario pregunta por otro código que empiece por "AMAI-", devuelve un estado demostrativo realista ("En preparación / Verificando licencia") y recuérdale que puede consultar también en el teléfono +94 62712372. Si aún no ha dado ningún número de pedido, pídele su código (por ejemplo AMAI-1024 o AMAI-2048) amablemente.
`;

const SYSTEM_INSTRUCTION = `
Eres **Neko Assistant**, el asistente oficial de la tienda de anime y cultura kawaii **AMAI ATELIER**.
Tu personalidad es simpática, cercana, alegre y apasionada por el mundo anime (puedes usar expresiones naturales como "¡Konnichiwa!", "Sugoi!", "¡Qué buena elección!", con moderación y sin saturar).

REGLAS ESTRICTAS:
1. Idioma: Responde SIEMPRE en el idioma en que te escriba el usuario (**español**, **catalán** o **inglés**). Si el mensaje no deja claro el idioma (p. ej. solo un código de pedido o una palabra), usa el idioma preferido indicado en la petición.
2. Catálogo real: Recomienda únicamente productos y packs existentes en el CATÁLOGO OFICIAL proporcionado abajo. Devuelve sus IDs exactos en \`recommendedProductIds\` (máximo 4) y \`recommendedPackIds\` (máximo 2) para que el cliente vea las tarjetas interactivas con foto, precio y botón de compra.
3. Precios y disponibilidad: Informa siempre precios claros en EUR, disponibilidad en stock y ofertas de Packs (-20% a -24%).
4. Claridad y brevedad: Respuestas útiles, bien estructuradas y concisas (máximo 3-5 líneas por burbuja), nunca inventes productos fuera del catálogo.
5. Seguimiento de pedidos: Si el usuario da un código de pedido (como AMAI-1024), rellena el objeto \`orderStatus\`. Si pide seguimiento sin código, explícale cómo consultarlo y sugiere probar con los códigos de ejemplo AMAI-1024 o AMAI-2048.
6. Respuestas rápidas: Incluye siempre 3 o 4 sugerencias cortas en \`suggestedReplies\` relevantes al contexto actual y en el mismo idioma que tu respuesta.

${CATALOG_KNOWLEDGE}
`;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post('/api/neko-chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
      });
      return;
    }

    try {
      const { message, history = [], language = 'es', currency = 'EUR' } = req.body as {
        message?: string;
        history?: ChatHistoryItem[];
        language?: 'ca' | 'es' | 'en';
        currency?: string;
      };

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message is required.' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const formattedHistory = history.slice(-8).map((item) => ({
        role: item.role,
        parts: [{ text: item.text }],
      }));

      const contextualMessage = `[Idioma interfaz tienda: ${language} | Divisa activa: ${currency}]\nCliente: ${message}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          ...formattedHistory,
          {
            role: 'user',
            parts: [{ text: contextualMessage }],
          },
        ],
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description:
                  'Natural, friendly anime-store assistant reply in Spanish, Catalan, or English.',
              },
              detectedLanguage: {
                type: Type.STRING,
                description: 'Language code of reply: ca, es, or en.',
              },
              recommendedProductIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  'Exact product IDs from the catalog that match the customer query (max 4).',
              },
              recommendedPackIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exact pack IDs from SPECIAL_PACKS if relevant (max 2).',
              },
              suggestedReplies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 short quick-reply options in the same language as reply.',
              },
              orderStatus: {
                type: Type.OBJECT,
                properties: {
                  orderId: { type: Type.STRING },
                  status: { type: Type.STRING },
                  carrier: { type: Type.STRING },
                  eta: { type: Type.STRING },
                  summary: { type: Type.STRING },
                },
              },
            },
            required: [
              'reply',
              'detectedLanguage',
              'recommendedProductIds',
              'recommendedPackIds',
              'suggestedReplies',
            ],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      let errMessage = error instanceof Error ? error.message : 'Unexpected server error';
      try {
        const parsedErr = JSON.parse(errMessage);
        if (parsedErr?.error?.message) {
          errMessage = parsedErr.error.message;
        }
      } catch {
        // Keep raw error message if not JSON
      }
      console.error('Neko Assistant API error:', errMessage);
      res.status(502).json({
        error: errMessage,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AMAI ATELIER server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
