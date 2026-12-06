import type { Metadata } from "next";
import { Outfit, Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/config/site";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.shortDescription,
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.author,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.shortDescription,
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.shortDescription,
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(SITE_CONFIG.googleVerification
    ? { verification: { google: SITE_CONFIG.googleVerification } }
    : {}),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} ${lora.variable} ${dmSans.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms.txt"
          title="LLM Context"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8f7f2] text-[#1f2622]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Affiliate Pulse Tracker avec exclusion propriétaire */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                  if (window.location.search) {
                    var p = new URLSearchParams(window.location.search);
                    if (p.get('admin') === 'true' || p.get('ignore') === '1' || p.get('ignore_tracker') === 'true') {
                      localStorage.setItem('outcliq_ignore', 'true');
                      console.info('[Tracker] Mode propriétaire activé : vos visites sont ignorées.');
                    } else if (p.get('admin') === 'false' || p.get('ignore') === '0') {
                      localStorage.removeItem('outcliq_ignore');
                      console.info('[Tracker] Mode propriétaire désactivé : tracking réactivé.');
                    }
                  }
                  if (isLocal || localStorage.getItem('outcliq_ignore') === 'true' || localStorage.getItem('ignore_tracker') === 'true' || localStorage.getItem('admin') === 'true') {
                    return;
                  }
                  var s = document.createElement('script');
                  s.defer = true;
                  s.src = "${process.env.NEXT_PUBLIC_TRACKER_URL || "https://affiliate-tracker-nacoachings-projects.vercel.app"}/tracker.js";
                  s.setAttribute('data-site', 'lecoindusommeil.com');
                  document.head.appendChild(s);
                } catch (e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
