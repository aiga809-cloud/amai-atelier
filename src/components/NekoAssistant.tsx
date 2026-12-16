import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  X,
  ShoppingBag,
  Eye,
  RotateCcw,
  Mail,
} from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../data/translations';
import { getNekoResponse, getProductTitle } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface NekoAssistantProps {
  language: Language;
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onRequestInfo: (product: Product) => void;
  onGoToContact?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedProducts?: Product[];
  suggestedReplies?: string[];
  showContactAction?: boolean;
}

const NEKO_UI: Record<
  Language,
  {
    title: string;
    subtitle: string;
    online: string;
    greeting: string;
    quickReplies: string[];
    chooseOptionHint: string;
    backToMenu: string;
    viewBtn: string;
    addBtn: string;
    infoBtn: string;
    priceOnRequest: string;
    contactBtn: string;
    reset: string;
  }
> = {
  ca: {
    title: 'Neko Assistant',
    subtitle: 'Assistent virtual d’AMAI ATELIER',
    online: 'Hola! · En línia',
    greeting:
      'Hola! Benvingut/da a AMAI ATELIER! 👋\n\nKonnichiwa! Soc en Neko, el teu assistent virtual. Tria una opció per descobrir productes oficials o resoldre dubtes sobre enviaments i comandes:',
    quickReplies: [
      'Veure destacats',
      'Demon Slayer',
      'Hatsune Miku',
      'Peluixos i clauers',
      'Enviaments i devolucions',
      'Mètodes de pagament',
      'Contactar amb la botiga',
    ],
    chooseOptionHint: 'Tria una opció del xat per continuar',
    backToMenu: 'Menú principal',
    viewBtn: 'Veure',
    addBtn: 'Afegir',
    infoBtn: 'Informació',
    priceOnRequest: 'Preu a consultar',
    contactBtn: 'Anar al formulari de contacte',
    reset: 'Reiniciar xat',
  },
  es: {
    title: 'Neko Assistant',
    subtitle: 'Asistente virtual de AMAI ATELIER',
    online: '¡Hola! · En línea',
    greeting:
      '¡Hola! ¡Bienvenido/a a AMAI ATELIER! 👋\n\n¡Konnichiwa! Soy Neko, tu asistente virtual. Elige una opción para descubrir productos oficiales o resolver dudas sobre envíos y pedidos:',
    quickReplies: [
      'Ver destacados',
      'Demon Slayer',
      'Hatsune Miku',
      'Peluches y llaveros',
      'Envíos y devoluciones',
      'Métodos de pago',
      'Contactar con la tienda',
    ],
    chooseOptionHint: 'Elige una opción del chat para continuar',
    backToMenu: 'Menú principal',
    viewBtn: 'Ver',
    addBtn: 'Añadir',
    infoBtn: 'Consultar',
    priceOnRequest: 'Precio a consultar',
    contactBtn: 'Ir al formulario de contacto',
    reset: 'Reiniciar chat',
  },
  en: {
    title: 'Neko Assistant',
    subtitle: 'AMAI ATELIER Virtual Assistant',
    online: 'Hello! · Online',
    greeting:
      'Hello! Welcome to AMAI ATELIER! 👋\n\nKonnichiwa! I’m Neko, your virtual assistant. Choose an option below to explore official merchandise or check shipping and payment details:',
    quickReplies: [
      'View featured',
      'Demon Slayer',
      'Hatsune Miku',
      'Plushies & keychains',
      'Shipping & returns',
      'Payment methods',
      'Contact the store',
    ],
    chooseOptionHint: 'Tap an option above to continue',
    backToMenu: 'Main menu',
    viewBtn: 'View',
    addBtn: 'Add',
    infoBtn: 'Inquire',
    priceOnRequest: 'Price on request',
    contactBtn: 'Go to Contact form',
    reset: 'Reset chat',
  },
};

