import React from 'react';
import { ImageCropConfig } from '../types';

interface ProductImageProps {
  src: string;
  alt: string;
  imageCrop?: ImageCropConfig;
  className?: string;
  imgClassName?: string;
}

const ASPECT_CLASSES: Record<NonNullable<ImageCropConfig['frameAspect']>, string> = {
  square: 'aspect-square',
  '5/4': 'aspect-[5/4]',
  '4/3': 'aspect-[4/3]',
  '16/10': 'aspect-[16/10]',
};

/**
 * Renders product images strictly on a pure white (#FFFFFF) canvas.
 * When `imageCrop` is provided for mobile screenshots with top/bottom black bars,
 * an inner framed box with the exact white-zone aspect ratio hides 100% of the
 * dark bars while preserving the full horizontal product width on pure white.
 */
export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  imageCrop,
  className = '',
  imgClassName = '',
}) => {
  if (imageCrop) {
    const aspectClass = ASPECT_CLASSES[imageCrop.frameAspect ?? '5/4'];
    const objectPosition = imageCrop.objectPosition ?? '50% 50%';
    const scale = imageCrop.scale ?? 1.02;

    return (
      <div
        className={`relative w-full h-full bg-white flex items-center justify-center overflow-hidden ${className}`}
      >
        <div className={`w-full ${aspectClass} bg-white overflow-hidden`}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{
              objectPosition,
              transform: `scale(${scale})`,
            }}
            className={`w-full h-full object-cover transition-transform duration-500 ${imgClassName}`}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-white flex items-center justify-center overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-contain transition-transform duration-500 ${imgClassName}`}
      />
    </div>
  );
};
