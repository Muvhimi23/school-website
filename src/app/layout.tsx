import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG, SALON_BRANCHES } from "@/data/kuhleData";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Kuhle Nails and Beauty is an established South African beauty salon and training academy in Cape Town offering elevated acrylic & gel nails, pedicures, lash extensions, beauty training, and business mentorship.",
  keywords: [
    "Kuhle Nails and Beauty",
    "Nail Salon Cape Town",
    "Acrylic Nails Cape Town",
    "Gel Nails Khayelitsha",
    "Bellville Nail Salon",
    "Parklands Nail Salon",
    "Lash Extensions Cape Town",
    "Beauty Academy South Africa",
    "Nail Technician Training Cape Town",
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description:
      "Accessible luxury nail artistry, lash styling, beauty training, and entrepreneurship mentorship across Cape Town.",
    images: [
      {
        url: "/images/og-kuhle.webp",
        width: 1200,
        height: 900,
        alt: "Kuhle Nails and Beauty — Redefining Beauty Across Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description:
      "Elevated nail artistry, lash extensions, beauty training & mentorship in Cape Town, South Africa.",
    images: ["/images/og-kuhle.webp"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
    telephone: "+27840250419",
    email: SITE_CONFIG.contact.email,
    foundingDate: "2018-10",
    priceRange: "R50 - R350",
    image: `${SITE_CONFIG.siteUrl}/images/hero-nails-burgundy.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SALON_BRANCHES[0].address,
      addressLocality: SALON_BRANCHES[0].city,
      postalCode: SALON_BRANCHES[0].postalCode,
      addressCountry: "ZA",
    },
    department: SALON_BRANCHES.map((branch) => ({
      "@type": "BeautySalon",
      name: `${SITE_CONFIG.brandName} — ${branch.name}`,
      telephone: "+27840250419",
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.city,
        ...(branch.postalCode ? { postalCode: branch.postalCode } : {}),
        addressCountry: "ZA",
      },
    })),
    sameAs: [
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.tiktok,
      SITE_CONFIG.socials.linktree,
    ],
  };

  return (
    <html
      lang="en-ZA"
      className={`${cormorant.variable} ${bodoni.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#251A1C]">
        {children}
      </body>
    </html>
  );
}
