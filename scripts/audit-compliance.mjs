import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.join(__dirname, "../out");
const seoPlanPath = path.join(__dirname, "../seo-plan.csv");

const FORBIDDEN_SITES = [
  "coin-creatif.com",
  "tonideecadeau.com",
  "grain-et-tasse.com",
  "teletravail-confort.com",
  "lecoindelair.com",
];

const FORBIDDEN_AMAZON_PATTERNS = [
  { name: "AggregateRating schema", regex: /AggregateRating/i },
  { name: "JSON-LD Review schema", regex: /"@type"\s*:\s*"Review"/i },
  { name: "JSON-LD offers block", regex: /"offers"\s*:/i },
  { name: "JSON-LD InStock", regex: /InStock/i },
  { name: "JSON-LD shippingDetails", regex: /shippingDetails/i },
  { name: "JSON-LD merchantReturnDays", regex: /merchantReturnDays/i },
  { name: "Decimal Euro price", regex: /\d+,\d{2}\s*€/g },
  { name: "Star rating /5", regex: /[0-5][,.]\d\s*\/\s*5/g },
  {
    name: "Prime / stock / delivery promise",
    regex: /\b(en stock|livraison rapide|retour sous 30 jours|Amazon Prime)\b/gi,
  },
];

function walkFiles(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walkFiles(full));
    } else if (
      entry.name.endsWith(".html") ||
      entry.name.endsWith(".txt") ||
      entry.name.endsWith(".xml")
    ) {
      files.push(full);
    }
  }
  return files;
}

if (!fs.existsSync(outDir)) {
  console.error("Le dossier out/ est introuvable. Lancez d'abord npx next build --webpack.");
  process.exit(1);
}

const productsPath = path.join(__dirname, "../src/data/products.json");
const productSlugs = new Set(
  JSON.parse(fs.readFileSync(productsPath, "utf8")).map((p) => p.slug)
);

const files = walkFiles(outDir);
let errors = 0;

for (const file of files) {
  const rel = path.relative(outDir, file);
  const content = fs.readFileSync(file, "utf8");

  for (const site of FORBIDDEN_SITES) {
    if (content.toLowerCase().includes(site)) {
      console.error(`[FAIL Rule 1] Référence interdite à ${site} dans ${rel}`);
      errors++;
    }
  }

  for (const rule of FORBIDDEN_AMAZON_PATTERNS) {
    const match = content.match(rule.regex);
    if (match) {
      console.error(`[FAIL Rule 2] ${rule.name} détecté dans ${rel}: ${match[0]}`);
      errors++;
    }
  }

  if (file.endsWith(".html")) {
    const amazonLinks =
      content.match(
        /<a\b[^>]*href="https:\/\/(?:www\.amazon\.fr|link\.amazon|amzn\.to)[^"]*"[^>]*>/gi
      ) || [];
    for (const tag of amazonLinks) {
      if (
        !/target="_blank"/.test(tag) ||
        !/rel="nofollow sponsored noopener noreferrer"/.test(tag)
      ) {
        console.error(`[FAIL Rule 2 Link] Attributs manquants sur lien Amazon dans ${rel}: ${tag}`);
        errors++;
      }
    }

    const isErrorPage = rel === "404.html" || rel === "_not-found.html" || rel.startsWith("_not-found/");
    const pageSlug = rel.replace(/\/index\.html$/, "").replace(/\.html$/, "");
    const isProductPage = productSlugs.has(pageSlug);
    const isVoluntaryLegalNoindex =
      (rel === "mentions-legales.html" || rel === "mentions-legales/index.html") &&
      /<meta name="robots" content="noindex,\s*follow"/i.test(content);

    if (isProductPage) {
      if (!/<meta name="robots" content="noindex,\s*follow"/i.test(content)) {
        console.error(`[FAIL Rule 4] Fiche produit ${rel} n'est pas en noindex,follow`);
        errors++;
      }
    } else if (!isErrorPage && !isVoluntaryLegalNoindex && /<meta name="robots" content="noindex/i.test(content)) {
      console.error(`[FAIL Rule 8] noindex détecté sur une page indexable dans ${rel}`);
      errors++;
    }

    if (/Camille Delorme/i.test(content)) {
      console.error(`[FAIL E-E-A-T] Ancien auteur fantôme "Camille Delorme" détecté dans ${rel}`);
      errors++;
    }

    if (rel.startsWith("guides/") && rel !== "guides/index.html") {
      if (!/"author"\s*:\s*\{\s*"@type"\s*:\s*"Person"/.test(content)) {
        console.error(`[FAIL Rule 3] Schema author Person manquant dans ${rel}`);
        errors++;
      }
    }
  }
}

// Vérifier l'unicité des mots-clés principaux dans seo-plan.csv (Règle 6)
if (fs.existsSync(seoPlanPath)) {
  const lines = fs
    .readFileSync(seoPlanPath, "utf8")
    .trim()
    .split("\n")
    .slice(1);
  const seen = new Map();
  for (const line of lines) {
    const parts = line.split(",");
    const url = parts[0]?.trim();
    const kw = parts[3]?.trim().toLowerCase();
    if (!kw) continue;
    if (seen.has(kw)) {
      console.error(
        `[FAIL Rule 6] Mot-clé principal dupliqué "${kw}" entre ${seen.get(kw)} et ${url}`
      );
      errors++;
    }
    seen.set(kw, url);
  }
}

console.log(
  `Audit terminé : ${files.length} fichiers inspectés dans out/, ${errors} infraction(s).`
);
if (errors > 0) process.exit(1);
