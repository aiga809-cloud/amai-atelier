import React, { useState } from 'react';
import { BookOpen, Clock, ArrowRight, X } from 'lucide-react';
import { Article, Language } from '../types';
import { ARTICLES } from '../data/articles';
import { TRANSLATIONS } from '../data/translations';
import { ProductImage } from './ProductImage';

interface JournalSectionProps {
  language: Language;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const getTitle = (a: Article) =>
    language === 'es' ? a.titleEs : language === 'en' ? a.titleEn : a.title;

  const getExcerpt = (a: Article) =>
    language === 'es' ? a.excerptEs : language === 'en' ? a.excerptEn : a.excerpt;

  return (
    <section id="blog" className="py-10 md:py-12 lg:py-20 bg-white border-b border-[#80A1D4]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6 md:mb-8 lg:mb-10 space-y-1.5 sm:space-y-2">
          <div className="flex items-center gap-2 text-[#FC8184]">
            <BookOpen className="w-4 h-4" />
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
              {t.blogSection.kicker}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FC8184]">
            {t.blogSection.title}
          </h2>
          <p className="font-sans text-xs sm:text-sm lg:text-base text-[#475569]">
            {t.blogSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer bg-white rounded-xl border border-[#80A1D4]/35 hover:border-[#80A1D4] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-white border-b border-[#80A1D4]/15 p-3 overflow-hidden">
                  <ProductImage
                    src={article.image}
                    alt={getTitle(article)}
                    imageCrop={article.imageCrop}
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#FC8184] uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B]">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1E293B] group-hover:text-[#FC8184] transition-colors leading-snug">
                    {getTitle(article)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] line-clamp-3 leading-relaxed">
                    {getExcerpt(article)}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#80A1D4]/15 flex items-center justify-between text-xs font-bold text-[#80A1D4] group-hover:text-[#FC8184]">
                <span>{t.blogSection.readArticle}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E293B]/55 backdrop-blur-sm overflow-y-auto"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#80A1D4]/30 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveArticle(null)}
              aria-label="Tancar"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border border-[#80A1D4]/30 text-[#1E293B] hover:text-[#FC8184] flex items-center justify-center shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] bg-white border-b border-[#80A1D4]/15 p-4">
              <ProductImage
                src={activeArticle.image}
                alt={getTitle(activeArticle)}
                imageCrop={activeArticle.imageCrop}
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#64748B]">
                <span className="text-[#FC8184]">{activeArticle.category}</span>
                <span>·</span>
                <span>{activeArticle.date}</span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FC8184]">
                {getTitle(activeArticle)}
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#80A1D4]/15 text-xs text-[#64748B]">
                <span className="font-bold text-[#1E293B]">{activeArticle.author.name}</span>
                {' · '}
                <span>{activeArticle.author.role}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
