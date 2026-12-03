"use client";

import React, { useState } from "react";
import { CategorySubtheme, SleepProduct } from "@/lib/types";
import ProductCard from "./ProductCard";

interface CategoryFilterGridProps {
  products: SleepProduct[];
  subCategories: CategorySubtheme[];
}

export default function CategoryFilterGrid({
  products,
  subCategories,
}: CategoryFilterGridProps) {
  const [selectedSub, setSelectedSub] = useState<string>("all");

  const filtered =
    selectedSub === "all"
      ? products
      : products.filter((p) => p.subCategory === selectedSub);

  return (
    <div className="space-y-6">
      {subCategories.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedSub("all")}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              selectedSub === "all"
                ? "bg-[#2f5d50] text-white border-[#2f5d50]"
                : "bg-white text-[#4c5650] border-[#dfe2d8] hover:border-[#2f5d50]"
            }`}
          >
            Tous les équipements ({products.length})
          </button>
          {subCategories.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSelectedSub(sub.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                selectedSub === sub.id
                  ? "bg-[#2f5d50] text-white border-[#2f5d50]"
                  : "bg-white text-[#4c5650] border-[#dfe2d8] hover:border-[#2f5d50]"
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
