import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://biliv-services.tg"),
  title: {
    default: "Biliv SERVICES | Livraison, Courses, Reexpedition au Togo",
    template: "%s | Biliv SERVICES",
  },
  description:
    "Biliv SERVICES simplifie la logistique au Togo: livraison locale express, courses et achats, reexpedition internationale et coursiers professionnels.",
  keywords: [
    "Biliv Services",
    "logistique Togo",
    "livraison Lome",
    "diaspora togolaise",
    "reexpedition internationale Togo",
    "coursier Togo",
    "livraison premium",
  ],
  category: "Logistique",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "Biliv SERVICES | On est la, tout pres",
    description:
      "Votre partenaire logistique au Togo et pour la diaspora: livraison, courses, reexpedition et coursiers dedies.",
    type: "website",
    locale: "fr_TG",
    siteName: "Biliv Services",
    url: "https://biliv-services.tg",
    images: [
      {
        url: "/og-biliv-services.png",
        width: 1200,
        height: 630,
        alt: "Biliv SERVICES - On est la, tout pres",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biliv SERVICES | Logistique Togo & Diaspora",
    description:
      "Livraison locale, courses & achats, reexpedition internationale, coursiers professionnels.",
    images: ["/og-biliv-services.png"],
  },
  other: {
    "geo.region": "TG-M",
    "geo.placename": "Lome",
    "geo.position": "6.1375;1.2123",
    ICBM: "6.1375, 1.2123",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
