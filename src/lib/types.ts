export interface CategorySubtheme {
  id: string;
  label: string;
  description: string;
}

export interface SleepCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  tagline: string;
  accentTone: "sage" | "lavender" | "sand";
  subCategories: CategorySubtheme[];
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface SleepProduct {
  id: string;
  slug: string;
  title: string;
  brand: string;
  categorySlug: string;
  subCategory: string;
  subCategoryLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  /** Tranche budgétaire indicative uniquement (jamais de prix Amazon exact) */
  priceRange: "€" | "€€" | "€€€" | "€€€€";
  priceIndication: string;
  /** ASIN officiel si vérifié ; affiliateUrl si lien court officiel ; sinon amazonQuery */
  amazonAsin?: string;
  affiliateUrl?: string;
  amazonQuery: string;
  /** Image locale libre de droit (ex: /images/products/...) + clé icône fallback */
  imageUrl?: string;
  visualKey: string;
  certifications: string[];
  sleepPositions: string[];
  pros: string[];
  cons: string[];
  specs: ProductSpecItem[];
  targetAudience: string;
  technicalVerdict: string;
  updatedAt: string;
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface SleepGuide {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  featuredProductSlugs: string[];
  starProductSlug?: string;
  comparisonColumns: string[];
  faqs: GuideFAQ[];
  seoTitle: string;
  seoDescription: string;
  content: string;
}

export interface CategoryFAQ {
  question: string;
  answer: string;
}
