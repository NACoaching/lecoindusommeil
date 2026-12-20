import { MetadataRoute } from "next";
import { products, guides, categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

function maxIsoDate(dates: string[], fallback: string): Date {
  const valid = dates.filter(Boolean).sort();
  return new Date(valid.length > 0 ? valid[valid.length - 1] : fallback);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;
  const latestGuideDate = maxIsoDate(
    guides.map((g) => g.updatedAt),
    "2026-12-06"
  );
  const latestSiteDate = maxIsoDate(
    [...products.map((p) => p.updatedAt), ...guides.map((g) => g.updatedAt)],
    "2026-12-06"
  );
  const staticEditDate = new Date("2026-12-06");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: latestSiteDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/trouver-mon-equipement`,
      lastModified: staticEditDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: latestGuideDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: new Date("2026-12-20"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => {
    const catDates = [
      ...products.filter((p) => p.categorySlug === c.slug).map((p) => p.updatedAt),
      ...guides.filter((g) => g.categorySlug === c.slug).map((g) => g.updatedAt),
    ];
    return {
      url: `${baseUrl}/categorie/${c.slug}`,
      lastModified: maxIsoDate(catDates, "2026-12-06"),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Les 17 fiches produits unitaires restent accessibles pour l'UX (noindex, follow)
  // mais sont volontairement exclues du sitemap.xml pour concentrer le budget de crawl
  // sur les guides, les rayons et l'outil interactif.
  return [...staticPages, ...categoryPages, ...guidePages];
}
