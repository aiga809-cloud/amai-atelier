import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Globe2 } from 'lucide-react';
import { Currency, Language, Product, TabId } from '../types';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { PRODUCTS } from '../data/products';
import { ProductImage } from './ProductImage';
import { getProductTitle } from '../utils/nekoEngine';

interface HeroProps {
  language: Language;
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onNavigateTab: (tab: TabId) => void;
}

export const Hero: React.FC<HeroProps> = ({ language, currency, onSelectProduct, onNavigateTab }) => {
  const t = TRANSLATIONS[language];
  const heroProducts = [
    PRODUCTS[3], // Hatsune Miku Plush 30cm (white bg)
    PRODUCTS[5], // Demon Slayer Chokorin Mini Figures (white bg)
    PRODUCTS[0], // Re:Zero Acrylic Keychains (white bg)
    PRODUCTS[8], // Jujutsu Kaisen Toji Wall Scroll (white bg)
  ];

  return (
    <section
      id="inici"
      className="relative overflow-hidden bg-white border-b border-[#E2E8F0]"
    >
      {/* Subtle pink glow behind white hero */}
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-[#FFF1F2] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#E2CEB1] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-7 md:py-10 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
          {/* Left Commercial Copy */}
          <div className="md:col-span-6 space-y-2.5 sm:space-y-4 lg:space-y-6">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="w-6 sm:w-8 h-[2px] bg-[#E86F68]" />
              <span className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E86F68]">
                {t.hero.kicker}
              </span>
            </div>

            <h1 className="font-serif text-[1.65rem] sm:text-3xl md:text-4xl lg:text-[3.4rem] font-bold text-[#70502E] leading-[1.08] tracking-tight">
              {t.hero.title}
            </h1>

            <p className="font-sans text-xs sm:text-sm lg:text-lg text-[#475569] leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-3 lg:line-clamp-none">
              {t.hero.subtitle}
            </p>

            {/* Commercial CTAs */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 pt-0.5 sm:pt-2">
              <a
                href="#productes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTab('productes');
                }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-md bg-[#70502E] text-white font-sans font-semibold text-xs sm:text-sm hover:bg-[#E86F68] transition-colors shadow-sm"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#destacats"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-md bg-white border-2 border-[#70502E]/20 text-[#70502E] font-sans font-semibold text-xs sm:text-sm hover:border-[#E86F68] hover:text-[#E86F68] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E86F68]" />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Trust Strip (shown inline on tablet/desktop, below images on mobile) */}
            <div className="hidden md:grid pt-4 lg:pt-5 border-t border-[#E2E8F0] grid-cols-1 lg:grid-cols-2 gap-2.5 lg:gap-3 text-xs font-sans">
              <div className="flex items-center gap-2 text-[#70502E] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#70502E] shrink-0" />
                <span>{t.hero.licenseBadge}</span>
              </div>
              <div className="flex items-center gap-2 text-[#70502E] font-medium">
                <Globe2 className="w-4 h-4 text-[#E86F68] shrink-0" />
                <span>{t.hero.shippingBadge}</span>
              </div>
            </div>
          </div>

          {/* Right White-Background Real Anime Products Showcase */}
          <div className="md:col-span-6">
            <div className="bg-[#F8FAFC] rounded-2xl p-2.5 sm:p-3.5 lg:p-5 border border-[#E2E8F0]">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:gap-3.5">
                {heroProducts.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectProduct(item)}
                    className="group text-left bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:border-[#E86F68] transition-all shadow-2xs"
                  >
                    <div className="aspect-[4/3] lg:aspect-square bg-white p-1.5 sm:p-2">
                      <ProductImage
                        src={item.images[0]}
                        alt={getProductTitle(item, language)}
                        imageCrop={item.imageCrop}
                        imgClassName="group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 py-1.5 sm:p-2.5 border-t border-[#F1F5F9] flex items-center justify-between gap-1.5 sm:gap-2 bg-white">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#70502E] truncate">
                        {item.animeName}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold text-[#E86F68] shrink-0">
                        {item.priceEur !== undefined
                          ? formatPrice(item.priceEur, currency)
                          : t.catalog.priceOnRequest}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-2.5 sm:mt-3.5 flex items-center justify-between gap-2 px-1">
                <span className="text-[10px] sm:text-xs font-medium text-[#475569] truncate">
                  Good Smile · Banpresto · Popbuddies · Studio Ghibli
                </span>
                <a
                  href="#productes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTab('productes');
                  }}
                  className="text-[11px] sm:text-xs font-bold text-[#70502E] hover:text-[#E86F68] inline-flex items-center gap-1 shrink-0"
                >
                  <span>{t.hero.catalogLink}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Mobile Trust Strip neatly below the product images */}
            <div className="md:hidden mt-3.5 pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-sans">
              <div className="flex items-center gap-2 text-[#70502E] font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#70502E] shrink-0" />
                <span>{t.hero.licenseBadge}</span>
              </div>
              <div className="flex items-center gap-2 text-[#70502E] font-medium">
                <Globe2 className="w-3.5 h-3.5 text-[#E86F68] shrink-0" />
                <span>{t.hero.shippingBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
