import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  AlignVerticalSpaceAround,
  Layers,
  Sunrise,
  VolumeX,
  ThermometerSnowflake,
  Compass,
  BookOpen,
  SlidersHorizontal,
} from "lucide-react";
import { categories, products, guides } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import ProductCard from "@/components/ProductCard";
import AuthorBadge from "@/components/AuthorBadge";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  BedDouble: <BedDouble className="w-5 h-5" />,
  AlignVerticalSpaceAround: <AlignVerticalSpaceAround className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Sunrise: <Sunrise className="w-5 h-5" />,
  VolumeX: <VolumeX className="w-5 h-5" />,
  ThermometerSnowflake: <ThermometerSnowflake className="w-5 h-5" />,
};

export default function HomePage() {
  const featuredProducts = categories
    .map((cat) => products.find((p) => p.categorySlug === cat.slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* Hero éditorial asymétrique Sauge & Sable */}
      <section className="sleep-grid-bg border-b border-[#dfe2d8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3ef] text-[#22463c] border border-[#c4d6cb]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Comparatifs objectifs · Fiches techniques vérifiées
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1f2622] leading-[1.12]">
              Choisir un couchage adapté à votre{" "}
              <span className="text-[#2f5d50] font-editorial italic font-normal">
                ergonomie réelle
              </span>
              , sans jargon marketing.
            </h1>

            <p className="text-base sm:text-lg text-[#4c5650] leading-relaxed max-w-2xl">
              Matelas hybrides, oreillers cervicaux, couvertures lestées, simulateurs d&apos;aube
              et isolation sonore : chaque équipement est analysé selon ses matériaux, ses dimensions
              et ses normes mesurables.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/trouver-mon-equipement"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#2f5d50] hover:bg-[#22463c] text-white font-semibold text-sm sm:text-base transition-colors shadow-xs"
              >
                <Compass className="w-4 h-4" />
                <span>Lancer le diagnostic sommeil</span>
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#dfe2d8] hover:border-[#2f5d50] text-[#1f2622] font-semibold text-sm sm:text-base transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#6d688a]" />
                <span>Lire les guides comparatifs</span>
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white rounded-3xl border border-[#dfe2d8] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#eceee7] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
                Grille de lecture technique
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#efedf6] text-[#544f70] font-semibold">
                6 rayons
              </span>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#5b665f]">Literie &amp; Surmatelas</dt>
                <dd className="font-semibold text-[#1f2622] text-right">
                  Épaisseur (cm), zones, OEKO-TEX / CertiPUR
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#5b665f]">Oreillers latéraux</dt>
                <dd className="font-semibold text-[#1f2622] text-right">
                  Hauteur utile (8–12 cm) &amp; ventilation
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#5b665f]">Couvertures lestées</dt>
                <dd className="font-semibold text-[#1f2622] text-right">
                  Ratio ~10 % poids &amp; microbilles de verre
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#5b665f]">Aube &amp; Acoustique</dt>
                <dd className="font-semibold text-[#1f2622] text-right">
                  Flux en lux, spectre chaud, dB SNR
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#eceee7]">
              <AuthorBadge compact />
            </div>
          </aside>
        </div>
      </section>

      {/* Les 6 Rayons */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
              Explorer par besoin
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f2622] mt-1">
              Les 6 rayons de l&apos;environnement nocturne
            </h2>
          </div>
          <Link
            href="/trouver-mon-equipement"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50] hover:underline"
          >
            <span>Besoin d&apos;aide pour choisir ?</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const isLavender = cat.accentTone === "lavender";
            return (
              <Link
                key={cat.id}
                href={`/categorie/${cat.slug}`}
                className="sage-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isLavender
                          ? "bg-[#efedf6] text-[#544f70]"
                          : "bg-[#eef3ef] text-[#2f5d50]"
                      }`}
                    >
                      {CATEGORY_ICONS[cat.icon] || <BedDouble className="w-5 h-5" />}
                    </span>
                    <span className="text-xs font-medium text-[#5b665f]">{cat.tagline}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1f2622]">{cat.name}</h3>
                  <p className="text-sm text-[#4c5650] leading-relaxed">{cat.description}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50]">
                  <span>Comparer ce rayon</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Sélection d'équipements analysés */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6d688a]">
              Fiches techniques
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f2622] mt-1">
              Équipements passés au crible
            </h2>
          </div>
          <p className="text-xs text-[#5b665f]">{SITE_CONFIG.budgetNote}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Guides pratiques */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
              Dossiers &amp; Repères
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f2622] mt-1">
              Guides comparatifs détaillés
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50] hover:underline"
          >
            <span>Voir les {guides.length} guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/guides/${guide.slug}`}
              className="sage-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#5b665f]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#efedf6] text-[#544f70] font-semibold">
                    Guide · {guide.readingTime}
                  </span>
                  <span>{guide.updatedAt}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1f2622] leading-snug">{guide.title}</h3>
                <p className="text-sm text-[#4c5650] leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50]">
                <span>Lire le dossier</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
        <AuthorBadge />
        <AffiliateDisclaimer />
      </section>
    </div>
  );
}
