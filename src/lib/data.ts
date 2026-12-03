import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import guidesData from "@/data/guides.json";
import categoryFaqsData from "@/data/category-faqs.json";
import { SleepCategory, SleepProduct, SleepGuide, CategoryFAQ } from "./types";

export const categories: SleepCategory[] = categoriesData as SleepCategory[];
export const products: SleepProduct[] = productsData as SleepProduct[];
export const guides: SleepGuide[] = guidesData as SleepGuide[];
export const categoryFaqs: Record<string, CategoryFAQ[]> =
  categoryFaqsData as Record<string, CategoryFAQ[]>;

export function getProductBySlug(slug: string): SleepProduct | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): SleepProduct[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getGuideBySlug(slug: string): SleepGuide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getGuidesByCategory(categorySlug: string): SleepGuide[] {
  return guides.filter((g) => g.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): SleepCategory | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryFaqs(categorySlug: string): CategoryFAQ[] {
  return categoryFaqs[categorySlug] || [];
}
