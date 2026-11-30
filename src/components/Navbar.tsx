import React, { useState, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Globe,
  Coins,
  ChevronDown,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Currency, Language, TabId } from '../types';
import { CURRENCIES, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  cartCount: number;
  wishlistCount: number;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
}

const LANGUAGE_LABELS: Record<Language, string> = {
  ca: 'CAT',
  es: 'ESP',
  en: 'ENG',
};

export const Navbar: React.FC<NavbarProps> = ({
  language,
  setLanguage,
  currency,
  setCurrency,
  cartCount,
  wishlistCount,
  activeTab,
  onSelectTab,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currDropdownOpen, setCurrDropdownOpen] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: TabId; label: string; href: string }[] = [
    { id: 'inici', label: t.nav.home, href: '#inici' },
    { id: 'productes', label: t.nav.products, href: '#productes' },
    { id: 'seguimiento', label: t.nav.tracking, href: '#seguimiento' },
    { id: 'qui-som', label: t.nav.about, href: '#qui-som' },
    { id: 'contacte', label: t.nav.contact, href: '#contacte' },
    { id: 'blog', label: t.nav.blog, href: '#blog' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Warm Brown Announcement Bar */}
      <div className="bg-[#70502E] text-white py-1.5 px-4 text-[11px] sm:text-xs font-sans tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="truncate mx-auto md:mx-0 text-center md:text-left font-semibold">
            {t.hero.announcement}
          </span>
          <a
            href="#contacte"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('contacte');
            }}
            className="hidden md:inline-flex items-center gap-1.5 text-[#FFF1F2] hover:text-white transition-colors font-semibold shrink-0"
          >
            <Phone className="w-3 h-3" />
            <span>+9462712372</span>
          </a>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#70502E]/12 shadow-sm'
            : 'bg-white border-[#E2E8F0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20 gap-2 sm:gap-4">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 -ml-1.5 text-[#70502E] hover:text-[#E86F68] transition-colors"
                aria-label="Obrir menú"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>

            {/* Top-Left Logo & Brand */}
            <a
              href="#inici"
              onClick={(e) => {
                e.preventDefault();
                onSelectTab('inici');
                setMobileMenuOpen(false);
              }}
              className="shrink-0"
            >
              <BrandLogo size="sm" variant="horizontal" />
            </a>

            {/* Desktop Navigation (Inici, Productes, Seguimiento de pedidos, Qui som, Contacte, Blog) */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectTab(link.id);
                    }}
                    className={`text-sm font-sans font-semibold transition-colors relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#E86F68] after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-[#E86F68] after:w-full'
                        : 'text-[#70502E] hover:text-[#E86F68] after:w-0 hover:after:w-full'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                onClick={onOpenSearch}
                className="p-2 text-[#70502E] hover:text-[#E86F68] transition-colors rounded-full hover:bg-[#FFF1F2]"
                aria-label="Cercar productes"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              </button>

              <button
                onClick={onOpenWishlist}
                className="relative p-2 text-[#70502E] hover:text-[#E86F68] transition-colors rounded-full hover:bg-[#FFF1F2]"
                aria-label="Favorits"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#E86F68] text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Language Switcher (CA primary + ES / EN) */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => {
                    setLangDropdownOpen(!langDropdownOpen);
                    setCurrDropdownOpen(false);
                  }}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#70502E] hover:border-[#E86F68] transition-colors rounded-md border border-[#E2E8F0] bg-white whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5 text-[#70502E]" />
                  <span>{LANGUAGE_LABELS[language]}</span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>
                {langDropdownOpen && (
                  <div
                    onMouseLeave={() => setLangDropdownOpen(false)}
                    className="absolute right-0 mt-1.5 w-36 bg-white border border-[#E2E8F0] rounded-md shadow-lg py-1 z-50"
                  >
                    {(['ca', 'es', 'en'] as Language[]).map((langCode) => (
                      <button
                        key={langCode}
                        onClick={() => {
                          setLanguage(langCode);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-[#FFF1F2] transition-colors ${
                          language === langCode
                            ? 'font-bold text-[#E86F68] bg-[#FFF1F2]/70'
                            : 'text-[#70502E]'
                        }`}
                      >
                        <span>
                          {langCode === 'ca'
                            ? 'Català'
                            : langCode === 'es'
                            ? 'Español'
                            : 'English'}
                        </span>
                        <span className="text-[10px] text-[#64748B]">
                          {LANGUAGE_LABELS[langCode]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Currency Switcher */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => {
                    setCurrDropdownOpen(!currDropdownOpen);
                    setLangDropdownOpen(false);
                  }}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#70502E] hover:border-[#E86F68] transition-colors rounded-md border border-[#E2E8F0] bg-white whitespace-nowrap"
                >
                  <Coins className="w-3.5 h-3.5 text-[#E86F68]" />
                  <span>{currency}</span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>
                {currDropdownOpen && (
                  <div
                    onMouseLeave={() => setCurrDropdownOpen(false)}
                    className="absolute right-0 mt-1.5 w-28 bg-white border border-[#E2E8F0] rounded-md shadow-lg py-1 z-50"
                  >
                    {(Object.keys(CURRENCIES) as Currency[]).map((currCode) => (
                      <button
                        key={currCode}
                        onClick={() => {
                          setCurrency(currCode);
                          setCurrDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-[#FFF1F2] transition-colors ${
                          currency === currCode
                            ? 'font-bold text-[#E86F68] bg-[#FFF1F2]/70'
                            : 'text-[#70502E]'
                        }`}
                      >
                        <span>{currCode}</span>
                        <span className="text-[#64748B]">{CURRENCIES[currCode].symbol}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart */}
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 rounded-full bg-[#70502E] text-white hover:bg-[#E86F68] transition-colors text-xs font-semibold shrink-0 whitespace-nowrap"
                aria-label="Carret"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span className="hidden sm:inline">{cartCount}</span>
                {cartCount > 0 && (
                  <span className="sm:hidden absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E86F68] text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2E8F0] shadow-xl">
          <div className="px-4 py-4 space-y-1.5">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block px-3 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#E86F68]'
                      : 'text-[#70502E] hover:bg-[#FFF1F2] hover:text-[#E86F68]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 px-3">
              <div className="flex items-center gap-1.5">
                {(['ca', 'es', 'en'] as Language[]).map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => setLanguage(langCode)}
                    className={`px-2.5 py-1 text-xs font-bold rounded ${
                      language === langCode
                        ? 'bg-[#E86F68] text-white'
                        : 'bg-[#F8FAFC] text-[#70502E] border border-[#E2E8F0]'
                    }`}
                  >
                    {LANGUAGE_LABELS[langCode]}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                {(Object.keys(CURRENCIES) as Currency[]).map((currCode) => (
                  <button
                    key={currCode}
                    onClick={() => setCurrency(currCode)}
                    className={`px-2 py-1 text-xs font-bold rounded ${
                      currency === currCode
                        ? 'bg-[#70502E] text-white'
                        : 'bg-[#F8FAFC] text-[#70502E]'
                    }`}
                  >
                    {CURRENCIES[currCode].symbol}
                  </button>
                ))}
              </div>
            </div>
            <div className="px-3 pt-2 text-xs text-[#E86F68] font-semibold flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E86F68]" />
              <span>+9462712372</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
