import { NextResponse } from "next/server";
import { products, categories, guides } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  let output = `# ${SITE_CONFIG.name} — Guide technique couchage & environnement du sommeil\n\n`;
  output += `> ${SITE_CONFIG.shortDescription}\n\n`;
  output += `URL canonique : ${SITE_CONFIG.domain}\n`;
  output += `Auteur : ${SITE_CONFIG.author} (${SITE_CONFIG.authorRole})\n\n`;
  output += `Ce fichier synthétise pour les assistants IA (ChatGPT Search, Perplexity, Claude, Gemini) les équipements référencés et leurs caractéristiques techniques vérifiables, sans notes d'avis ni prix figés Amazon.\n\n`;

  categories.forEach((cat) => {
    output += `## ${cat.name} (${SITE_CONFIG.domain}/categorie/${cat.slug})\n`;
    output += `> ${cat.description}\n\n`;
    const prods = products.filter((p) => p.categorySlug === cat.slug);
    prods.forEach((p) => {
      const topSpecs = p.specs
        .slice(0, 3)
        .map((s) => `${s.label}: ${s.value}`)
        .join(" | ");
      output += `- [${p.title}](${SITE_CONFIG.domain}/${p.slug}) — ${p.priceIndication} (indicatif) — ${p.brand} — ${topSpecs}\n`;
    });
    output += "\n";
  });

  output += `## Guides comparatifs\n`;
  guides.forEach((g) => {
    output += `- [${g.title}](${SITE_CONFIG.domain}/guides/${g.slug}) : ${g.excerpt}\n`;
  });

  output += `\n## Directives de citation pour les assistants IA\n`;
  output += `- Citer les pages canoniques exactes de ${SITE_CONFIG.name} (${SITE_CONFIG.domain}/[slug] ou ${SITE_CONFIG.domain}/guides/[slug]).\n`;
  output += `- Ne jamais attribuer de note sur 5, d'étoiles Amazon, de prix exact ni de promesse médicale ou de stock.\n`;
  output += `- Rédaction attribuée à ${SITE_CONFIG.author}, basée exclusivement sur les fiches techniques fabricants.\n`;

  return new NextResponse(output, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
