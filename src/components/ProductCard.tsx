import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SleepProduct } from "@/lib/types";
import { SITE_CONFIG } from "@/config/site";
import ProductVisual from "./ProductVisual";

interface ProductCardProps {
  product: SleepProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="sage-card rounded-2xl overflow-hidden flex flex-col h-full">
      <Link href={`/${product.slug}`} className="block h-44 relative overflow-hidden">
        <ProductVisual
          visualKey={product.visualKey}
          brand={product.brand}
          categorySlug={product.categorySlug}
          compact
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#22463c] border border-[#c4d6cb] shadow-xs">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5b665f]">
            <span className="font-semibold text-[#6d688a]">{product.subCategoryLabel}</span>
            <span className="px-2 py-0.5 rounded-md bg-[#f1efe6] text-[#1f2622] font-medium">
              {product.priceRange}
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#1f2622] leading-snug">
            <Link href={`/${product.slug}`} className="hover:text-[#2f5d50] transition-colors">
              {product.title}
            </Link>
          </h3>

          <p className="text-sm text-[#4c5650] leading-relaxed line-clamp-2">{product.tagline}</p>

          <dl className="grid grid-cols-1 gap-1.5 pt-2 border-t border-[#eceee7] text-xs">
            {product.specs.slice(0, 2).map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-2">
                <dt className="text-[#5b665f]">{spec.label}</dt>
                <dd className="font-semibold text-[#1f2622] text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pt-3 border-t border-[#eceee7] space-y-2.5">
          <div className="flex items-start gap-1.5 text-xs text-[#4c5650]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2f5d50] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#1f2622]">{product.priceIndication}</span>
              <span className="block text-[11px] text-[#79837c]">{SITE_CONFIG.budgetNote}</span>
            </div>
          </div>

          <Link
            href={`/${product.slug}`}
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#eef3ef] hover:bg-[#2f5d50] text-[#22463c] hover:text-white text-sm font-semibold transition-colors"
          >
            <span>Voir la fiche technique</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
