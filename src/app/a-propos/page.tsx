import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ShieldCheck, FileText, Ban } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import AuthorBadge from "@/components/AuthorBadge";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";

export const metadata: Metadata = {
  title: "À propos & Méthodologie",
  description:
    "Découvrez la démarche éditoriale indépendante de Nolwen Albanesi (EI) sur Le Coin du Sommeil : critères techniques vérifiables, transparence IA et zéro promesse médicale.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/a-propos`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_CONFIG.domain}/a-propos`,
    siteName: SITE_CONFIG.name,
    title: `À propos & Méthodologie | ${SITE_CONFIG.name}`,
    description:
      "Découvrez la démarche éditoriale indépendante de Nolwen Albanesi (EI) sur Le Coin du Sommeil : critères techniques vérifiables, transparence IA et zéro promesse médicale.",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `À propos de ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `À propos & Méthodologie | ${SITE_CONFIG.name}`,
    description:
      "Découvrez la démarche éditoriale indépendante de Nolwen Albanesi (EI) sur Le Coin du Sommeil : critères techniques vérifiables, transparence IA et zéro promesse médicale.",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function AboutPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.author,
    jobTitle: SITE_CONFIG.authorRole,
    description: SITE_CONFIG.authorBio,
    url: `${SITE_CONFIG.domain}/a-propos`,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <header className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3ef] text-[#22463c] border border-[#c4d6cb]">
          Ligne éditoriale &amp; transparence
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2622]">
          À propos de {SITE_CONFIG.name}
        </h1>
        <p className="text-base sm:text-lg text-[#4c5650] leading-relaxed">
          {SITE_CONFIG.shortDescription}
        </p>
      </header>

      <AuthorBadge />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#dfe2d8] p-5 space-y-2.5">
          <FileText className="w-5 h-5 text-[#2f5d50]" />
          <h2 className="text-lg font-bold text-[#1f2622]">Données vérifiables</h2>
          <p className="text-sm text-[#4c5650] leading-relaxed">
            Chaque fiche s&apos;appuie sur les caractéristiques physiques documentées par les
            fabricants : épaisseur en cm, zones de ressorts, ratio de poids, intensité en lux ou
            indice SNR en dB.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#dfe2d8] p-5 space-y-2.5">
          <ShieldCheck className="w-5 h-5 text-[#2f5d50]" />
          <h2 className="text-lg font-bold text-[#1f2622]">Aucune donnée inventée</h2>
          <p className="text-sm text-[#4c5650] leading-relaxed">
            Lorsqu&apos;un constructeur ne publie pas une mesure précise (comme une densité exacte en
            kg/m³), le site l&apos;indique explicitement au lieu de l&apos;estimer.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#dfe2d8] p-5 space-y-2.5">
          <Ban className="w-5 h-5 text-[#6d688a]" />
          <h2 className="text-lg font-bold text-[#1f2622]">Pas de promesse médicale</h2>
          <p className="text-sm text-[#4c5650] leading-relaxed">
            Nos comparatifs portent uniquement sur l&apos;ergonomie et le confort d&apos;environnement.
            Ils ne remplacent jamais un diagnostic ou un avis médical.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 sm:p-7 space-y-3 text-sm text-[#4c5650] leading-relaxed">
        <h2 className="text-xl font-bold text-[#1f2622]">
          Méthode éditoriale, transparence IA &amp; identité de l&apos;éditeur
        </h2>
        <p>
          <strong>{SITE_CONFIG.name}</strong> ne prétend pas disposer d&apos;un laboratoire de
          sommeil ni réaliser des essais cliniques sur chaque matelas ou oreiller. Nos dossiers
          reposent sur une <strong>analyse technique documentaire</strong> : vérification des
          fiches constructeurs (épaisseurs, densités de mousses lorsqu&apos;elles sont publiées,
          zones de ressorts, certifications textiles OEKO-TEX, lux et indices SNR en dB) et
          croisement des retours d&apos;usage long terme.
        </p>
        <p>
          Pour structurer nos comparatifs, vérifier la cohérence des tableaux et maintenir nos
          guides à jour, l&apos;éditeur utilise ponctuellement des <strong>outils d&apos;assistance
          éditoriale et d&apos;IA</strong>. Chaque dossier est relu, vérifié et assumé sous la
          responsabilité de l&apos;éditeur : aucune note inventée, aucun faux avis client, aucun
          prix Amazon figé et aucune allégation médicale.
        </p>
        <p className="text-xs text-[#5b665f] pt-1">
          Édité par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong> · SIRET{" "}
          <strong>991 351 032 00024</strong> · 63500 Orbeil, France ·{" "}
          <Link href="/contact" className="font-semibold text-[#2f5d50] underline">
            Contacter l&apos;éditeur
          </Link>{" "}
          ·{" "}
          <Link href="/mentions-legales" className="font-semibold text-[#2f5d50] underline">
            Mentions légales &amp; RGPD
          </Link>
        </p>
      </section>

      <AffiliateDisclaimer />
    </div>
  );
}
