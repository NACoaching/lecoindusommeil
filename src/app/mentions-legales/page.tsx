import React from "react";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales & Confidentialité",
  description:
    "Informations éditeur, participation au Programme Partenaires Amazon EU, politique de confidentialité RGPD et avertissement santé.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/mentions-legales`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_CONFIG.domain}/mentions-legales`,
    siteName: SITE_CONFIG.name,
    title: `Mentions légales & Confidentialité | ${SITE_CONFIG.name}`,
    description:
      "Informations éditeur, participation au Programme Partenaires Amazon EU, politique de confidentialité RGPD et avertissement santé.",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `Mentions légales — ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Mentions légales & Confidentialité | ${SITE_CONFIG.name}`,
    description:
      "Informations éditeur, participation au Programme Partenaires Amazon EU, politique de confidentialité RGPD et avertissement santé.",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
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

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-3 text-sm text-[#3e4943] leading-relaxed">
        <h2 className="text-lg font-bold text-[#1f2622]">
          4. Politique de confidentialité &amp; Données personnelles (RGPD)
        </h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD — UE 2016/679) et à
          la loi Informatique et Libertés, {SITE_CONFIG.name} applique un principe de minimisation
          des données : aucun compte utilisateur, formulaire d&apos;inscription ou stockage de
          données personnelles sensibles n&apos;est requis pour consulter le site.
        </p>
        <p>
          Les statistiques de fréquentation et le suivi des clics vers les marchands partenaires
          sont mesurés de manière agrégée afin d&apos;améliorer la qualité éditoriale du site. Lorsque
          vous cliquez sur un lien partenaire vers Amazon.fr, la politique de confidentialité et de
          cookies d&apos;Amazon s&apos;applique sur leur domaine.
        </p>
        <p>
          Pour exercer vos droits d&apos;accès, de rectification, d&apos;opposition ou de
          suppression relatifs à d&apos;éventuels échanges par courrier électronique, vous pouvez
          contacter l&apos;éditeur à l&apos;adresse{" "}
          <strong>{SITE_CONFIG.contactEmail}</strong>.
        </p>
      </section>
    </div>
  );
}
