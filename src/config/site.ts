export const SITE_CONFIG = {
  name: "Le Coin du Sommeil",
  // Reste sur localhost en développement local ; renseigner NEXT_PUBLIC_SITE_URL au moment du déploiement Cloudflare.
  domain: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "Équipements du Couchage & Environnement Nocturne",
  shortDescription:
    "Comparatifs techniques indépendants et guides pratiques pour choisir votre matelas hybride, oreiller ergonomique, couverture lestée, simulateur d'aube et équipement anti-bruit.",

  // Identité E-E-A-T unique (Personne physique - jamais "Organization" ou "La rédaction")
  author: "Camille Delorme",
  authorInitials: "CD",
  authorRole: "Rédactrice spécialisée en ergonomie du couchage & hygiène du sommeil",
  authorBio:
    "Passionnée par l'ergonomie domestique et l'environnement de la chambre, Camille Delorme décrypte les fiches techniques des fabricants (densités de mousses, normes textiles, intensité lumineuse en lux et atténuation acoustique) pour aider chaque dormeur à choisir un équipement adapté sans jargon commercial.",
  foundingYear: 2026,

  // Contact & Support
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@lecoindusommeil.com",

  // Programme Partenaires Amazon (tag provisoire tant que non déclaré après mise en ligne)
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_TAG || "A-DEFINIR-21",
  amazonMarketplace: "amazon.fr",

  // ID Google Search Console (vide en local ; renseigner NEXT_PUBLIC_GSC_VERIFICATION après mise en ligne)
  googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",

  // Mention légale obligatoire Amazon Partenaires
  affiliateDisclaimer:
    "En tant que Partenaire Amazon, Le Coin du Sommeil réalise un bénéfice sur les achats remplissant les conditions requises.",
  budgetNote: "Budget indicatif — voir le prix exact sur Amazon.fr",
  ctaLabel: "Consulter le prix, la disponibilité et la livraison sur Amazon.fr",

  // Palette Sauge apaisante & sable
  theme: {
    sage: "#2f5d50",
    sageSoft: "#eef3ef",
    ivory: "#f8f7f2",
    sand: "#f1efe6",
    lavender: "#6d688a",
    lavenderSoft: "#efedf6",
    ink: "#1f2622",
    muted: "#5b665f",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
