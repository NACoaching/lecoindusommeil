import { NextResponse } from "next/server";
import { products, categories, guides } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  let output = `# ${SITE_CONFIG.name} — Documentation Technique Complète (llms-full)\n\n`;
  output += `URL canonique : ${SITE_CONFIG.domain}\n`;
  output += `Auteur : ${SITE_CONFIG.author}\n`;
  output += `Disclaimer : ${SITE_CONFIG.affiliateDisclaimer}\n\n`;

  output += `---\n\n## 1. Catégories\n\n`;
  categories.forEach((cat) => {
    output += `### ${cat.name}\n`;
    output += `- URL : ${SITE_CONFIG.domain}/categorie/${cat.slug}\n`;
    output += `- Résumé : ${cat.description}\n\n`;
  });

  output += `---\n\n## 2. Fiches Produits (sans notes/avis ni prix fixes)\n\n`;
  products.forEach((p) => {
    output += `### ${p.title}\n`;
    output += `- URL : ${SITE_CONFIG.domain}/${p.slug}\n`;
    output += `- Marque : ${p.brand} | Sous-catégorie : ${p.subCategoryLabel}\n`;
    output += `- Budget indicatif : ${p.priceIndication} (${SITE_CONFIG.budgetNote})\n`;
    output += `- Description : ${p.description}\n`;
    output += `- Caractéristiques :\n`;
    p.specs.forEach((s) => {
      output += `  - ${s.label} : ${s.value}\n`;
    });
    output += `- Atouts : ${p.pros.join(" ; ")}\n`;
    output += `- Limites : ${p.cons.join(" ; ")}\n`;
    output += `- Synthèse technique : ${p.technicalVerdict}\n\n`;
  });

  output += `---\n\n## 3. Guides & FAQ\n\n`;
  guides.forEach((g) => {
    output += `### ${g.title}\n`;
    output += `- URL : ${SITE_CONFIG.domain}/guides/${g.slug}\n`;
    output += `- Résumé : ${g.excerpt}\n`;
    if (g.faqs.length > 0) {
      output += `- FAQ :\n`;
      g.faqs.forEach((f) => {
        output += `  - Q : ${f.question} -> R : ${f.answer}\n`;
      });
    }
    output += "\n";
  });

  return new NextResponse(output, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
