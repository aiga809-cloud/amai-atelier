import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'mark' | 'horizontal';
  className?: string;
  inverted?: boolean;
}

const LOGO_SRC = '/assets/aistudio/amai_logo_transparent.png';

export const BrandMark: React.FC<{ size?: number; inverted?: boolean; className?: string }> = ({
  size = 48,
  className = '',
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="AMAI ATELIER Logo"
        style={{ height: size, width: 'auto' }}
        className="object-contain select-none"
      />
    </div>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'horizontal',
  className = '',
  inverted = false,
}) => {
  const heightSizes = {
    sm: 44,
    md: 52,
    lg: 82,
  };

  const titleColor = inverted ? 'text-white' : 'text-[#70502E]';
  const subtitleColor = inverted ? 'text-[#E2CEB1]' : 'text-[#E86F68]';

  if (variant === 'mark') {
    return <BrandMark size={heightSizes[size]} inverted={inverted} className={className} />;
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center text-center group ${className}`}>
        <div className="inline-flex items-center justify-center">
          <img
            src={LOGO_SRC}
            alt="AMAI ATELIER"
            style={{ height: heightSizes[size], width: 'auto' }}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <span className={`font-serif text-xl font-bold tracking-[0.14em] uppercase mt-2 ${titleColor}`}>
          AMAI ATELIER
        </span>
        <span className={`text-[10px] tracking-[0.22em] uppercase font-sans font-semibold mt-1 ${subtitleColor}`}>
          Anime & Kawaii Store
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 group select-none shrink-0 ${className}`}>
      <div className="inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
        <img
          src={LOGO_SRC}
          alt="AMAI ATELIER Logo"
          style={size === 'sm' ? undefined : { height: heightSizes[size], width: 'auto' }}
          className={`object-contain ${size === 'sm' ? 'h-9 sm:h-11 w-auto' : ''}`}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-serif text-sm sm:text-lg font-bold tracking-[0.1em] sm:tracking-[0.12em] uppercase whitespace-nowrap ${titleColor}`}>
          AMAI ATELIER
        </span>
        <span className={`text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-sans font-semibold mt-0.5 whitespace-nowrap ${subtitleColor}`}>
          Anime & Kawaii Store
        </span>
      </div>
    </div>
  );
};
