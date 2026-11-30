import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimeSeriesId, Language } from '../types';
import { ANIME_COLLECTIONS } from '../data/collections';
import { TRANSLATIONS } from '../data/translations';
import { ProductImage } from './ProductImage';

interface SpecialCollectionsProps {
  language: Language;
  onSelectAnime: (animeId: AnimeSeriesId) => void;
}

export const SpecialCollections: React.FC<SpecialCollectionsProps> = ({
  language,
  onSelectAnime,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="colleccions" className="py-10 md:py-12 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6 md:mb-8 lg:mb-10 space-y-1.5 sm:space-y-2">
          <div className="flex items-center gap-2 text-[#E86F68]">
            <span className="w-6 h-[2px] bg-[#E86F68]" />
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
              {t.collectionsSection.kicker}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#70502E]">
            {t.collectionsSection.title}
          </h2>
          <p className="font-sans text-xs sm:text-sm lg:text-base text-[#475569]">
            {t.collectionsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {ANIME_COLLECTIONS.map((anime) => (
            <button
              key={anime.id}
              onClick={() => onSelectAnime(anime.id)}
              className="group text-left bg-white rounded-xl border border-[#E2E8F0] hover:border-[#E86F68] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-white border-b border-[#F1F5F9] p-2">
                <ProductImage
                  src={anime.image}
                  alt={anime.title}
                  imageCrop={anime.imageCrop}
                  imgClassName="group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded bg-[#70502E] text-white">
                  {anime.japaneseTitle}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-white">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#70502E] group-hover:text-[#E86F68] transition-colors">
                    {anime.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#87633C] mt-0.5">
                    {anime.tagline}
                  </p>
                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">
                    {anime.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs font-bold text-[#70502E] group-hover:text-[#E86F68]">
                  <span>{t.collectionsSection.explore}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
