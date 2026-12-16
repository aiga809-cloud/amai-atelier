import React from 'react';
import { Target, Eye, HeartHandshake, ArrowRight } from 'lucide-react';
import { Language, TabId } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AboutSectionProps {
  language: Language;
  onNavigateTab: (tab: TabId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, onNavigateTab }) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="qui-som" className="py-10 md:py-12 lg:py-20 bg-white border-b border-[#80A1D4]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-14">
        {/* Story + Brand Identity */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="md:col-span-7 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2 text-[#FC8184]">
              <span className="w-6 h-[2px] bg-[#80A1D4]" />
              <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
                {t.aboutSection.kicker}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FC8184]">
              {t.aboutSection.title}
            </h2>
            <p className="font-sans text-sm sm:text-base font-semibold text-[#80A1D4]">
              {t.aboutSection.subtitle}
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed pt-1">
              <p>{t.aboutSection.storyP1}</p>
              <p>{t.aboutSection.storyP2}</p>
              <p>{t.aboutSection.storyP3}</p>
              <p>{t.aboutSection.storyP4}</p>
              <p>{t.aboutSection.storyP5}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3">
              <a
                href="#productes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTab('productes');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#80A1D4] hover:bg-[#FC8184] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>{t.aboutSection.ctaCatalog}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contacte"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTab('contacte');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#80A1D4] text-[#80A1D4] hover:bg-[#80A1D4] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>{t.aboutSection.ctaContact}</span>
              </a>
            </div>
          </div>

          <div className="order-first md:order-none md:col-span-5">
            <div className="bg-[#80A1D4]/10 rounded-2xl p-4 lg:p-6 border border-[#80A1D4]/30 space-y-3 lg:space-y-4">
              <div className="aspect-[16/10] md:aspect-square rounded-xl overflow-hidden bg-white border border-[#80A1D4]/25 flex items-center justify-center p-4 lg:p-6">
                <img
                  src="/assets/aistudio/amai_logo_transparent.png"
                  alt="AMAI ATELIER"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-center space-y-1">
                <p className="font-serif text-base sm:text-lg font-bold text-[#FC8184]">
                  AMAI ATELIER
                </p>
                <p className="text-[11px] sm:text-xs text-[#80A1D4] font-medium">
                  Good Smile Company · Banpresto · Studio Ghibli · The Pokémon Company
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Values */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FC8184] text-center">
            {t.aboutSection.mvvTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#80A1D4]/10 rounded-xl p-6 border border-[#80A1D4]/30 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FC8184] text-white flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#1E293B]">
                {t.aboutSection.missionTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {t.aboutSection.missionDesc}
              </p>
            </div>

            <div className="bg-[#80A1D4]/10 rounded-xl p-6 border border-[#80A1D4]/30 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#80A1D4] text-white flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#1E293B]">
                {t.aboutSection.visionTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {t.aboutSection.visionDesc}
              </p>
            </div>

            <div className="bg-[#80A1D4]/10 rounded-xl p-6 border border-[#80A1D4]/30 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FC8184] text-white flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#1E293B]">
                {t.aboutSection.valuesTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {t.aboutSection.valuesDesc}
              </p>
            </div>
          </div>
        </div>

        {/* 3-Phase Roadmap */}
        <div className="bg-[#80A1D4]/10 rounded-2xl p-6 sm:p-8 border border-[#80A1D4]/30 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-serif text-2xl font-bold text-[#FC8184]">
              {t.aboutSection.roadmapTitle}
            </h3>
            <span className="text-xs font-bold text-[#80A1D4] uppercase tracking-wider">
              Espanya → Europa → Internacional
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.aboutSection.roadmapSteps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl p-5 bg-white border border-[#80A1D4]/25 space-y-2"
              >
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#80A1D4] text-white">
                  {step.phase}
                </span>
                <h4 className="font-serif text-xl font-bold text-[#1E293B]">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
