import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Script IndexNow à exécuter UNIQUEMENT après le déploiement réel en production Cloudflare.
 * Usage :
 *   NEXT_PUBLIC_SITE_URL=https://lecoindusommeil.com NEXT_PUBLIC_INDEXNOW_KEY=xxxx npm run indexnow
 */
async function pingIndexNow() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const indexNowKey = process.env.NEXT_PUBLIC_INDEXNOW_KEY;

  if (!siteUrl || siteUrl.includes("localhost") || !indexNowKey) {
    console.error(
      "[IndexNow] Abandon : définissez NEXT_PUBLIC_SITE_URL (hors localhost) et NEXT_PUBLIC_INDEXNOW_KEY avant d'exécuter ce script."
    );
    process.exit(1);
  }

  const cleanBase = siteUrl.replace(/\/$/, "");
  const host = new URL(cleanBase).hostname;

  const products = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../src/data/products.json"), "utf8")
  );
  const categories = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../src/data/categories.json"), "utf8")
  );
  const guides = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../src/data/guides.json"), "utf8")
  );

  const urls = [
    cleanBase,
    `${cleanBase}/guides`,
    `${cleanBase}/trouver-mon-equipement`,
    `${cleanBase}/a-propos`,
    `${cleanBase}/mentions-legales`,
    ...categories.map((c) => `${cleanBase}/categorie/${c.slug}`),
    ...guides.map((g) => `${cleanBase}/guides/${g.slug}`),
    ...products.map((p) => `${cleanBase}/${p.slug}`),
  ];

  const payload = {
    host,
    key: indexNowKey,
    keyLocation: `${cleanBase}/${indexNowKey}.txt`,
    urlList: urls,
  };

  console.log(`[IndexNow] Envoi de ${urls.length} URLs pour ${host}...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`[IndexNow] Réponse HTTP : ${res.status}`);
}

pingIndexNow();
