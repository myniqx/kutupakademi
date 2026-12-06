import type { Heading } from '@/lib/markdown/extract-headings'

export interface ContentMetaData {
  date: string;
  lastModified: string;
  slug: string;
  cover?: string;
  /** Kapak alt metni; yoksa başlık kullanılır. */
  coverAlt?: string;
  readingTime: string;
  headings: Heading[];
  tr: {
    title: string;
    /** Yalnızca <title> için; yoksa title kullanılır. H1'i etkilemez. */
    seoTitle?: string;
    "description": string;
  };
  en: {
    title: string;
    /** Yalnızca <title> için; yoksa title kullanılır. H1'i etkilemez. */
    seoTitle?: string;
    "description": string;
  };
}
