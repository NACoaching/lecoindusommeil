import { SITE_CONFIG } from "./site";

export const AFFILIATE_CONFIG = {
  amazonTrackingTag: SITE_CONFIG.amazonTag,
  defaultMarketplace: SITE_CONFIG.amazonMarketplace,
};

/**
 * Construit systématiquement une URL Amazon.fr conforme avec le tag partenaire.
 * - Lien court officiel (amzn.to / link.amazon / a.co) : conservé tel quel
 * - ASIN 10 caractères : https://www.amazon.fr/dp/<ASIN>?tag=...
 * - URL Amazon directe : extrait l'ASIN ou applique le tag
 * - Requête texte produit : https://www.amazon.fr/s?k=...&tag=...
 */
export function buildAmazonAffiliateUrl(
  asinOrQueryOrUrl: string,
  customTag?: string
): string {
  const tag = customTag || AFFILIATE_CONFIG.amazonTrackingTag;
  if (!asinOrQueryOrUrl) return `https://www.amazon.fr/?tag=${encodeURIComponent(tag)}`;

  const trimmed = asinOrQueryOrUrl.trim();

  if (
    trimmed.includes("amzn.to/") ||
    trimmed.includes("link.amazon/") ||
    trimmed.includes("a.co/")
  ) {
    return trimmed;
  }

  if (/^[A-Z0-9]{10}$/i.test(trimmed)) {
    return `https://www.amazon.fr/dp/${trimmed.toUpperCase()}?tag=${encodeURIComponent(tag)}`;
  }

  const asinMatch = trimmed.match(/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  if (asinMatch && asinMatch[1]) {
    return `https://www.amazon.fr/dp/${asinMatch[1].toUpperCase()}?tag=${encodeURIComponent(tag)}`;
  }

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const url = new URL(trimmed);
      if (url.hostname.includes("amazon.")) {
        url.searchParams.set("tag", tag);
        return url.toString();
      }
    } catch {
      // Fallback recherche Amazon.fr
    }
  }

  return `https://www.amazon.fr/s?k=${encodeURIComponent(trimmed)}&tag=${encodeURIComponent(tag)}`;
}
