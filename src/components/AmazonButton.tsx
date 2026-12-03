import React from "react";
import { ExternalLink } from "lucide-react";
import { buildAmazonAffiliateUrl } from "@/config/affiliate";
import { SITE_CONFIG } from "@/config/site";

interface AmazonButtonProps {
  asinOrQuery: string;
  label?: string;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function AmazonButton({
  asinOrQuery,
  label = SITE_CONFIG.ctaLabel,
  className = "",
  variant = "primary",
}: AmazonButtonProps) {
  const href = buildAmazonAffiliateUrl(asinOrQuery);

  const baseStyles =
    variant === "primary"
      ? "amazon-cta rounded-xl px-5 py-3.5 text-sm sm:text-base shadow-sm"
      : "bg-white hover:bg-[#eef3ef] text-[#22463c] border border-[#2f5d50] rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 text-center ${baseStyles} ${className}`}
    >
      <span>{label}</span>
      <ExternalLink className="w-4 h-4 shrink-0" />
    </a>
  );
}
