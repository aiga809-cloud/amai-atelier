import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, MessageSquare, Check } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { getProductTitle, getProductDescription } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  language: Language;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onRequestInfo: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  language,
  currency,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onBuyNow,
  onRequestInfo,
}) => {
  const t = TRANSLATIONS[language];
  const [justAdded, setJustAdded] = useState(false);
  const title = getProductTitle(product, language);
  const desc = getProductDescription(product, language);
  const isAvailableToBuy =
    product.priceEur !== undefined && product.availability === 'in_stock';

  const handleCardQuickAdd = () => {
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const availabilityLabel =
    product.availability === 'in_stock'
      ? t.catalog.statusInStock
      : product.availability === 'on_request'
      ? t.catalog.statusOnRequest
      : t.catalog.statusPending;

  return (
    <article className="group bg-white rounded-xl border border-[#80A1D4]/35 hover:border-[#80A1D4] shadow-[0_2px_10px_rgba(128,161,212,0.12)] hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Pure White Product Photo Frame */}
      <div className="relative bg-white p-3 border-b border-[#80A1D4]/15">
        <div
          onClick={() => onSelectProduct(product)}
          className="relative aspect-square w-full bg-white rounded-lg overflow-hidden cursor-pointer"
        >
          <ProductImage
            src={product.images[0]}
            alt={title}
            imageCrop={product.imageCrop}
            imgClassName="group-hover:scale-105"
          />
        </div>

        {/* Status tag in brand Pink */}
        <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none">
          {product.isNew && (
            <span className="bg-[#FC8184] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
              {t.catalog.newBadge}
            </span>
          )}
        </div>

        {/* Wishlist & Consult */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label="Favorits"
            className={`w-8 h-8 rounded-full flex items-center justify-center border shadow-2xs transition-colors ${
              isWishlisted
                ? 'bg-[#FC8184] border-[#FC8184] text-white'
                : 'bg-white border-[#80A1D4]/30 text-[#1E293B] hover:border-[#FC8184] hover:text-[#FC8184]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            aria-label={t.catalog.viewProduct}
            className="w-8 h-8 rounded-full bg-white border border-[#80A1D4]/30 text-[#1E293B] hover:border-[#80A1D4] hover:text-[#80A1D4] flex items-center justify-center shadow-2xs transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-sans font-semibold mb-1">
            <span className="text-[#FC8184] truncate">{product.animeName}</span>
            <span className="text-[#94A3B8] font-mono text-[10px] shrink-0">{product.sku}</span>
          </div>
          <h3
            onClick={() => onSelectProduct(product)}
            className="font-serif text-lg font-bold text-[#1E293B] leading-snug cursor-pointer hover:text-[#FC8184] transition-colors line-clamp-2"
          >
            {title}
          </h3>
          <p className="font-sans text-xs text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">
            {desc}
          </p>
        </div>

        <div className="pt-3 border-t border-[#80A1D4]/15 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-sans text-base sm:text-lg font-bold text-[#FC8184]">
              {product.priceEur !== undefined
                ? formatPrice(product.priceEur, currency)
                : t.catalog.priceOnRequest}
            </span>
            <span
              className={`text-[11px] font-sans font-semibold ${
                product.availability === 'in_stock' ? 'text-[#80A1D4]' : 'text-[#64748B]'
              }`}
            >
              {availabilityLabel}
            </span>
          </div>

          {/* Commercial Action Buttons */}
          {isAvailableToBuy ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onBuyNow(product)}
                className="py-2 px-2.5 rounded-md bg-[#FC8184] hover:bg-[#80A1D4] text-white text-[11px] font-sans font-semibold transition-colors"
              >
                {t.catalog.buyNow}
              </button>
              <button
                onClick={handleCardQuickAdd}
                className={`py-2 px-2.5 rounded-md text-[11px] font-sans font-semibold flex items-center justify-center gap-1 transition-colors ${
                  justAdded
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-[#80A1D4] hover:bg-[#FC8184] text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {language === 'es'
                        ? 'En la cesta'
                        : language === 'en'
                        ? 'In cart'
                        : 'A la cistella'}
                    </span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t.catalog.addToCart}</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectProduct(product)}
                className="py-2 px-2.5 rounded-md border border-[#80A1D4] text-[#80A1D4] hover:bg-[#80A1D4] hover:text-white text-[11px] font-sans font-semibold transition-colors"
              >
                {t.catalog.viewProduct}
              </button>
              <button
                onClick={() => onRequestInfo(product)}
                className="py-2 px-2.5 rounded-md bg-[#FC8184] hover:bg-[#80A1D4] text-white text-[11px] font-sans font-semibold flex items-center justify-center gap-1 transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                <span className="truncate">{t.catalog.requestInfo}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
