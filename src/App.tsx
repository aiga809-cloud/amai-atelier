import { useState, useEffect } from 'react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { AnimeSeriesId, CartItem, CategoryId, Currency, Language, Product, TabId } from './types';
import { PRODUCTS } from './data/products';
import { getProductTitle } from './utils/nekoEngine';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NoveltiesSection } from './components/NoveltiesSection';
import { ProductCatalog } from './components/ProductCatalog';
import { SpecialCollections } from './components/SpecialCollections';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AboutSection } from './components/AboutSection';
import { JournalSection } from './components/JournalSection';
import { ContactFaqSection } from './components/ContactFaqSection';
import { OrderTrackingSection } from './components/OrderTrackingSection';
import { CartDrawer } from './components/CartDrawer';
import { WishlistModal } from './components/WishlistModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { NekoAssistant } from './components/NekoAssistant';

export function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('amai_lang_v4');
    if (saved === 'ca' || saved === 'es' || saved === 'en') {
      return saved;
    }
    return 'ca';
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('amai_currency');
    if (saved === 'EUR' || saved === 'USD' || saved === 'GBP' || saved === 'JPY') {
      return saved;
    }
    return 'EUR';
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('amai_cart_v4');
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        // Keep only items that still exist in current catalog
        return parsed.filter((ci) => PRODUCTS.some((p) => p.id === ci.product?.id));
      }
    } catch {
      // Ignore parse error
    }
    return [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('amai_wishlist_v4');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return ['peluix-hatsune-miku-30cm', 'minifigures-chokorin-demon-slayer'];
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCategoryNav, setSelectedCategoryNav] = useState<CategoryId | 'all' | undefined>(
    undefined
  );
  const [selectedAnimeNav, setSelectedAnimeNav] = useState<AnimeSeriesId | 'all' | undefined>(
    undefined
  );
  const [contactSubject, setContactSubject] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabId>('inici');
  const [cartToast, setCartToast] = useState<{
    title: string;
    image: string;
    key: number;
  } | null>(null);

  const navigateToTab = (tab: TabId, scrollToId?: string) => {
    setActiveTab(tab);
    if (scrollToId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollToId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    localStorage.setItem('amai_lang_v4', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('amai_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('amai_cart_v4', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('amai_wishlist_v4', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (!cartToast) return;
    const timer = window.setTimeout(() => {
      setCartToast(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [cartToast]);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, quantity: number = 1, variant?: string) => {
    const resolvedVariant = variant || product.variants?.[0];
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVariant === resolvedVariant
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          product,
          quantity,
          selectedVariant: resolvedVariant,
        },
      ];
    });
    setCartToast({
      title: getProductTitle(product, language),
      image: product.images[0],
      key: Date.now(),
    });
  };

  const handleBuyNow = (product: Product, quantity: number = 1, variant?: string) => {
    handleAddToCart(product, quantity, variant);
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, 1, product.variants?.[0]);
  };

  const handleRequestInfo = (product: Product) => {
    const title = getProductTitle(product, language);
    const prefix =
      language === 'es'
        ? 'Solicitud de información'
        : language === 'en'
        ? 'Information request'
        : 'Sol·licitud d’informació';
    setContactSubject(`${prefix}: ${title} (${product.sku})`);
    navigateToTab('contacte');
  };

  const handleUpdateCartQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== itemId) return item;
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleSelectAnimeFromGrid = (animeId: AnimeSeriesId) => {
    setSelectedAnimeNav(animeId);
    setSelectedCategoryNav('all');
    navigateToTab('productes', 'productes');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B] font-sans">
      <Navbar
        language={language}
        setLanguage={setLanguage}
        currency={currency}
        setCurrency={setCurrency}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'inici' && (
          <>
            <Hero
              language={language}
              currency={currency}
              onSelectProduct={setSelectedProduct}
              onNavigateTab={navigateToTab}
            />

            <NoveltiesSection
              language={language}
              currency={currency}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
              onQuickAdd={handleQuickAdd}
              onBuyNow={handleBuyNow}
              onRequestInfo={handleRequestInfo}
              onNavigateTab={navigateToTab}
            />
          </>
        )}

        {activeTab === 'productes' && (
          <>
            <ProductCatalog
              language={language}
              currency={currency}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
              onQuickAdd={handleQuickAdd}
              onBuyNow={handleBuyNow}
              onRequestInfo={handleRequestInfo}
              selectedCategoryNav={selectedCategoryNav}
              selectedAnimeNav={selectedAnimeNav}
            />

            <SpecialCollections
              language={language}
              onSelectAnime={handleSelectAnimeFromGrid}
            />
          </>
        )}

        {activeTab === 'qui-som' && (
          <AboutSection language={language} onNavigateTab={navigateToTab} />
        )}

        {activeTab === 'blog' && <JournalSection language={language} />}

        {activeTab === 'seguimiento' && <OrderTrackingSection language={language} />}

        {activeTab === 'contacte' && (
          <ContactFaqSection
            language={language}
            prefilledSubject={contactSubject}
          />
        )}
      </main>

      <Footer
        language={language}
        onSelectTab={navigateToTab}
        onSelectCategoryNav={(cat) => {
          setSelectedCategoryNav(cat);
          setSelectedAnimeNav('all');
          navigateToTab('productes');
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        language={language}
        currency={currency}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onRequestInfo={handleRequestInfo}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        language={language}
        currency={currency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        language={language}
        currency={currency}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={setSelectedProduct}
        onQuickAdd={handleQuickAdd}
        onRequestInfo={handleRequestInfo}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        language={language}
        currency={currency}
        onSelectProduct={setSelectedProduct}
      />

      {cartToast && (
        <div
          key={cartToast.key}
          role="status"
          aria-live="polite"
          className="fixed top-20 left-3 right-3 sm:left-auto sm:right-6 sm:top-24 z-50 sm:w-80 bg-white border-2 border-[#80A1D4]/50 rounded-xl shadow-xl p-3 flex items-center gap-3 animate-[fadeIn_0.2s_ease-out]"
        >
          <div className="w-11 h-11 rounded-lg bg-white border border-[#80A1D4]/25 p-1 shrink-0 overflow-hidden">
            <img
              src={cartToast.image}
              alt={cartToast.title}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {language === 'es'
                  ? '¡Producto en la cesta!'
                  : language === 'en'
                  ? 'Product added to cart!'
                  : 'Producte a la cistella!'}
              </span>
            </div>
            <p className="text-[11px] text-[#1E293B] font-medium truncate mt-0.5">
              {cartToast.title}
            </p>
            <button
              type="button"
              onClick={() => {
                setCartToast(null);
                setIsCartOpen(true);
              }}
              className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#FC8184] hover:text-[#80A1D4] transition-colors"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>
                {language === 'es'
                  ? 'Ver cesta'
                  : language === 'en'
                  ? 'View cart'
                  : 'Veure cistella'}
              </span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => setCartToast(null)}
            aria-label="Tancar"
            className="p-1 text-[#94A3B8] hover:text-[#1E293B] self-start"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <NekoAssistant
        language={language}
        currency={currency}
        onSelectProduct={setSelectedProduct}
        onQuickAdd={handleQuickAdd}
        onRequestInfo={handleRequestInfo}
        onGoToContact={() => navigateToTab('contacte')}
      />
    </div>
  );
}

export default App;
