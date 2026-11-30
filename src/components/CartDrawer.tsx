import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, Info } from 'lucide-react';
import { CartItem, Currency, Language } from '../types';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { getProductTitle } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  language: Language;
  currency: Currency;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  language,
  currency,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const t = TRANSLATIONS[language];
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  if (!isOpen) return null;

  const subtotalEur = items.reduce(
    (sum, item) => sum + (item.product.priceEur ?? 0) * item.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#70502E]/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E86F68]" />
            <h2 className="font-serif text-xl font-bold text-[#70502E]">{t.cart.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tancar"
            className="p-1.5 rounded-full hover:bg-white text-[#70502E] hover:text-[#E86F68]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#CBD5E1] mx-auto" />
              <p className="text-sm font-semibold text-[#475569]">{t.cart.empty}</p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-md bg-[#70502E] text-white text-xs font-semibold hover:bg-[#E86F68]"
              >
                {t.cart.emptyCta}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-xl bg-white border border-[#E2E8F0]"
              >
                <div className="w-20 h-20 rounded-lg bg-white border border-[#F1F5F9] overflow-hidden shrink-0 p-1">
                  <ProductImage
                    src={item.product.images[0]}
                    alt={getProductTitle(item.product, language)}
                    imageCrop={item.product.imageCrop}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#70502E] truncate">
                      {getProductTitle(item.product, language)}
                    </h4>
                    <p className="text-[11px] text-[#64748B] truncate">
                      {[item.selectedVariant, item.product.sku].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#E2E8F0] rounded bg-[#F8FAFC]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-[#70502E] hover:text-[#E86F68]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-[#70502E] hover:text-[#E86F68]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#70502E]">
                        {item.product.priceEur !== undefined
                          ? formatPrice(item.product.priceEur * item.quantity, currency)
                          : t.catalog.priceOnRequest}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#94A3B8] hover:text-[#E86F68]"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
            <div className="flex justify-between text-base font-bold text-[#70502E]">
              <span>{t.cart.subtotal}</span>
              <span>{formatPrice(subtotalEur, currency)}</span>
            </div>

            <button
              onClick={() => setShowCheckoutNotice(true)}
              className="w-full py-3 rounded-md bg-[#70502E] hover:bg-[#E86F68] text-white text-sm font-semibold transition-colors"
            >
              {t.cart.checkout}
            </button>

            {showCheckoutNotice && (
              <div className="p-3 rounded-lg bg-white border border-[#E2E8F0] text-[11px] text-[#475569] flex items-start gap-2 leading-relaxed">
                <Info className="w-4 h-4 text-[#E86F68] shrink-0 mt-0.5" />
                <span>{t.cart.checkoutNotice}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
