import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Check,
  X,
  ShieldCheck,
  Award,
  BookOpen,
  ArrowRight,
  Users,
} from "lucide-react";
import {
  products,
  getProductBySlug,
  getCategoryBySlug,
  getGuidesByCategory,
} from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import ProductVisual from "@/components/ProductVisual";
import ProductCard from "@/components/ProductCard";
import AmazonButton from "@/components/AmazonButton";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import AuthorBadge from "@/components/AuthorBadge";
import StickyProductBar from "@/components/StickyProductBar";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

function clampText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:\-—]+$/, "") + "…";
}

function buildProductSeoTitle(title: string): string {
  const withBrand = `${title} | ${SITE_CONFIG.name}`;
  if (withBrand.length <= 65) return withBrand;
  const withSuffix = `${title} : fiche technique`;
  if (withSuffix.length <= 65) return withSuffix;
  if (title.length <= 65) return title;
  return clampText(title, 65);
}

function buildProductSeoDescription(tagline: string, priceIndication: string): string {
  const full = `${tagline}. ${priceIndication}. Fiche technique détaillée.`;
  if (full.length <= 160) return full;
  const medium = `${tagline}. ${priceIndication}.`;
  if (medium.length <= 160) return medium;
  return clampText(tagline, 158);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };

  const seoTitle = buildProductSeoTitle(product.title);
  const seoDesc = buildProductSeoDescription(product.tagline, product.priceIndication);
  const isRasterImage = Boolean(product.imageUrl && !product.imageUrl.endsWith(".svg"));
  const ogImageUrl = isRasterImage
    ? `${SITE_CONFIG.domain}${product.imageUrl}`
    : `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`;

  return {
    title: { absolute: seoTitle },
    description: seoDesc,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/${product.slug}`,
    },
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url: `${SITE_CONFIG.domain}/${product.slug}`,
      siteName: SITE_CONFIG.name,
      title: seoTitle,
      description: seoDesc,
      images: [{ url: ogImageUrl, alt: product.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDesc,
      images: [ogImageUrl],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const relatedGuides = getGuidesByCategory(product.categorySlug);
  const complementaryProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 3);

  const articleImageUrl =
    product.imageUrl && !product.imageUrl.endsWith(".svg")
      ? `${SITE_CONFIG.domain}${product.imageUrl}`
      : `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${product.title} : analyse technique et avis`,
    image: articleImageUrl,
    description: product.description,
    datePublished: product.updatedAt,
    dateModified: product.updatedAt,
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
      "@id": `${SITE_CONFIG.domain}/${product.slug}`,
    },
  };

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
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: category.name,
              item: `${SITE_CONFIG.domain}/categorie/${category.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 3 : 2,
        name: product.title,
        item: `${SITE_CONFIG.domain}/${product.slug}`,
      },
    ],
  };

  const productFaqs = [
    {
      question: `À quel profil de dormeur convient le ${product.title} ?`,
      answer: product.targetAudience,
    },
    {
      question: `Quels sont les principaux atouts et limites de ce modèle ${product.brand} ?`,
      answer: `Atouts relevés : ${product.pros.join(" ; ")}. Limites à noter : ${product.cons.join(" ; ")}.`,
    },
    {
      question: `Quelle est l'analyse technique de ${SITE_CONFIG.author} sur ce modèle ?`,
      answer: product.technicalVerdict,
    },
    {
      question: `Quel budget prévoir pour ${product.title} ?`,
      answer: `La tranche budgétaire indicative constatée se situe ${product.priceIndication.toLowerCase()}. ${SITE_CONFIG.budgetNote}.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: productFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const affiliateTarget = product.affiliateUrl || product.amazonAsin || product.amazonQuery;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#5b665f]">
        <Link href="/" className="hover:text-[#2f5d50]">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {category && (
          <>
            <Link href={`/categorie/${category.slug}`} className="hover:text-[#2f5d50]">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
          </>
        )}
        <span className="font-semibold text-[#1f2622]">{product.title}</span>
      </nav>

      <AffiliateDisclaimer />

      {/* En-tête fiche produit avec photo + CTA Amazon immédiat */}
      <section className="bg-white rounded-3xl border border-[#dfe2d8] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
        <div className="lg:col-span-6 relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#f1efe6] border border-[#dfe2d8]">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <ProductVisual
              visualKey={product.visualKey}
              brand={product.brand}
              categorySlug={product.categorySlug}
            />
          )}
          {product.badge && (
            <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#22463c] border border-[#c4d6cb] shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
              {product.brand}
            </span>
            <span className="text-[#c9cfc1]">·</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3ef] text-[#22463c]">
              {product.subCategoryLabel}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1f2622] leading-tight">
            {product.title}
          </h1>

          <p className="text-base text-[#4c5650] leading-relaxed">{product.tagline}</p>

          <AuthorBadge compact updatedAt={product.updatedAt} />

          <div className="rounded-2xl bg-[#f8f7f2] border border-[#dfe2d8] p-4 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#5b665f]">
              <span>Budget indicatif observé</span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#dfe2d8] font-bold text-[#1f2622]">
                {product.priceRange}
              </span>
            </div>
            <p className="text-xl font-bold text-[#1f2622]">{product.priceIndication}</p>
            <p className="text-xs text-[#5b665f]">{SITE_CONFIG.budgetNote}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {product.sleepPositions.map((pos) => (
              <span
                key={pos}
                className="px-2.5 py-1 rounded-full text-xs bg-[#eef3ef] text-[#22463c] font-medium"
              >
                {pos}
              </span>
            ))}
            {product.certifications.map((cert) => (
              <span
                key={cert}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-[#efedf6] text-[#544f70] font-medium"
              >
                <Award className="w-3 h-3" />
                {cert}
              </span>
            ))}
          </div>

          <div className="space-y-2 pt-1">
            <AmazonButton asinOrQuery={affiliateTarget} className="w-full" />
            <p className="text-[11px] text-center text-[#5b665f] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2f5d50]" />
              <span>{SITE_CONFIG.ctaLabel}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Repères techniques chiffrés réels (zéro note inventée) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {product.specs.slice(0, 4).map((spec) => (
          <div
            key={spec.label}
            className="bg-white rounded-2xl border border-[#dfe2d8] p-4 space-y-1 text-center"
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5b665f]">
              {spec.label}
            </span>
            <span className="block text-sm sm:text-base font-bold text-[#2f5d50]">
              {spec.value}
            </span>
          </div>
        ))}
      </section>

      {/* Points forts & Limites */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-[#eef3ef]/70 rounded-3xl border border-[#c4d6cb] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#22463c]">Atouts retenus</h2>
          <ul className="space-y-2.5 text-sm text-[#1f2622]">
            {product.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#2f5d50] shrink-0 mt-0.5" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#efedf6]/70 rounded-3xl border border-[#d5d0e6] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#544f70]">Limites à anticiper</h2>
          <ul className="space-y-2.5 text-sm text-[#1f2622]">
            {product.cons.map((con) => (
              <li key={con} className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-[#6d688a] shrink-0 mt-0.5" />
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Analyse détaillée + Tableau complet + Synthèse */}
      <section className="bg-white rounded-3xl border border-[#dfe2d8] p-6 sm:p-8 space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#1f2622]">Analyse technique détaillée</h2>
          <p className="text-sm sm:text-base text-[#3e4943] leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-[#1f2622]">Fiche technique complète</h3>
          <dl className="rounded-2xl border border-[#dfe2d8] overflow-hidden divide-y divide-[#eceee7]">
            {product.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm ${
                  idx % 2 === 0 ? "bg-[#f8f7f2]" : "bg-white"
                }`}
              >
                <dt className="text-[#5b665f] font-medium">{spec.label}</dt>
                <dd className="font-semibold text-[#1f2622] sm:text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl bg-[#eef3ef] border border-[#c4d6cb] p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#22463c]">
            <Users className="w-4 h-4" />
            <span>Pour quel profil de dormeur ?</span>
          </div>
          <p className="text-sm sm:text-base text-[#1f2622]">{product.targetAudience}</p>
        </div>

        <div className="pt-4 border-t border-[#eceee7] space-y-5">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-[#1f2622]">
              Synthèse de {SITE_CONFIG.author}
            </h3>
            <p className="text-sm sm:text-base text-[#3e4943] leading-relaxed">
              {product.technicalVerdict}
            </p>
          </div>

          <div className="rounded-2xl bg-[#f1efe6] border border-[#dfe2d8] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-xs font-semibold text-[#5b665f]">
                {product.priceIndication} · {SITE_CONFIG.budgetNote}
              </span>
              <p className="text-base font-bold text-[#1f2622]">
                Vérifier les dimensions et conditions actuelles sur Amazon.fr
              </p>
            </div>
            <AmazonButton asinOrQuery={affiliateTarget} className="shrink-0 w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* Guide associé */}
      {relatedGuides.length > 0 && (
        <aside className="rounded-3xl bg-[#efedf6] border border-[#d5d0e6] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#544f70]">
              <BookOpen className="w-4 h-4" />
              Guide comparatif du rayon
            </span>
            <p className="text-lg font-bold text-[#1f2622]">{relatedGuides[0].title}</p>
            <p className="text-sm text-[#4c5650]">{relatedGuides[0].excerpt}</p>
          </div>
          <Link
            href={`/guides/${relatedGuides[0].slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#544f70] text-white text-sm font-semibold shrink-0 hover:bg-[#433e59] transition-colors"
          >
            <span>Lire le comparatif</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </aside>
      )}

      {/* FAQ spécifique au produit */}
      <section className="bg-white rounded-3xl border border-[#dfe2d8] p-6 sm:p-8 space-y-5">
        <h2 className="text-2xl font-bold text-[#1f2622]">
          Questions fréquentes sur {product.title}
        </h2>
        <div className="divide-y divide-[#eceee7]">
          {productFaqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <h3 className="text-base font-bold text-[#1f2622]">{faq.question}</h3>
              <p className="text-sm text-[#4c5650] leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Autres modèles du même rayon */}
      {complementaryProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#1f2622]">
            Autres modèles comparés dans ce rayon
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complementaryProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <StickyProductBar product={product} />
    </div>
  );
}
