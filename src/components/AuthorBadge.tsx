import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

interface AuthorBadgeProps {
  compact?: boolean;
  updatedAt?: string;
}

export default function AuthorBadge({ compact = false, updatedAt }: AuthorBadgeProps) {
  if (compact) {
    return (
      <div className="inline-flex items-center gap-2.5 text-sm text-[#5b665f]">
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-full bg-[#2f5d50] text-[#f8f7f2] font-bold text-xs flex items-center justify-center tracking-wide border border-[#c4d6cb]"
        >
          {SITE_CONFIG.authorInitials}
        </span>
        <span>
          Par{" "}
          <Link href="/a-propos" className="font-semibold text-[#1f2622] hover:text-[#2f5d50] underline decoration-[#c4d6cb]">
            {SITE_CONFIG.author}
          </Link>
          {updatedAt ? ` · Mis à jour le ${updatedAt}` : ""}
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#eef3ef] border border-[#c4d6cb] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div
        aria-hidden="true"
        className="w-14 h-14 rounded-2xl bg-[#2f5d50] text-[#f8f7f2] font-bold text-lg flex items-center justify-center shrink-0 tracking-wider shadow-sm"
      >
        {SITE_CONFIG.authorInitials}
      </div>
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-[#1f2622] text-base">{SITE_CONFIG.author}</span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white text-[#2f5d50] border border-[#c4d6cb]">
            {SITE_CONFIG.authorRole}
          </span>
        </div>
        <p className="text-sm text-[#4a554f] leading-relaxed">{SITE_CONFIG.authorBio}</p>
      </div>
    </div>
  );
}
