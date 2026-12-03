import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SleepProduct } from "@/lib/types";
import { SITE_CONFIG } from "@/config/site";
import ProductVisual from "./ProductVisual";
import AmazonButton from "./AmazonButton";

interface ProductCardProps {
  product: SleepProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="sage-card rounded-2xl overflow-hidden flex flex-col h-full">
      <Link href={`/${product.slug}`} className="block h-52 relative overflow-hidden bg-[#f1efe6]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <ProductVisual
            visualKey={product.visualKey}
            brand={product.brand}
            categorySlug={product.categorySlug}
            compact
          />
        )}
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#22463c] border border-[#c4d6cb] shadow-xs">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1f2622]/85 text-white backdrop-blur-xs">
          {product.priceIndication}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#2f5d50]">
              {product.brand}
            </span>
            <span className="text-[11px] font-semibold text-[#6d688a] bg-[#efedf6] px-2.5 py-0.5 rounded-full">
              {product.subCategoryLabel}
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#1f2622] leading-snug">
            <Link href={`/${product.slug}`} className="hover:text-[#2f5d50] transition-colors">
              {product.title}
            </Link>
          </h3>

          <p className="text-sm text-[#4c5650] leading-relaxed line-clamp-2">{product.tagline}</p>

          <ul className="space-y-1.5 text-xs text-[#24302a]">
            {product.pros.slice(0, 2).map((pro) => (
              <li
                key={pro}
                className="flex items-start gap-2 bg-[#f8f7f2] px-2.5 py-1.5 rounded-lg border border-[#eceee7]"
              >
                <Check className="w-3.5 h-3.5 text-[#2f5d50] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{pro}</span>
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-1 gap-1 pt-2 border-t border-[#eceee7] text-xs">
            {product.specs.slice(0, 2).map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-2">
                <dt className="text-[#5b665f]">{spec.label}</dt>
                <dd className="font-semibold text-[#1f2622] text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pt-3 border-t border-[#eceee7] space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] text-[#5b665f]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2f5d50] shrink-0" />
            <span>{SITE_CONFIG.budgetNote}</span>
          </div>

          <AmazonButton
            asinOrQuery={product.affiliateUrl || product.amazonAsin || product.amazonQuery}
            label="Voir le prix sur Amazon.fr"
            className="w-full py-2.5 text-sm"
          />

          <Link
            href={`/${product.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#eef3ef] hover:bg-[#dfe9e2] text-[#22463c] text-xs font-semibold transition-colors"
          >
            <span>Lire la fiche technique complète</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