export const NekoAssistant: React.FC<NekoAssistantProps> = ({
  language,
  currency,
  onSelectProduct,
  onQuickAdd,
  onRequestInfo,
  onGoToContact,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatLang, setChatLang] = useState<Language>(language);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'model',
      text: NEKO_UI[language].greeting,
      suggestedReplies: NEKO_UI[language].quickReplies,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const ui = NEKO_UI[chatLang];

  useEffect(() => {
    setChatLang(language);
  }, [language]);

  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome') {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: NEKO_UI[chatLang].greeting,
          suggestedReplies: NEKO_UI[chatLang].quickReplies,
        },
      ]);
    }
  }, [chatLang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: NEKO_UI[chatLang].greeting,
        suggestedReplies: NEKO_UI[chatLang].quickReplies,
      },
    ]);
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const reply = getNekoResponse(trimmed, chatLang, currency);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      role: 'model',
      text: reply.text,
      recommendedProducts: reply.recommendedProducts,
      suggestedReplies: reply.suggestedReplies,
      showContactAction: reply.showContactAction,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const goToContact = () => {
    setIsOpen(false);
    if (onGoToContact) {
      onGoToContact();
      return;
    }
    const el = document.getElementById('contacte');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-2.5 sm:mb-3 w-[calc(100vw-1.5rem)] sm:w-[360px] lg:w-[400px] h-[520px] lg:h-[560px] max-h-[75vh] sm:max-h-[80vh] bg-white rounded-2xl border border-[#80A1D4]/30 shadow-2xl flex flex-col overflow-hidden">
          {/* Header — Soft Blue + Transparent Logo */}
          <div className="bg-[#80A1D4] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/amai_logo_transparent.png"
                  alt="Neko Assistant"
                  className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#80A1D4]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-bold leading-none truncate">
                    {ui.title}
                  </h3>
                  <span className="text-[10px] font-bold text-white/90 uppercase tracking-wider">
                    · {ui.online}
                  </span>
                </div>
                <p className="text-[11px] text-white/85 truncate mt-1">{ui.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <div className="flex items-center bg-white/15 rounded-md p-0.5 text-[10px] font-bold">
                {(['ca', 'es', 'en'] as Language[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => setChatLang(code)}
                    className={`px-1.5 py-0.5 rounded uppercase transition-colors ${
                      chatLang === code
                        ? 'bg-[#FC8184] text-white'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <button
                onClick={handleReset}
                title={ui.reset}
                aria-label={ui.reset}
                className="p-1.5 text-white/85 hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Tancar xat"
                className="p-1.5 text-white/85 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const isLastBot = !isUser && idx === messages.length - 1;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-[#80A1D4] text-white rounded-br-sm'
                        : 'bg-white text-[#1E293B] border border-[#E2E8F0] rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>

                  {/* Direct Contact Button when assistant guides to human support */}
                  {msg.showContactAction && (
                    <button
                      onClick={goToContact}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#80A1D4]/15 border border-[#80A1D4]/40 text-[#1E293B] hover:bg-[#80A1D4] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{ui.contactBtn}</span>
                    </button>
                  )}

                  {/* Real Catalog Product Cards */}
                  {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                    <div className="w-full space-y-2">
                      {msg.recommendedProducts.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white rounded-xl border border-[#80A1D4]/30 p-2.5 flex items-center gap-3 shadow-2xs hover:border-[#80A1D4] transition-colors"
                        >
                          <div
                            onClick={() => onSelectProduct(product)}
                            className="w-14 h-14 rounded-lg bg-white border border-[#80A1D4]/15 overflow-hidden shrink-0 cursor-pointer"
                          >
                            <ProductImage
                              src={product.images[0]}
                              alt={getProductTitle(product, chatLang)}
                              imageCrop={product.imageCrop}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold text-[#FC8184] truncate">
                              {product.animeName} · {product.sku}
                            </p>
                            <h4
                              onClick={() => onSelectProduct(product)}
                              className="font-serif text-sm font-bold text-[#1E293B] truncate cursor-pointer hover:text-[#FC8184]"
                            >
                              {getProductTitle(product, chatLang)}
                            </h4>
                            <div className="flex items-center justify-between gap-2 mt-1">
                              <span className="text-xs font-bold text-[#80A1D4]">
                                {product.priceEur !== undefined
                                  ? formatPrice(product.priceEur, currency)
                                  : ui.priceOnRequest}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => onSelectProduct(product)}
                                  className="px-2 py-1 rounded border border-[#80A1D4]/30 text-[10px] font-semibold text-[#1E293B] hover:border-[#80A1D4] inline-flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" />
                                  {ui.viewBtn}
                                </button>
                                {product.priceEur !== undefined &&
                                product.availability === 'in_stock' ? (
                                  <button
                                    onClick={() => onQuickAdd(product)}
                                    className="px-2 py-1 rounded bg-[#80A1D4] hover:bg-[#FC8184] text-white text-[10px] font-semibold inline-flex items-center gap-1 transition-colors"
                                  >
                                    <ShoppingBag className="w-3 h-3" />
                                    {ui.addBtn}
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setIsOpen(false);
                                      onRequestInfo(product);
                                    }}
                                    className="px-2 py-1 rounded bg-[#FC8184] hover:bg-[#80A1D4] text-white text-[10px] font-semibold transition-colors"
                                  >
                                    {ui.infoBtn}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quick Replies */}
                  {isLastBot && msg.suggestedReplies && msg.suggestedReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestedReplies.map((chip, cIdx) => (
                        <button
                          key={cIdx}
                          onClick={() => sendMessage(chip)}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#1E293B] hover:bg-[#80A1D4] hover:text-white hover:border-[#80A1D4] transition-colors"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer Bar (guided option mode without typing input) */}
          <div className="px-4 py-2.5 bg-white border-t border-[#80A1D4]/20 flex items-center justify-between gap-2 shrink-0">
            <span className="text-[11px] text-[#64748B] truncate">{ui.chooseOptionHint}</span>
            {messages.length > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#80A1D4]/30 text-[11px] font-semibold text-[#1E293B] hover:border-[#80A1D4] hover:text-[#80A1D4] transition-colors shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{ui.backToMenu}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating Launcher */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Obrir Neko Assistant"
        className="group flex items-center gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:pl-3 sm:pr-4 sm:py-2 rounded-full bg-[#80A1D4] hover:bg-[#FC8184] text-white shadow-xl border-2 border-white transition-all duration-300"
      >
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shrink-0">
          <img
            src="/assets/aistudio/amai_logo_transparent.png"
            alt="Neko Assistant"
            className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#80A1D4]" />
        </div>
        <div className="hidden sm:block text-left leading-tight">
          <span className="block text-xs font-bold tracking-wide">{ui.title}</span>
          <span className="block text-[10px] text-white/90 font-semibold">
            {isOpen ? '×' : ui.online}
          </span>
        </div>
        <span className="sm:hidden text-[11px] font-bold tracking-wide pr-0.5">Neko</span>
        {!isOpen && (
          <MessageCircle className="hidden sm:block w-4 h-4 text-white/90 group-hover:text-white ml-0.5" />
        )}
      </button>
    </div>
  );
};
