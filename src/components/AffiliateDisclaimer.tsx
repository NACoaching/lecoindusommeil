import React from "react";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface AffiliateDisclaimerProps {
  compact?: boolean;
}

export default function AffiliateDisclaimer({ compact = false }: AffiliateDisclaimerProps) {
  return (
    <div
      className={`rounded-xl border border-[#dfe2d8] bg-[#f1efe6]/80 text-[#4c5650] ${
        compact ? "px-3.5 py-2.5 text-xs" : "px-4 py-3 text-xs sm:text-sm"
      } flex items-start gap-2.5 leading-relaxed`}
    >
      <Info className="w-4 h-4 text-[#2f5d50] shrink-0 mt-0.5" />
      <p>
        <strong className="text-[#1f2622]">Transparence affiliation :</strong>{" "}
        {SITE_CONFIG.affiliateDisclaimer} Les tranches budgétaires indiquées sont données à titre
        indicatif — consultez le prix exact, la disponibilité et les modalités de livraison sur
        Amazon.fr avant tout achat.
      </p>
    </div>
  );
}
