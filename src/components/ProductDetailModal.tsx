import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  MessageSquare,
  Minus,
  Plus,
} from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import { getProductTitle, getProductDescription } from '../utils/nekoEngine';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  language: Language;
  currency: Currency;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
  onBuyNow: (product: Product, quantity: number, variant?: string) => void;
  onRequestInfo: (product: Product) => void;
  onOpenCart: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  language,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onRequestInfo,
  onOpenCart,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0]);
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [product]);

  if (!product) return null;

  const title = getProductTitle(product, language);
  const desc = getProductDescription(product, language);
  const isAvailableToBuy =
    product.priceEur !== undefined && product.availability === 'in_stock';

  const availabilityLabel =
    product.availability === 'in_stock'
      ? t.catalog.statusInStock
      : product.availability === 'on_request'
      ? t.catalog.statusOnRequest
      : t.catalog.statusPending;

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedVariant);
    setAddedFeedback(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#70502E]/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-auto grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Tancar"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white border border-[#E2E8F0] text-[#70502E] hover:text-[#E86F68] flex items-center justify-center shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Pure White Image Column */}
        <div className="md:col-span-6 bg-white p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#F1F5F9]">
          <div className="relative aspect-square w-full bg-white rounded-xl border border-[#F1F5F9] overflow-hidden p-2">
            <ProductImage
              src={product.images[0]}
              alt={title}
              imageCrop={product.imageCrop}
            />
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-[#87633C] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#E86F68] shrink-0" />
            <span>{product.officialLicense}</span>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5 max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="text-[#E86F68] uppercase tracking-wider">
                {product.animeName}
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#87633C]">{product.categoryName}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#70502E] leading-tight">
              {title}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#70502E]">
                {product.priceEur !== undefined
                  ? formatPrice(product.priceEur, currency)
                  : t.catalog.priceOnRequest}
              </span>
              <span
                className={`text-xs font-semibold ${
                  product.availability === 'in_stock' ? 'text-[#87633C]' : 'text-[#E86F68]'
                }`}
              >
                {availabilityLabel}
              </span>
            </div>

            <p className="text-sm text-[#475569] leading-relaxed">{desc}</p>
            <p className="text-xs text-[#64748B] leading-relaxed">{product.longDescription}</p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#70502E]">
                  {t.productModal.selectVariant}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                        selectedVariant === variant
                          ? 'bg-[#70502E] text-white border-[#70502E]'
                          : 'bg-white text-[#70502E] border-[#E2E8F0] hover:border-[#E86F68]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Technical & Reference Specs (SKU, Ref, Material, Dimensions, Weight) */}
            <div className="bg-[#F8FAFC] rounded-lg p-3.5 border border-[#E2E8F0] space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#70502E]">{t.productModal.refLabel}:</span>
                <span className="text-[#475569] font-mono">{product.internalRef}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#70502E]">{t.productModal.skuLabel}:</span>
                <span className="text-[#475569] font-mono">{product.sku}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#70502E]">{t.productModal.materials}:</span>
                <span className="text-[#475569] text-right">{product.materials}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#70502E]">{t.productModal.dimensions}:</span>
                <span className="text-[#475569] text-right">{product.dimensions}</span>
              </div>
              {product.weightApprox && (
                <div className="flex justify-between gap-2">
                  <span className="font-semibold text-[#70502E]">{t.productModal.weight}:</span>
                  <span className="text-[#475569] text-right">{product.weightApprox}</span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#70502E]">{t.productModal.origin}:</span>
                <span className="text-[#475569] text-right">{product.origin}</span>
              </div>
              <div className="pt-1.5 border-t border-[#E2E8F0] flex items-start gap-1.5 text-[#87633C]">
                <Truck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#E86F68]" />
                <span>{t.productModal.shippingNote}</span>
              </div>
            </div>
          </div>

          {/* Commercial Actions */}
          <div className="pt-3 border-t border-[#F1F5F9] space-y-2.5">
            {isAvailableToBuy ? (
              <>
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center border border-[#E2E8F0] rounded-md bg-[#F8FAFC]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 text-[#70502E] hover:text-[#E86F68]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold text-[#70502E]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-[#70502E] hover:text-[#E86F68]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      onBuyNow(product, quantity, selectedVariant);
                      onClose();
                    }}
                    className="flex-1 py-3 px-4 rounded-md bg-[#E86F68] hover:bg-[#70502E] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    {t.catalog.buyNow}
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className={`p-3 rounded-md border transition-colors ${
                      isWishlisted
                        ? 'bg-[#E86F68] border-[#E86F68] text-white'
                        : 'bg-white border-[#E2E8F0] text-[#70502E] hover:border-[#E86F68]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleAdd}
                    className="py-2.5 px-3 rounded-md bg-[#70502E] hover:bg-[#87633C] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.productModal.addedToCart}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t.catalog.addToCart}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onRequestInfo(product);
                    }}
                    className="py-2.5 px-3 rounded-md border border-[#70502E] text-[#70502E] hover:bg-[#FFF1F2] hover:border-[#E86F68] hover:text-[#E86F68] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t.catalog.requestInfo}</span>
                  </button>
                </div>

                {addedFeedback && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenCart();
                    }}
                    className="w-full py-1.5 text-xs font-bold text-[#E86F68] hover:underline"
                  >
                    {t.productModal.viewInCart} →
                  </button>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    onClose();
                    onRequestInfo(product);
                  }}
                  className="flex-1 py-3 px-4 rounded-md bg-[#E86F68] hover:bg-[#70502E] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.catalog.requestInfo}</span>
                </button>
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`p-3 rounded-md border transition-colors ${
                    isWishlisted
                      ? 'bg-[#E86F68] border-[#E86F68] text-white'
                      : 'bg-white border-[#E2E8F0] text-[#70502E] hover:border-[#E86F68]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
