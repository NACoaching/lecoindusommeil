import React from "react";
import Link from "next/link";
import { Moon } from "lucide-react";
import { categories, guides } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-[#f1efe6] border-t border-[#dfe2d8] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#2f5d50] text-white flex items-center justify-center">
                <Moon className="w-4 h-4" />
              </span>
              <span className="font-bold text-lg text-[#1f2622]">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-[#4c5650] leading-relaxed">
              {SITE_CONFIG.shortDescription}
            </p>
            <p className="text-xs text-[#5b665f]">
              Édité par <strong className="text-[#1f2622]">{SITE_CONFIG.author}</strong> — analyse
              indépendante de fiches techniques et normes matériaux.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
              Rayons Sommeil
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[#4c5650]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categorie/${cat.slug}`}
                    className="hover:text-[#2f5d50] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2f5d50]">
              Guides &amp; Informations
            </p>
            <ul className="space-y-1.5 text-sm text-[#4c5650]">
              {guides.slice(0, 3).map((g) => (
                <li key={g.id}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="hover:text-[#2f5d50] transition-colors line-clamp-1"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link href="/trouver-mon-equipement" className="font-semibold text-[#2f5d50]">
                  Diagnostic équipement →
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-[#2f5d50]">
                  À propos &amp; Méthodologie
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-[#2f5d50]">
                  Mentions légales &amp; Affiliation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2f5d50]">
                  Contact &amp; Éditeur
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#dfe2d8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5b665f]">
          <p>
            <strong>Mention légale :</strong> {SITE_CONFIG.affiliateDisclaimer}
          </p>
          <p className="shrink-0">
            © {SITE_CONFIG.foundingYear} {SITE_CONFIG.name} · Sans conseil médical
          </p>
        </div>
      </div>
    </footer>
  );
}
