import React from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { getProductTitle } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  language: Language;
  currency: Currency;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onRequestInfo: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  language,
  currency,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onRequestInfo,
}) => {
  const t = TRANSLATIONS[language];
  if (!isOpen) return null;

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E293B]/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#80A1D4]/30 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[#80A1D4]/25 flex items-center justify-between bg-[#80A1D4] text-white">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-white fill-white" />
            <h2 className="font-serif text-xl font-bold text-white">{t.wishlist.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tancar"
            className="p-1.5 rounded-full hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-3 bg-white">
          {wishlistProducts.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Heart className="w-10 h-10 text-[#80A1D4]/60 mx-auto" />
              <p className="text-sm text-[#475569]">{t.wishlist.empty}</p>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-md bg-[#80A1D4] text-white text-xs font-semibold hover:bg-[#FC8184] transition-colors"
              >
                {t.wishlist.explore}
              </button>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-white border border-[#80A1D4]/30"
              >
                <div
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="w-16 h-16 rounded-lg bg-white border border-[#80A1D4]/15 overflow-hidden cursor-pointer shrink-0 p-1"
                >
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
                  <h4
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="font-serif text-base font-bold text-[#1E293B] truncate cursor-pointer hover:text-[#FC8184]"
                  >
                    {getProductTitle(product, language)}
                  </h4>
                  <span className="text-sm font-bold text-[#FC8184]">
                    {product.priceEur !== undefined
                      ? formatPrice(product.priceEur, currency)
                      : t.catalog.priceOnRequest}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {product.priceEur !== undefined && product.availability === 'in_stock' ? (
                    <button
                      onClick={() => onQuickAdd(product)}
                      className="px-3 py-2 rounded-md bg-[#80A1D4] hover:bg-[#FC8184] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.catalog.addToCart}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        onClose();
                        onRequestInfo(product);
                      }}
                      className="px-3 py-2 rounded-md bg-[#FC8184] hover:bg-[#80A1D4] text-white text-xs font-semibold transition-colors"
                    >
                      {t.catalog.requestInfo}
                    </button>
                  )}
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className="p-2 text-[#1E293B] hover:bg-[#80A1D4]/10 rounded-md"
                    aria-label="Treure de favorits"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
