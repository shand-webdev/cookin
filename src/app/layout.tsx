import type { Metadata } from "next";
import { Outfit, Playfair_Display, Geist } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const viewport = {
  themeColor: "#FFF9F0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Cook'in | Fresh Home-Cooked Food, Without Cooking (Bengaluru)",
  description: "Ditch oily restaurant delivery. Get verified, hygiene-trained home cooking partners in Bengaluru. 100% customized to your taste, oil, and health preferences in your own kitchen. Aadhaar & Police Verified.",
  keywords: "home cook bangalore, cook for home bangalore, home cooking service bengaluru, snabbit, urban company cook, domestic cook bangalore, ghar ka khana, healthy food bangalore",
  openGraph: {
    title: "Cook'in - Come Home To Fresh Food",
    description: "Verified partners arrive at your home and prepare fresh meals in your own kitchen. Active across Bengaluru.",
    url: "https://cookin.in",
    siteName: "Cook'in",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // SEO Structured Data (JSON-LD) for LocalBusiness & FoodService
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://cookin.in/#localbusiness",
        "name": "Cook'in Bengaluru",
        "image": "https://cookin.in/hero_family.png",
        "description": "On-demand home cooking platform in Bengaluru. Fresh home-cooked food made in your kitchen by background-verified and hygiene-trained partners.",
        "telephone": "+91-80-COOKIN-NOW",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "HSR Layout, Outer Ring Road",
          "addressLocality": "Bengaluru",
          "addressRegion": "Karnataka",
          "postalCode": "560102",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 12.9141,
          "longitude": 77.6413
        },
        "url": "https://cookin.in",
        "areaServed": [
          "Koramangala", "HSR Layout", "Indiranagar", "Whitefield", "JP Nagar", "Hebbal", "Jayanagar", "Electronic City", "Bellandur"
        ],
        "priceRange": "₹"
      },
      {
        "@type": "FoodService",
        "@id": "https://cookin.in/#foodservice",
        "name": "Cook'in Home Cooking Service",
        "provider": {
          "@type": "LocalBusiness",
          "@id": "https://cookin.in/#localbusiness"
        },
        "serviceType": "On-Demand Home Cooking",
        "areaServed": "Bengaluru",
        "offers": {
          "@type": "Offer",
          "description": "Customized home cooking visits by Aadhaar & police verified partners."
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} ${geist.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-warm-bg text-dark flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
