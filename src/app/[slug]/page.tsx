import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Check,
  AlertCircle,
  ShieldCheck,
  Award,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import {
  products,
  getProductBySlug,
  getCategoryBySlug,
  getGuidesByCategory,
} from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import ProductVisual from "@/components/ProductVisual";
import AmazonButton from "@/components/AmazonButton";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import AuthorBadge from "@/components/AuthorBadge";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };

  return {
    title: `${product.title} : fiche technique & points clés`,
    description: `${product.tagline}. ${product.priceIndication}. Analyse technique objective sans promesse médicale ni tarif figé.`,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/${product.slug}`,
    },
    robots: {
      index: true,
      follow: true,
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
  const siblingProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 2);

  // JSON-LD strictement conforme Amazon Partenaires :
  // AUCUN bloc offers (price/InStock/shippingDetails/merchantReturnDays) et AUCUN AggregateRating/Review.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: category?.name || product.subCategoryLabel,
    url: `${SITE_CONFIG.domain}/${product.slug}`,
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colonne principale : fiche technique et analyse */}
        <div className="lg:col-span-7 space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3ef] text-[#22463c] border border-[#c4d6cb]">
                {product.subCategoryLabel}
              </span>
              {product.badge && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#efedf6] text-[#544f70] border border-[#d5d0e6]">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-[#1f2622] leading-tight">
              {product.title}
            </h1>

            <p className="text-base sm:text-lg text-[#4c5650] leading-relaxed">
              {product.tagline}
            </p>

            <AuthorBadge compact updatedAt={product.updatedAt} />
          </header>

          <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3">
            <h2 className="text-xl font-bold text-[#1f2622]">Présentation technique</h2>
            <p className="text-sm sm:text-base text-[#3e4943] leading-relaxed">
              {product.description}
            </p>
            <p className="text-sm text-[#4c5650] pt-2 border-t border-[#eceee7]">
              <strong className="text-[#1f2622]">Profil recommandé :</strong>{" "}
              {product.targetAudience}
            </p>
          </section>

          {/* Caractéristiques vérifiables */}
          <section className="bg-white rounded-2xl border border-[#dfe2d8] overflow-hidden">
            <div className="px-6 py-4 bg-[#eef3ef] border-b border-[#c4d6cb]">
              <h2 className="text-lg font-bold text-[#1f2622]">
                Caractéristiques techniques relevées
              </h2>
            </div>
            <dl className="divide-y divide-[#eceee7]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <dt className="text-[#5b665f]">{spec.label}</dt>
                  <dd className="font-semibold text-[#1f2622] sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Points forts & limites */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-[#c4d6cb] p-5 space-y-3">
              <h3 className="text-base font-bold text-[#22463c]">Atouts retenus</h3>
              <ul className="space-y-2.5 text-sm text-[#3e4943]">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#2f5d50] shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-[#d5d0e6] p-5 space-y-3">
              <h3 className="text-base font-bold text-[#544f70]">Limites à anticiper</h3>
              <ul className="space-y-2.5 text-sm text-[#3e4943]">
                {product.cons.map((con) => (
                  <li key={con} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#6d688a] shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl bg-[#f1efe6] border border-[#dfe2d8] p-6 space-y-2">
            <h2 className="text-lg font-bold text-[#1f2622]">
              Synthèse de {SITE_CONFIG.author}
            </h2>
            <p className="text-sm sm:text-base text-[#3e4943] leading-relaxed">
              {product.technicalVerdict}
            </p>
          </section>
        </div>

        {/* Colonne latérale sticky */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white rounded-3xl border border-[#dfe2d8] overflow-hidden shadow-sm">
            <div className="h-56">
              <ProductVisual
                visualKey={product.visualKey}
                brand={product.brand}
                categorySlug={product.categorySlug}
              />
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#5b665f]">
                  <span>Positionnement budgétaire</span>
                  <span className="font-bold text-[#1f2622] px-2 py-0.5 rounded bg-[#f1efe6]">
                    {product.priceRange}
                  </span>
                </div>
                <p className="text-lg font-bold text-[#1f2622]">{product.priceIndication}</p>
                <p className="text-xs text-[#5b665f]">{SITE_CONFIG.budgetNote}</p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#eceee7]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5b665f]">
                  Positions &amp; repères
                </span>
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
              </div>

              <AmazonButton
                asinOrQuery={product.affiliateUrl || product.amazonAsin || product.amazonQuery}
                className="w-full"
              />

              <div className="flex items-start gap-2 text-xs text-[#5b665f]">
                <ShieldCheck className="w-4 h-4 text-[#2f5d50] shrink-0 mt-0.5" />
                <span>
                  Lien affilié ouvrant Amazon.fr dans un nouvel onglet pour vérifier les variantes,
                  dimensions et conditions en vigueur.
                </span>
              </div>
            </div>
          </div>

          <AffiliateDisclaimer compact />

          {relatedGuides.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#dfe2d8] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6d688a]">
                <BookOpen className="w-4 h-4" />
                <span>Guide comparatif associé</span>
              </div>
              {relatedGuides.map((g) => (
                <Link
                  key={g.id}
                  href={`/guides/${g.slug}`}
                  className="block p-3 rounded-xl bg-[#f8f7f2] hover:bg-[#efedf6] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#1f2622]">{g.title}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f5d50] mt-1">
                    Lire le dossier <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {siblingProducts.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#dfe2d8] p-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5b665f]">
                Alternative dans le même rayon
              </span>
              <div className="space-y-2">
                {siblingProducts.map((sib) => (
                  <Link
                    key={sib.id}
                    href={`/${sib.slug}`}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[#eceee7] hover:border-[#2f5d50] text-sm"
                  >
                    <span className="font-semibold text-[#1f2622]">{sib.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#2f5d50] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
