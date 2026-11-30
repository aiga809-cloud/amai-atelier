import React, { useState } from 'react';
import { Phone, Mail, GraduationCap, X } from 'lucide-react';
import { CategoryId, Language, TabId } from '../types';
import { CATEGORIES_LIST } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { BrandLogo } from './BrandLogo';

// Update date and increment version number on every change from now on
const LAST_UPDATED_DATE = '30/11/2026';
const APP_VERSION = '01';

interface FooterProps {
  language: Language;
  onSelectTab: (tab: TabId) => void;
  onSelectCategoryNav: (cat: CategoryId) => void;
}

type LegalDocKey = 'legalNotice' | 'privacy' | 'cookies' | 'terms' | 'shippingReturns';

export const Footer: React.FC<FooterProps> = ({ language, onSelectTab, onSelectCategoryNav }) => {
  const t = TRANSLATIONS[language];
  const [legalModal, setLegalModal] = useState<LegalDocKey | null>(null);

  const getCategoryLabel = (cat: (typeof CATEGORIES_LIST)[number]) => {
    if (language === 'es') return cat.nameEs;
    if (language === 'en') return cat.nameEn;
    return cat.nameCa;
  };

  const legalLinks: { key: LegalDocKey; label: string }[] = [
    { key: 'legalNotice', label: t.footer.legalNotice },
    { key: 'privacy', label: t.footer.privacy },
    { key: 'cookies', label: t.footer.cookies },
    { key: 'terms', label: t.footer.terms },
    { key: 'shippingReturns', label: t.footer.shippingReturns },
  ];

  const getLegalTitle = (key: LegalDocKey) => {
    const found = legalLinks.find((l) => l.key === key);
    return found ? found.label : '';
  };

  return (
    <footer className="bg-[#70502E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="sm" variant="horizontal" inverted />
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="space-y-2 text-xs text-[#E2CEB1] font-semibold">
              <a
                href="mailto:hola@amaiatelier.edu"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>hola@amaiatelier.edu</span>
              </a>
              <a
                href="tel:+9462712372"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+9462712372</span>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-bold text-white">{t.footer.categories}</h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              {CATEGORIES_LIST.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#productes"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategoryNav(cat.id);
                    }}
                    className="hover:text-[#F9C6C9] transition-colors"
                  >
                    {getCategoryLabel(cat)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-lg font-bold text-white">{t.footer.explore}</h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>
                <a
                  href="#inici"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('inici');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#productes"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('productes');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.products}
                </a>
              </li>
              <li>
                <a
                  href="#seguimiento"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('seguimiento');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.tracking}
                </a>
              </li>
              <li>
                <a
                  href="#qui-som"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('qui-som');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#contacte"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('contacte');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.contact}
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('blog');
                  }}
                  className="hover:text-[#F9C6C9] transition-colors"
                >
                  {t.nav.blog}
                </a>
              </li>
            </ul>
          </div>

          {/* All 5 Legal Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-bold text-white">{t.footer.legalTitle}</h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              {legalLinks.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => setLegalModal(item.key)}
                    className="text-left hover:text-[#F9C6C9] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} AMAI ATELIER · {t.slogan}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="px-2.5 py-0.5 rounded bg-[#5A3F23] border border-white/15 text-[#E2CEB1] font-mono font-semibold">
              {LAST_UPDATED_DATE} ·{' '}
              {language === 'es'
                ? `Versión ${APP_VERSION}`
                : language === 'en'
                ? `Version ${APP_VERSION}`
                : `Versió ${APP_VERSION}`}
            </span>
            <span>hola@amaiatelier.edu · +9462712372</span>
          </div>
        </div>

        {/* Educational Project Disclaimer */}
        <div className="mt-6 rounded-xl bg-[#5A3F23] border border-white/15 p-4 flex items-start sm:items-center gap-3 text-xs text-white/95">
          <GraduationCap className="w-5 h-5 text-[#F9C6C9] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed font-medium">{t.footer.educationalDisclaimer}</p>
        </div>
      </div>

      {/* Legal Prepared Document Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-md bg-white text-[#70502E] rounded-xl p-6 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold">{getLegalTitle(legalModal)}</h3>
              <button onClick={() => setLegalModal(null)} className="text-[#64748B] hover:text-[#E86F68]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {t.footer.legalPreparedNote}
            </p>
            <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
              {t.footer.educationalDisclaimer}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
