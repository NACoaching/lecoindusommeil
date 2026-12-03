"use client";

import React from "react";
import { SleepProduct } from "@/lib/types";
import AmazonButton from "./AmazonButton";

interface StickyProductBarProps {
  product: SleepProduct;
}

export default function StickyProductBar({ product }: StickyProductBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dfe2d8] px-4 py-3 shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#1f2622] truncate">{product.title}</p>
          <p className="text-[11px] text-[#5b665f] truncate">{product.priceIndication}</p>
        </div>
        <AmazonButton
          asinOrQuery={product.affiliateUrl || product.amazonAsin || product.amazonQuery}
          label="Voir sur Amazon"
          className="shrink-0 px-3.5 py-2 text-xs"
        />
      </div>
    </div>
  );
}
