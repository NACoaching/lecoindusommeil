import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: `Page introuvable (404) | ${SITE_CONFIG.name}`,
  },
  description:
    "La page demandée est introuvable ou a été déplacée. Retrouvez nos comparatifs literie, oreillers ergonomiques et guides sommeil.",
  alternates: {
    canonical: null,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#efedf6] text-[#544f70]">
        Page introuvable (404)
      </span>
      <h1 className="text-3xl font-bold text-[#1f2622]">
        Cette page n&apos;existe pas ou a été déplacée.
      </h1>
      <p className="text-[#4c5650]">
        Retrouvez l&apos;ensemble de nos guides comparatifs et fiches techniques depuis l&apos;accueil.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-[#2f5d50] text-white font-semibold text-sm"
        >
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/guides"
          className="px-5 py-2.5 rounded-xl bg-white border border-[#dfe2d8] text-[#1f2622] font-semibold text-sm"
        >
          Voir les guides
        </Link>
      </div>
    </div>
  );
}
