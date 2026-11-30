export type Language = 'ca' | 'es' | 'en';

export type TabId = 'inici' | 'productes' | 'seguimiento' | 'qui-som' | 'contacte' | 'blog';

export type Currency = 'EUR' | 'USD' | 'GBP' | 'JPY';

export interface CurrencyRate {
  code: Currency;
  symbol: string;
  rate: number;
  decimals: number;
}

export type CategoryId =
  | 'clauers-acrilics'
  | 'peluixos'
  | 'mini-figures'
  | 'cartells-posters'
  | 'adhesius'
  | 'pins-xapes'
  | 'roba-accessoris'
  | 'tasses-complements';

export type AnimeSeriesId =
  | 'demon-slayer'
  | 'dragon-ball'
  | 'naruto'
  | 'jujutsu-kaisen'
  | 'hatsune-miku'
  | 're-zero'
  | 'persona-5'
  | 'studio-ghibli';

export type AvailabilityStatus = 'in_stock' | 'on_request' | 'pending';

export interface ImageCropConfig {
  /** Aspect ratio of the white product frame inside a 942x2048 mobile screenshot */
  frameAspect?: 'square' | '4/3' | '16/10' | '5/4';
  objectPosition?: string;
  scale?: number;
}

export interface Product {
  id: string;
  internalRef: string;
  sku: string;
  name: string;
  nameEs: string;
  nameEn: string;
  categoryId: CategoryId;
  categoryName: string;
  animeId: AnimeSeriesId;
  animeName: string;
  /** Undefined when price is pending verification from official distributor */
  priceEur?: number;
  availability: AvailabilityStatus;
  description: string;
  descriptionEs: string;
  descriptionEn: string;
  longDescription: string;
  materials: string;
  dimensions: string;
  weightApprox?: string;
  origin: string;
  officialLicense: string;
  variants?: string[];
  images: string[];
  imageCrop?: ImageCropConfig;
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface AnimeCollection {
  id: AnimeSeriesId;
  title: string;
  japaneseTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageCrop?: ImageCropConfig;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface Article {
  id: string;
  title: string;
  titleEs: string;
  titleEn: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  excerptEs: string;
  excerptEn: string;
  content: string[];
  image: string;
  imageCrop?: ImageCropConfig;
  author: {
    name: string;
    role: string;
  };
}
