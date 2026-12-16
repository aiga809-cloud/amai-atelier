import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { getProductTitle } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currency: Currency;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  language,
  currency,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.nameEs.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.animeName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  const placeholder =
    language === 'es'
      ? 'Buscar llaveros, peluches, SKU, Demon Slayer, Hatsune Miku...'
      : language === 'en'
      ? 'Search keychains, plushies, SKU, Demon Slayer, Hatsune Miku...'
      : 'Cerca clauers, peluixos, SKU, Demon Slayer, Hatsune Miku...';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#1E293B]/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#80A1D4]/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#80A1D4]/25 flex items-center gap-3 bg-[#80A1D4]/10">
          <Search className="w-5 h-5 text-[#80A1D4] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm text-[#1E293B] focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Tancar"
            className="p-1.5 rounded-full hover:bg-white text-[#1E293B] hover:text-[#FC8184]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-[65vh] overflow-y-auto divide-y divide-[#80A1D4]/15 bg-white">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#475569]">
              {t.catalog.noResults}
            </p>
          ) : (
            results.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full py-3 px-2 flex items-center gap-3.5 text-left hover:bg-[#80A1D4]/10 rounded-lg transition-colors"
              >
                <div className="w-14 h-14 rounded-lg bg-white border border-[#80A1D4]/25 overflow-hidden shrink-0 p-1">
                  <ProductImage
                    src={product.images[0]}
                    alt={getProductTitle(product, language)}
                    imageCrop={product.imageCrop}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-semibold text-[#FC8184]">
                    {product.animeName} · {product.sku}
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#1E293B] truncate">
                    {getProductTitle(product, language)}
                  </h4>
                </div>
                <span className="text-sm font-bold text-[#FC8184] shrink-0">
                  {product.priceEur !== undefined
                    ? formatPrice(product.priceEur, currency)
                    : t.catalog.priceOnRequest}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
