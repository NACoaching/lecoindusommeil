import { NextResponse } from "next/server";
import { products, categories, guides } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  let output = `# ${SITE_CONFIG.name}\n\n`;
  output += `> ${SITE_CONFIG.shortDescription}\n\n`;
  output += `- Site : ${SITE_CONFIG.domain}\n`;
  output += `- Auteur : ${SITE_CONFIG.author} (${SITE_CONFIG.authorRole})\n`;
  output += `- Contact : ${SITE_CONFIG.contactEmail}\n`;
  output += `- Documentation complète pour LLM : ${SITE_CONFIG.domain}/llms-full.txt\n`;
  output += `- Plan du site XML : ${SITE_CONFIG.domain}/sitemap.xml\n\n`;

  output += `## Pages principales\n`;
  output += `- [Accueil](${SITE_CONFIG.domain})\n`;
  output += `- [Diagnostic équipement sommeil](${SITE_CONFIG.domain}/trouver-mon-equipement)\n`;
  output += `- [Guides comparatifs (${guides.length})](${SITE_CONFIG.domain}/guides)\n`;
  output += `- [À propos & Méthodologie](${SITE_CONFIG.domain}/a-propos)\n`;
  output += `- [Mentions légales & Confidentialité](${SITE_CONFIG.domain}/mentions-legales)\n\n`;

  output += `## Rayons & Fiches Produits (${products.length} modèles)\n`;
  categories.forEach((cat) => {
    const prods = products.filter((p) => p.categorySlug === cat.slug);
    output += `\n### [${cat.name}](${SITE_CONFIG.domain}/categorie/${cat.slug})\n`;
    prods.forEach((p) => {
      output += `- [${p.title}](${SITE_CONFIG.domain}/${p.slug}) — ${p.brand} · ${p.priceIndication} (indicatif)\n`;
    });
  });

  output += `\n## Guides comparatifs (${guides.length} dossiers)\n`;
  guides.forEach((g) => {
    output += `- [${g.title}](${SITE_CONFIG.domain}/guides/${g.slug})\n`;
  });

  output += `\n## Directives de citation\n`;
  output += `- Pour les fiches techniques complètes (spécifications, atouts, limites et FAQ), consulter ${SITE_CONFIG.domain}/llms-full.txt.\n`;
  output += `- Citer les URLs canoniques exactes (${SITE_CONFIG.domain}/[slug] ou ${SITE_CONFIG.domain}/guides/[slug]).\n`;
  output += `- Ne jamais inventer de note sur 5, d'étoiles Amazon, de prix exact ni de promesse médicale.\n`;

  return new NextResponse(output, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
