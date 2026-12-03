import React from "react";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales & Affiliation Amazon",
  description:
    "Informations éditeur, responsabilité éditoriale et mention légale relative au Programme Partenaires d'Amazon EU.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/mentions-legales`,
  },
};

export default function LegalPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <h1 className="text-3xl font-bold text-[#1f2622]">Mentions légales</h1>

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3 text-sm text-[#3e4943] leading-relaxed">
        <h2 className="text-lg font-bold text-[#1f2622]">1. Éditeur du site</h2>
        <p>
          Le site <strong>{SITE_CONFIG.name}</strong> est un média éditorial indépendant consacré à
          l&apos;équipement de literie et à l&apos;environnement du sommeil, rédigé sous le nom de plume{" "}
          <strong>{SITE_CONFIG.author}</strong>.
        </p>
        <p>
          Contact : <strong>{SITE_CONFIG.contactEmail}</strong>
        </p>
      </section>

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3 text-sm text-[#3e4943] leading-relaxed">
        <h2 className="text-lg font-bold text-[#1f2622]">
          2. Participation au Programme Partenaires d&apos;Amazon EU
        </h2>
        <p>{SITE_CONFIG.affiliateDisclaimer}</p>
        <p>
          Les tranches budgétaires mentionnées sur ce site sont purement indicatives. Les tarifs,
          la disponibilité et les conditions de livraison ou de retour susceptibles de s&apos;appliquer
          sont exclusivement ceux affichés sur Amazon.fr au moment de la consultation.
        </p>
      </section>

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3 text-sm text-[#3e4943] leading-relaxed">
        <h2 className="text-lg font-bold text-[#1f2622]">3. Avertissement santé</h2>
        <p>
          Les informations techniques publiées sur {SITE_CONFIG.name} ont une vocation purement
          informative sur le confort matériel et l&apos;ergonomie domestique. En cas de troubles
          persistants du sommeil, d&apos;apnée ou de douleurs chroniques, consultez un professionnel
          de santé.
        </p>
      </section>
    </div>
  );
}
