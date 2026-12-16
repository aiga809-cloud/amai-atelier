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
      className="fixed inset-0 z-50 flex justify-end bg-[#1E293B]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#80A1D4]/25 flex items-center justify-between bg-[#80A1D4] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-white" />
            <h2 className="font-serif text-xl font-bold text-white">{t.cart.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tancar"
            className="p-1.5 rounded-full hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-white">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#80A1D4]/60 mx-auto" />
              <p className="text-sm font-semibold text-[#475569]">{t.cart.empty}</p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-md bg-[#80A1D4] text-white text-xs font-semibold hover:bg-[#FC8184] transition-colors"
              >
                {t.cart.emptyCta}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-xl bg-white border border-[#80A1D4]/30"
              >
                <div className="w-20 h-20 rounded-lg bg-white border border-[#80A1D4]/15 overflow-hidden shrink-0 p-1">
                  <ProductImage
                    src={item.product.images[0]}
                    alt={getProductTitle(item.product, language)}
                    imageCrop={item.product.imageCrop}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#1E293B] truncate">
                      {getProductTitle(item.product, language)}
                    </h4>
                    <p className="text-[11px] text-[#64748B] truncate">
                      {[item.selectedVariant, item.product.sku].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#80A1D4]/30 rounded bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-[#1E293B] hover:text-[#80A1D4]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-[#1E293B] hover:text-[#80A1D4]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#FC8184]">
                        {item.product.priceEur !== undefined
                          ? formatPrice(item.product.priceEur * item.quantity, currency)
                          : t.catalog.priceOnRequest}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#94A3B8] hover:text-[#FC8184]"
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
          <div className="p-5 border-t border-[#80A1D4]/25 bg-[#80A1D4]/10 space-y-3">
            <div className="flex justify-between text-base font-bold text-[#1E293B]">
              <span>{t.cart.subtotal}</span>
              <span className="text-[#FC8184]">{formatPrice(subtotalEur, currency)}</span>
            </div>

            <button
              onClick={() => setShowCheckoutNotice(true)}
              className="w-full py-3 rounded-md bg-[#80A1D4] hover:bg-[#FC8184] text-white text-sm font-semibold transition-colors"
            >
              {t.cart.checkout}
            </button>

            {showCheckoutNotice && (
              <div className="p-3 rounded-lg bg-white border border-[#80A1D4]/25 text-[11px] text-[#475569] flex items-start gap-2 leading-relaxed">
                <Info className="w-4 h-4 text-[#80A1D4] shrink-0 mt-0.5" />
                <span>{t.cart.checkoutNotice}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
