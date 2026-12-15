import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { guides, categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import AuthorBadge from "@/components/AuthorBadge";

export const metadata: Metadata = {
  title: "Guides Comparatifs Sommeil",
  description:
    "Dossiers pratiques et comparatifs techniques pour choisir matelas hybride, oreiller ergonomique, couverture lestée ou simulateur d'aube.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/guides`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_CONFIG.domain}/guides`,
    siteName: SITE_CONFIG.name,
    title: `Guides Comparatifs Sommeil | ${SITE_CONFIG.name}`,
    description:
      "Dossiers pratiques et comparatifs techniques pour choisir matelas hybride, oreiller ergonomique, couverture lestée ou simulateur d'aube.",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `Guides Comparatifs — ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Guides Comparatifs Sommeil | ${SITE_CONFIG.name}`,
    description:
      "Dossiers pratiques et comparatifs techniques pour choisir matelas hybride, oreiller ergonomique, couverture lestée ou simulateur d'aube.",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_CONFIG.domain}/guides` },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header className="space-y-4 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#efedf6] text-[#544f70] border border-[#d5d0e6]">
          <BookOpen className="w-3.5 h-3.5" />
          Dossiers thématiques
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2622]">
          Guides comparatifs &amp; repères techniques
        </h1>
        <p className="text-base text-[#4c5650] leading-relaxed">
          Chaque guide traite une problématique précise avec des critères vérifiables (épaisseur,
          hauteur en cm, ratio de poids, lux, décibels SNR ou grammage g/m²) sans doublon entre
          rayons.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((guide) => {
          const cat = categories.find((c) => c.slug === guide.categorySlug);
          return (
            <Link
              key={guide.id}
              href={`/guides/${guide.slug}`}
              className="sage-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eef3ef] text-[#22463c] font-semibold">
                    {cat?.shortName || "Guide"}
                  </span>
                  <span className="text-[#5b665f]">{guide.readingTime}</span>
                </div>
                <h2 className="text-xl font-bold text-[#1f2622] leading-snug">{guide.title}</h2>
                <p className="text-sm text-[#4c5650] leading-relaxed">{guide.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50]">
                Lire le dossier <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          );
        })}
      </div>

      <AuthorBadge />
    </div>
  );
}
