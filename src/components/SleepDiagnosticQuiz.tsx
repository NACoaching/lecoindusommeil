"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { RotateCcw, CheckCircle2, ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import AmazonButton from "./AmazonButton";
import AffiliateDisclaimer from "./AffiliateDisclaimer";

type NeedType = "dos" | "nuque" | "pression" | "reveil" | "bruit" | "chaleur";
type PositionType = "cote" | "dos" | "mixte";
type BudgetType = "essentiel" | "intermediaire" | "complet";

const NEED_OPTIONS: { id: NeedType; label: string; desc: string }[] = [
  { id: "dos", label: "Soutien du dos & du bassin", desc: "Matelas hybride ressorts + mousse" },
  { id: "nuque", label: "Alignement nuque & épaules", desc: "Oreiller cervical calibré" },
  { id: "pression", label: "Sensation d'enveloppement le soir", desc: "Couverture lestée microbilles" },
  { id: "reveil", label: "Réveil difficile sans lumière", desc: "Simulateur d'aube progressif" },
  { id: "bruit", label: "Bruit urbain, voisinage ou lumière", desc: "Bouchons dB, masque 3D ou bruit blanc" },
  { id: "chaleur", label: "Chambre chaude ou matelas trop ferme", desc: "Couette tempérée ou surmatelas gel" },
];

export default function SleepDiagnosticQuiz() {
  const [need, setNeed] = useState<NeedType | null>(null);
  const [position, setPosition] = useState<PositionType | null>(null);
  const [budget, setBudget] = useState<BudgetType | null>(null);

  const recommended = useMemo(() => {
    if (!need) return [];

    const categoryMap: Record<NeedType, string> = {
      dos: "matelas-hybrides",
      nuque: "oreillers-ergonomiques",
      pression: "couvertures-lestees",
      reveil: "reveils-simulateurs-aube",
      bruit: "isolation-sensorielle",
      chaleur: "confort-thermique",
    };

    const targetCategory = categoryMap[need];
    let matches = products.filter((p) => p.categorySlug === targetCategory);

    if (position === "cote") {
      const sideMatches = matches.filter((p) =>
        p.sleepPositions.some((pos) => pos.toLowerCase().includes("côté"))
      );
      if (sideMatches.length > 0) matches = sideMatches;
    }

    if (budget === "essentiel") {
      const budgetMatches = matches.filter(
        (p) => p.priceRange === "€" || p.priceRange === "€€"
      );
      if (budgetMatches.length > 0) matches = budgetMatches;
    }

    return matches;
  }, [need, position, budget]);

  const reset = () => {
    setNeed(null);
    setPosition(null);
    setBudget(null);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl border border-[#dfe2d8] p-6 sm:p-8 space-y-8 shadow-xs">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
            Étape 1 · Priorité de confort
          </span>
          <h2 className="text-xl font-bold text-[#1f2622]">
            Quel point souhaitez-vous améliorer en premier ?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {NEED_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNeed(opt.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  need === opt.id
                    ? "bg-[#eef3ef] border-[#2f5d50] ring-2 ring-[#2f5d50]/20"
                    : "bg-[#f8f7f2] border-[#dfe2d8] hover:border-[#9eb9ab]"
                }`}
              >
                <span className="block font-semibold text-sm text-[#1f2622]">{opt.label}</span>
                <span className="block text-xs text-[#5b665f] mt-1">{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-[#eceee7]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
            Étape 2 · Posture nocturne
          </span>
          <h2 className="text-xl font-bold text-[#1f2622]">
            Quelle est votre position d&apos;endormissement principale ?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "cote" as PositionType, label: "Sur le côté", desc: "Besoin de dégager l'épaule" },
              { id: "dos" as PositionType, label: "Sur le dos", desc: "Maintien lombaire & nuque neutre" },
              { id: "mixte" as PositionType, label: "Mixte / sur le ventre", desc: "Accueil adaptable et bas" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPosition(opt.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  position === opt.id
                    ? "bg-[#efedf6] border-[#6d688a] ring-2 ring-[#6d688a]/20"
                    : "bg-[#f8f7f2] border-[#dfe2d8] hover:border-[#6d688a]/50"
                }`}
              >
                <span className="block font-semibold text-sm text-[#1f2622]">{opt.label}</span>
                <span className="block text-xs text-[#5b665f] mt-1">{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-[#eceee7]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
            Étape 3 · Repère budgétaire
          </span>
          <h2 className="text-xl font-bold text-[#1f2622]">
            Dans quelle tranche indicative souhaitez-vous rester ?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "essentiel" as BudgetType, label: "Budget maîtrisé (€ à €€)", desc: "Moins de 90 € indicatifs" },
              { id: "intermediaire" as BudgetType, label: "Milieu de gamme (€€ à €€€)", desc: "Entre 60 € et 150 € indicatifs" },
              { id: "complet" as BudgetType, label: "Équipement complet (€€€€)", desc: "Toutes tranches dont literie" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBudget(opt.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  budget === opt.id
                    ? "bg-[#eef3ef] border-[#2f5d50] ring-2 ring-[#2f5d50]/20"
                    : "bg-[#f8f7f2] border-[#dfe2d8] hover:border-[#9eb9ab]"
                }`}
              >
                <span className="block font-semibold text-sm text-[#1f2622]">{opt.label}</span>
                <span className="block text-xs text-[#5b665f] mt-1">{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {need && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b665f] hover:text-[#1f2622]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Réinitialiser mes critères
            </button>
          </div>
        )}
      </div>

      {need && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#22463c]">
            <CheckCircle2 className="w-5 h-5 text-[#2f5d50]" />
            <h3 className="text-2xl font-bold">
              Équipements correspondants à votre profil ({recommended.length})
            </h3>
          </div>

          {recommended.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3">
              <p className="text-sm text-[#4c5650]">
                Les fiches produits Amazon vérifiées pour ce rayon sont en cours d&apos;ajout.
                Consultez dès maintenant nos critères techniques dans le guide dédié :
              </p>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2f5d50] hover:underline"
              >
                <span>Voir les guides comparatifs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {recommended.map((item) => (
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
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eef3ef] text-[#22463c] font-semibold">
                          {item.subCategoryLabel}
                        </span>
                        <span className="font-medium text-[#5b665f]">{item.priceIndication}</span>
                      </div>
                      <h4 className="text-lg font-bold text-[#1f2622]">{item.title}</h4>
                      <p className="text-sm text-[#4c5650]">{item.technicalVerdict}</p>
                      <ul className="space-y-1 text-xs text-[#3e4943] pt-2 border-t border-[#eceee7]">
                        {item.specs.slice(0, 3).map((s) => (
                          <li key={s.label} className="flex justify-between gap-2">
                            <span className="text-[#5b665f]">{s.label}</span>
                            <span className="font-semibold text-right">{s.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2 pt-2">
                      <AmazonButton
                        asinOrQuery={item.affiliateUrl || item.amazonAsin || item.amazonQuery}
                        className="w-full"
                      />
                      <Link
                        href={`/${item.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#2f5d50] hover:underline py-1"
                      >
                        <span>Lire l&apos;analyse technique complète</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <AffiliateDisclaimer />
        </div>
      )}
    </div>
  );
}
