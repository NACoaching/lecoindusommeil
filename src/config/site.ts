export const SITE_CONFIG = {
  name: "Le Coin du Sommeil",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://lecoindusommeil.com",
  tagline: "Comparatifs Literie & Sommeil",
  shortDescription:
    "Comparatifs techniques indépendants : matelas hybrides, oreillers cervicaux, couvertures lestées, simulateurs d'aube et équipements anti-bruit.",

  // Identité éditoriale réelle & vérifiable (E-E-A-T)
  author: "Nolwen Albanesi",
  authorInitials: "NA",
  authorRole: "Éditeur indépendant (EI) — Le Coin du Sommeil",
  authorBio:
    "Éditeur indépendant du Coin du Sommeil (EI, SIRET 991 351 032 00024). Je décrypte les fiches techniques des fabricants (densités de mousses, zones de ressorts, normes textiles, intensité lumineuse en lux et atténuation acoustique SNR) pour aider chacun à choisir un équipement adapté sans promesse médicale ni jargon marketing.",
  foundingYear: 2026,

  // Contact & Support
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@lecoindusommeil.com",
  ogImage: "/images/og-default.jpg",

  // Programme Partenaires Amazon
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_TAG || "coindusommeil-21",
  amazonMarketplace: "amazon.fr",

  // ID Google Search Console
  googleVerification:
    process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
    "-Aux3ztdAb0-tL9Rx6dE9oZDW7A2L88Ne8itZRIFJe8",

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
