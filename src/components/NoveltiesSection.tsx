import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Currency, Language, Product, TabId } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

interface NoveltiesSectionProps {
  language: Language;
  currency: Currency;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onRequestInfo: (product: Product) => void;
  onNavigateTab: (tab: TabId) => void;
}

export const NoveltiesSection: React.FC<NoveltiesSectionProps> = ({
  language,
  currency,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onBuyNow,
  onRequestInfo,
  onNavigateTab,
}) => {
  const t = TRANSLATIONS[language];
  const featuredItems = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section id="destacats" className="py-10 md:py-12 lg:py-16 bg-white border-b border-[#80A1D4]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 mb-6 md:mb-8 lg:mb-10">
          <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[#FC8184]">
              <Sparkles className="w-4 h-4 text-[#FC8184]" />
              <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
                {t.featured.kicker}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FC8184]">
              {t.featured.title}
            </h2>
            <p className="font-sans text-xs sm:text-sm lg:text-base text-[#475569]">
              {t.featured.subtitle}
            </p>
          </div>
          <a
            href="#productes"
            onClick={(e) => {
              e.preventDefault();
              onNavigateTab('productes');
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-bold text-[#80A1D4] hover:text-[#FC8184] transition-colors shrink-0"
          >
            <span>{t.featured.viewCatalog}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featuredItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              currency={currency}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
              onBuyNow={onBuyNow}
              onRequestInfo={onRequestInfo}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
