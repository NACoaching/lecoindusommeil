import React from "react";
import { Metadata } from "next";
import { Compass } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import SleepDiagnosticQuiz from "@/components/SleepDiagnosticQuiz";

export const metadata: Metadata = {
  title: "Diagnostic Équipement Sommeil",
  description:
    "Sélectionnez votre besoin prioritaire, votre position de sommeil dominante et votre budget indicatif pour identifier les équipements adaptés.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/trouver-mon-equipement`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_CONFIG.domain}/trouver-mon-equipement`,
    siteName: SITE_CONFIG.name,
    title: `Diagnostic Équipement Sommeil | ${SITE_CONFIG.name}`,
    description:
      "Sélectionnez votre besoin prioritaire, votre position de sommeil dominante et votre budget indicatif pour identifier les équipements adaptés.",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `Diagnostic Sommeil — ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Diagnostic Équipement Sommeil | ${SITE_CONFIG.name}`,
    description:
      "Sélectionnez votre besoin prioritaire, votre position de sommeil dominante et votre budget indicatif pour identifier les équipements adaptés.",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function DiagnosticPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_CONFIG.domain}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Diagnostic Sommeil",
        item: `${SITE_CONFIG.domain}/trouver-mon-equipement`,
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header className="space-y-3 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3ef] text-[#22463c] border border-[#c4d6cb]">
          <Compass className="w-3.5 h-3.5" />
          Outil d&apos;orientation technique
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2622]">
          Quel équipement correspond à votre profil de dormeur ?
        </h1>
        <p className="text-base text-[#4c5650] leading-relaxed">
          Répondez aux trois critères ci-dessous pour filtrer les fiches techniques par besoin
          postural ou environnemental et par tranche budgétaire indicative.
        </p>
      </header>

      <SleepDiagnosticQuiz />
    </div>
  );
}
