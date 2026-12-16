import React, { useState, useMemo, useEffect } from 'react';
import { SlidersHorizontal, RotateCcw, PackageOpen } from 'lucide-react';
import { AnimeSeriesId, CategoryId, Currency, Language, Product } from '../types';
import { CATEGORIES_LIST, PRODUCTS } from '../data/products';
import { ANIME_COLLECTIONS } from '../data/collections';
import { TRANSLATIONS } from '../data/translations';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  language: Language;
  currency: Currency;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onRequestInfo: (product: Product) => void;
  selectedCategoryNav?: CategoryId | 'all';
  selectedAnimeNav?: AnimeSeriesId | 'all';
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  language,
  currency,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onBuyNow,
  onRequestInfo,
  selectedCategoryNav,
  selectedAnimeNav,
}) => {
  const t = TRANSLATIONS[language];

  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [activeAnime, setActiveAnime] = useState<AnimeSeriesId | 'all'>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  useEffect(() => {
    if (selectedCategoryNav) {
      setActiveCategory(selectedCategoryNav);
    }
  }, [selectedCategoryNav]);

  useEffect(() => {
    if (selectedAnimeNav) {
      setActiveAnime(selectedAnimeNav);
    }
  }, [selectedAnimeNav]);

  const getCategoryLabel = (cat: (typeof CATEGORIES_LIST)[number]) => {
    if (language === 'es') return cat.nameEs;
    if (language === 'en') return cat.nameEn;
    return cat.nameCa;
  };

  const filteredProducts = useMemo(() => {
    const result = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.categoryId !== activeCategory) return false;
      if (activeAnime !== 'all' && p.animeId !== activeAnime) return false;
      if (inStockOnly && p.availability !== 'in_stock') return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.priceEur ?? 9999) - (b.priceEur ?? 9999));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.priceEur ?? -1) - (a.priceEur ?? -1));
    } else if (sortBy === 'newest') {
      result.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else {
      result.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }

    return result;
  }, [activeCategory, activeAnime, inStockOnly, sortBy]);

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveAnime('all');
    setInStockOnly(false);
    setSortBy('featured');
  };

  return (
    <section id="productes" className="py-10 md:py-12 lg:py-20 bg-white border-b border-[#80A1D4]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-6 md:mb-8 lg:mb-10 space-y-2">
          <div className="flex items-center gap-2 text-[#FC8184]">
            <span className="w-6 h-[2px] bg-[#80A1D4]" />
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
              {t.catalog.kicker}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FC8184]">
            {t.catalog.title}
          </h2>
          <p className="font-sans text-xs sm:text-sm lg:text-base text-[#475569]">
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Category Tabs (single horizontal swipe row on mobile & tablet, wrapped on desktop) */}
        <div className="mb-4 lg:mb-6 flex overflow-x-auto lg:flex-wrap gap-2 pb-1 lg:pb-0 no-scrollbar">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 rounded-md text-xs font-sans font-semibold transition-all border shrink-0 whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-[#80A1D4] text-white border-[#80A1D4]'
                : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:border-[#80A1D4]'
            }`}
          >
            {t.catalog.allCategories}
          </button>
          {CATEGORIES_LIST.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-sans font-semibold transition-all border shrink-0 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#FC8184] text-white border-[#FC8184]'
                    : 'bg-white text-[#1E293B] border-[#80A1D4]/30 hover:border-[#80A1D4]'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="bg-[#80A1D4]/10 rounded-xl border border-[#80A1D4]/30 p-3 lg:p-4 mb-5 lg:mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B]">
              <SlidersHorizontal className="w-4 h-4 text-[#80A1D4]" />
              <span>{t.catalog.animeFilter}:</span>
              <select
                value={activeAnime}
                onChange={(e) => setActiveAnime(e.target.value as AnimeSeriesId | 'all')}
                className="px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
              >
                <option value="all">{t.catalog.allAnime}</option>
                {ANIME_COLLECTIONS.map((anime) => (
                  <option key={anime.id} value={anime.id}>
                    {anime.title}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E293B] cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-[#E2E8F0] accent-[#80A1D4]"
              />
              <span>{t.catalog.inStockOnly}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            <span className="text-xs font-semibold text-[#475569]">
              {filteredProducts.length} {t.catalog.itemsCount}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label={t.catalog.sortBy}
              className="px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="newest">{t.catalog.sortNewest}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
            </select>

            {(activeCategory !== 'all' || activeAnime !== 'all' || inStockOnly) && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#80A1D4] hover:text-[#FC8184] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FC8184]" />
                <span>{t.catalog.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#80A1D4]/10 rounded-xl border border-[#80A1D4]/30 p-12 text-center space-y-3">
            <PackageOpen className="w-10 h-10 text-[#FC8184] mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-[#FC8184]">
              {t.catalog.noResults}
            </h3>
            <p className="font-sans text-sm text-[#475569] max-w-md mx-auto">
              {t.catalog.noResultsDesc}
            </p>
            <button
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#80A1D4] text-white text-xs font-semibold hover:bg-[#FC8184] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.catalog.clearFilters}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map((product) => (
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
        )}
      </div>
    </section>
  );
};
