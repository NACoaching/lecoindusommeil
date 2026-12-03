"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, BookOpen, Package } from "lucide-react";
import { products, guides } from "@/lib/data";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedProducts: products.slice(0, 4),
        matchedGuides: guides.slice(0, 3),
      };
    }

    const matchedProducts = products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.subCategoryLabel.toLowerCase().includes(q)
      )
      .slice(0, 6);

    const matchedGuides = guides
      .filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.excerpt.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { matchedProducts, matchedGuides };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1f2622]/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Rechercher un équipement ou un guide"
    >
      <div
        className="w-full max-w-2xl bg-[#f8f7f2] rounded-2xl border border-[#dfe2d8] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-[#dfe2d8]">
          <Search className="w-5 h-5 text-[#2f5d50] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Matelas hybride, oreiller cervical, Loop Quiet 2, 300 lux..."
            className="w-full bg-transparent text-[#1f2622] placeholder-[#79837c] text-sm sm:text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b665f] hover:bg-[#f1efe6]"
            aria-label="Fermer la recherche"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.matchedGuides.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5b665f] mb-2 px-1">
                Guides comparatifs
              </p>
              <div className="space-y-1.5">
                {results.matchedGuides.map((guide) => (
                  <Link
                    key={guide.id}
                    href={`/guides/${guide.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#dfe2d8] hover:border-[#2f5d50] transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-[#6d688a] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#1f2622]">{guide.title}</p>
                        <p className="text-xs text-[#5b665f] line-clamp-1">{guide.excerpt}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2f5d50] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.matchedProducts.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5b665f] mb-2 px-1">
                Fiches techniques équipements
              </p>
              <div className="space-y-1.5">
                {results.matchedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#dfe2d8] hover:border-[#2f5d50] transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <Package className="w-4 h-4 text-[#2f5d50] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#1f2622]">{product.title}</p>
                        <p className="text-xs text-[#5b665f]">
                          {product.subCategoryLabel} · {product.priceIndication}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2f5d50] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.matchedGuides.length === 0 && results.matchedProducts.length === 0 && (
            <p className="text-center text-sm text-[#5b665f] py-6">
              Aucun équipement ni guide trouvé pour « {query} ».
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
