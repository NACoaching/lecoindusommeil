import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight, BookOpen, ArrowRight } from "lucide-react";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
  getGuidesByCategory,
  getCategoryFaqs,
} from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import CategoryFilterGrid from "@/components/CategoryFilterGrid";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Catégorie introuvable" };

  const seoTitle = `${category.name} : comparatif`;
  const fullTitle = `${seoTitle} | ${SITE_CONFIG.name}`;
  const ogImageUrl = `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`;

  return {
    title: seoTitle,
    description: category.description,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/categorie/${category.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: `${SITE_CONFIG.domain}/categorie/${category.slug}`,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description: category.description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: category.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: category.description,
      images: [ogImageUrl],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const catProducts = getProductsByCategory(category.slug);
  const catGuides = getGuidesByCategory(category.slug);
  const faqs = getCategoryFaqs(category.slug);

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: SITE_CONFIG.domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `${SITE_CONFIG.domain}/categorie/${category.slug}`,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <header className="space-y-4">
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5b665f]">
          <Link href="/" className="hover:text-[#2f5d50]">
            Accueil
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#1f2622]">{category.name}</span>
        </nav>

        <div className="rounded-3xl bg-[#eef3ef] border border-[#c4d6cb] p-6 sm:p-8 space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#22463c] border border-[#c4d6cb]">
            {category.tagline}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2622]">{category.name}</h1>
          <p className="text-base text-[#3e4943] max-w-3xl leading-relaxed">
            {category.description}
          </p>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#1f2622]">
          Sélection comparée ({catProducts.length} modèles)
        </h2>
        {catProducts.length > 0 ? (
          <CategoryFilterGrid
            products={catProducts}
            subCategories={category.subCategories}
          />
        ) : (
          <div className="bg-white rounded-2xl border border-[#dfe2d8] p-6 text-sm text-[#4c5650]">
            Les fiches produits affiliées vérifiées pour ce rayon sont en cours d&apos;ajout.
            Consultez le dossier comparatif ci-dessous pour nos repères techniques.
          </div>
        )}
      </section>

      {catGuides.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#1f2622]">
            Guide comparatif du rayon
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {catGuides.map((g) => (
              <Link
                key={g.id}
                href={`/guides/${g.slug}`}
                className="sage-card rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6d688a]">
                    <BookOpen className="w-3.5 h-3.5" />
                    Dossier · {g.readingTime}
                  </span>
                  <h3 className="text-lg font-bold text-[#1f2622]">{g.title}</h3>
                  <p className="text-sm text-[#4c5650]">{g.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50]">
                  Lire le guide <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#dfe2d8] p-6 sm:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-[#1f2622]">
            Repères techniques fréquents
          </h2>
          <div className="divide-y divide-[#eceee7]">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <h3 className="text-base font-bold text-[#1f2622]">{faq.question}</h3>
                <p className="text-sm text-[#4c5650] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <AffiliateDisclaimer />
    </div>
  );
}
