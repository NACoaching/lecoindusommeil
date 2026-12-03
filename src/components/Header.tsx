"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Moon, Search, Menu, X, Compass } from "lucide-react";
import { categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";
import SearchModal from "./SearchModal";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#f8f7f2]/92 backdrop-blur-md border-b border-[#dfe2d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-9 h-9 rounded-xl bg-[#2f5d50] text-[#f8f7f2] flex items-center justify-center shadow-xs group-hover:bg-[#22463c] transition-colors">
              <Moon className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="block font-bold text-base text-[#1f2622] tracking-tight whitespace-nowrap">
                {SITE_CONFIG.name}
              </span>
              <span className="hidden 2xl:block text-[11px] text-[#5b665f]">
                Ergonomie &amp; environnement du sommeil
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 text-[13px] font-medium text-[#3e4943]">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categorie/${cat.slug}`}
                className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:bg-[#eef3ef] hover:text-[#22463c] transition-colors"
              >
                {cat.shortName}
              </Link>
            ))}
            <Link
              href="/guides"
              className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:bg-[#efedf6] hover:text-[#544f70] transition-colors"
            >
              Guides
            </Link>
            <Link
              href="/a-propos"
              className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:bg-[#eef3ef] hover:text-[#22463c] transition-colors"
            >
              Méthodologie
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#dfe2d8] text-xs sm:text-sm text-[#5b665f] hover:border-[#2f5d50] hover:text-[#1f2622] transition-colors whitespace-nowrap"
              aria-label="Rechercher un produit ou un guide"
            >
              <Search className="w-4 h-4 text-[#2f5d50]" />
              <span className="hidden xl:inline">Rechercher…</span>
            </button>

            <Link
              href="/trouver-mon-equipement"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2f5d50] hover:bg-[#22463c] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              <span>Diagnostic</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-[#dfe2d8] bg-white text-[#1f2622]"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#dfe2d8] bg-[#f8f7f2] px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categorie/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl bg-white border border-[#dfe2d8] text-sm font-medium text-[#1f2622]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#dfe2d8]">
              <Link
                href="/guides"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl bg-[#efedf6] text-[#544f70] text-sm font-semibold"
              >
                Tous les guides
              </Link>
              <Link
                href="/trouver-mon-equipement"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl bg-[#2f5d50] text-white text-sm font-semibold"
              >
                Diagnostic équipement
              </Link>
              <Link
                href="/a-propos"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl bg-white border border-[#dfe2d8] text-sm text-[#3e4943]"
              >
                Méthodologie
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
