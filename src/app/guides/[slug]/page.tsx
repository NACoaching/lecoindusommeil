import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, ArrowRight } from "lucide-react";
import { guides, getGuideBySlug, getProductBySlug, getCategoryBySlug } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import AuthorBadge from "@/components/AuthorBadge";
import AmazonButton from "@/components/AmazonButton";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide introuvable" };

  const firstProduct = guide.featuredProductSlugs
    .map((s) => getProductBySlug(s))
    .find((p) => p?.imageUrl && !p.imageUrl.endsWith(".svg"));
  const ogImageUrl = firstProduct?.imageUrl
    ? `${SITE_CONFIG.domain}${firstProduct.imageUrl}`
    : `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`;

  return {
    title: { absolute: guide.seoTitle },
    description: guide.seoDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
      siteName: SITE_CONFIG.name,
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: [{ url: ogImageUrl, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const category = getCategoryBySlug(guide.categorySlug);
  const featuredProducts = guide.featuredProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleImageUrl =
    featuredProducts.find((p) => p.imageUrl && !p.imageUrl.endsWith(".svg"))?.imageUrl ||
    SITE_CONFIG.ogImage;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    image: `${SITE_CONFIG.domain}${articleImageUrl}`,
    description: guide.seoDescription,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author,
      url: `${SITE_CONFIG.domain}/a-propos`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}/guides/${guide.slug}`,
    },
  };

  const faqJsonLd =
    guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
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
        name: "Guides",
        item: `${SITE_CONFIG.domain}/guides`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
      },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#5b665f]">
        <Link href="/" className="hover:text-[#2f5d50]">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/guides" className="hover:text-[#2f5d50]">
          Guides
        </Link>
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/categorie/${category.slug}`} className="hover:text-[#2f5d50]">
              {category.shortName}
            </Link>
          </>
        )}
      </nav>

      <header className="space-y-4 pb-6 border-b border-[#dfe2d8]">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {category && (
            <span className="px-3 py-1 rounded-full bg-[#eef3ef] text-[#22463c] font-semibold">
              {category.name}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[#5b665f]">
            <Clock className="w-3.5 h-3.5" />
            Lecture {guide.readingTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2622] leading-tight">
          {guide.title}
        </h1>

        <p className="text-base sm:text-lg text-[#4c5650] leading-relaxed">{guide.excerpt}</p>

        <AuthorBadge compact updatedAt={guide.updatedAt} />
      </header>

      <div
        className="sleep-article-content"
        dangerouslySetInnerHTML={{ __html: guide.content }}
      />

      {featuredProducts.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-[#dfe2d8]">
          <h2 className="text-2xl font-bold text-[#1f2622]">
            Équipements mentionnés dans ce dossier
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#dfe2d8] overflow-hidden flex flex-col justify-between"
              >
                {item.imageUrl && (
                  <Link href={`/${item.slug}`} className="relative block h-44 bg-[#f1efe6]">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </Link>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#6d688a]">{item.subCategoryLabel}</span>
                      <span className="px-2 py-0.5 rounded bg-[#f1efe6] text-[#1f2622] font-medium">
                        {item.priceIndication}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#1f2622]">{item.title}</h3>
                    <p className="text-sm text-[#4c5650]">{item.technicalVerdict}</p>
                  </div>

                  <div className="space-y-2">
                    <AmazonButton
                      asinOrQuery={item.affiliateUrl || item.amazonAsin || item.amazonQuery}
                      className="w-full"
                    />
                    <Link
                      href={`/${item.slug}`}
                      className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#2f5d50] hover:underline w-full py-1"
                    >
                      Voir toutes les caractéristiques <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {guide.faqs.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#dfe2d8] p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#1f2622]">Questions techniques fréquentes</h2>
          <div className="divide-y divide-[#eceee7]">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <h3 className="text-base font-bold text-[#1f2622]">{faq.question}</h3>
                <p className="text-sm text-[#4c5650] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <AuthorBadge />
      <AffiliateDisclaimer />
    </article>
  );
}
