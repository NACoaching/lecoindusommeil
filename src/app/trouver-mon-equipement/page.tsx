import React from "react";
import { Metadata } from "next";
import { Compass } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import SleepDiagnosticQuiz from "@/components/SleepDiagnosticQuiz";

export const metadata: Metadata = {
  title: "Diagnostic équipement sommeil : trouver le matériel adapté",
  description:
    "Sélectionnez votre besoin prioritaire, votre position de sommeil dominante et votre budget indicatif pour identifier les équipements adaptés.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/trouver-mon-equipement`,
  },
};

export default function DiagnosticPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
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
