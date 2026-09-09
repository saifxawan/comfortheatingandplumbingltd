import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b192c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Comfort Heating and Plumbing Ltd | Heating, Plumbing & Gas Services Peterborough",
  description:
    "Comfort Heating and Plumbing Ltd provides expert boiler installation, repairs, plumbing, and gas services across Peterborough, Cambridgeshire & surrounding areas. Call 07716 453204 for a free quote.",
  keywords: [
    "Comfort Heating and Plumbing Ltd",
    "Peterborough plumber",
    "Gas Safe registered engineer Peterborough",
    "Boiler installation Peterborough",
    "Boiler repair Peterborough",
    "Heating services Cambridgeshire",
    "Gas cooker installation",
    "Emergency plumber Peterborough",
    "Landlord gas safety certificates",
    "Central heating repair",
  ],
  authors: [{ name: "Comfort Heating and Plumbing Ltd", url: "https://www.comfortheatingandplumbing.co.uk" }],
  creator: "Comfort Heating and Plumbing Ltd",
  publisher: "Comfort Heating and Plumbing Ltd",
  metadataBase: new URL("https://www.comfortheatingandplumbing.co.uk"),
  alternates: {
    canonical: "https://www.comfortheatingandplumbing.co.uk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Comfort Heating and Plumbing Ltd | Heating, Plumbing & Gas Services",
    description:
      "Reliable boiler installation, repairs, plumbing & gas services across Peterborough & Cambridgeshire. Quality workmanship & free quotes.",
    url: "https://www.comfortheatingandplumbing.co.uk",
    siteName: "Comfort Heating and Plumbing Ltd",
    images: [
      {
        url: "https://www.comfortheatingandplumbing.co.uk/company_logo.png",
        width: 1200,
        height: 630,
        alt: "Comfort Heating and Plumbing Ltd Logo",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comfort Heating and Plumbing Ltd | Heating, Plumbing & Gas",
    description:
      "Reliable boiler installation, repairs, plumbing & gas services across Peterborough & Cambridgeshire. Call 07716 453204.",
    images: ["https://www.comfortheatingandplumbing.co.uk/company_logo.png"],
  },
  icons: {
    icon: "/company_logo.png",
    shortcut: "/company_logo.png",
    apple: "/company_logo.png",
  },
  other: {
    "geo.region": "GB-PTE",
    "geo.placename": "Peterborough",
    "geo.position": "52.5739;-0.2477",
    ICBM: "52.5739, -0.2477",
  },
};

// Schema.org LocalBusiness & HVACBusiness JSON-LD
const schemaOrgData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HVACBusiness", "Plumber", "LocalBusiness"],
      "@id": "https://www.comfortheatingandplumbing.co.uk/#organization",
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: "https://www.comfortheatingandplumbing.co.uk",
      logo: "https://www.comfortheatingandplumbing.co.uk/company_logo.png",
      image: "https://www.comfortheatingandplumbing.co.uk/company_logo.png",
      telephone: siteConfig.phone.raw,
      email: siteConfig.email,
      priceRange: "££",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        postalCode: siteConfig.address.postcode,
        addressCountry: "GB",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 52.5739,
        longitude: -0.2477,
      },
      areaServed: siteConfig.serviceAreas.map((area) => ({
        "@type": "AdministrativeArea",
        name: area,
      })),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      sameAs: [
        siteConfig.socials.facebook,
        siteConfig.socials.instagram,
        siteConfig.socials.linkedin,
      ].filter(Boolean),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Heating & Plumbing Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Boiler Installation",
              description: "Energy-efficient boiler installations for domestic properties.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Boiler Repairs",
              description: "Fast boiler diagnostics and repairs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Plumbing Services",
              description: "General domestic plumbing, leaks, and fixture installations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Gas Services & Safety Checks",
              description: "Gas appliance installation, pipework, and safety inspections.",
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18440973677"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18440973677');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgData) }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-brand-warmWhite text-brand-deepNavy`}>
        {children}
        <WhatsAppFloat />
        <CookieConsent />
      </body>
    </html>
  );
}

