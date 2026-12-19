import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Moon, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact — Le Coin du Sommeil",
  description: `Écrivez à Nolwen Albanesi, éditeur de ${SITE_CONFIG.name}, pour toute question sur nos dossiers literie, oreillers ergonomiques ou fiches techniques.`,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_CONFIG.domain}/contact`,
    siteName: SITE_CONFIG.name,
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Contacter la rédaction de ${SITE_CONFIG.name} par e-mail.`,
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `Contact — ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Contacter la rédaction de ${SITE_CONFIG.name} par e-mail.`,
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-7">
      <div className="space-y-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2f5d50]">
          <Moon className="w-3.5 h-3.5" />
          <span>Rédaction &amp; retours lecteurs</span>
        </p>
        <h1 className="text-3xl font-bold text-[#1f2622]">Écrire à {SITE_CONFIG.name}</h1>
        <p className="text-sm text-[#4c5650] leading-relaxed">
          Une densité de mousse ou un garnissage qui a changé chez un fabricant, un oreiller
          cervical que vous aimeriez voir analysé, ou une remarque sur l&apos;un de nos guides ? Vous
          pouvez nous joindre directement par e-mail.
        </p>
      </div>

      <section className="bg-white rounded-2xl border border-[#dfe2d8] p-6 space-y-4 text-sm text-[#3e4943] leading-relaxed">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2f5d50]/10 text-[#2f5d50]">
            <Mail className="w-4 h-4" />
          </span>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[#1f2622]">Contact direct par e-mail</h2>
            <p className="text-xs text-[#5b665f]">
              Nous répondons généralement sous 2 jours ouvrés :
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-block text-base font-bold text-[#2f5d50] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#dfe2d8] space-y-2">
          <h2 className="text-base font-bold text-[#1f2622]">Qui édite ce site ?</h2>
          <p>
            {SITE_CONFIG.name} est un média indépendant géré par{" "}
            <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong> (SIRET{" "}
            <strong>991 351 032 00024</strong>, SIREN 991 351 032, domicilié à 63500 Orbeil,
            France).
          </p>
          <p className="text-xs text-[#5b665f]">
            Deux précisions utiles avant d&apos;écrire : nous ne délivrons aucun avis médical (en
            cas d&apos;apnée, d&apos;insomnie persistante ou de douleurs cervicales chroniques,
            demandez conseil à un médecin ou kinésithérapeute), et nous ne gérons pas le SAV des
            commandes Amazon.fr. Retrouvez nos{" "}
            <Link href="/mentions-legales" className="font-semibold text-[#2f5d50] underline">
              mentions légales et politique RGPD
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
