import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GA_MEASUREMENT_ID = "G-63Q65P448G";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://clipslawncare.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Lawn Care & Landscaping in Bend, OR | Clips Lawn Care",
  description: "Residential and commercial lawn maintenance, landscape projects, and property care for Bend, Redmond, Sunriver, Prineville, Powell Butte, and La Pine, Oregon.",
  
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",

    siteName: "Clips Lawn Care",
    title: "Lawn Care & Landscaping in Bend, OR | Clips Lawn Care",
    description: "Residential and commercial lawn maintenance, landscape projects, and property care for Bend, Redmond, Sunriver, Prineville, Powell Butte, and La Pine, Oregon.",
    images: [{ url: "/gallery/lawn-lake.png", width: 863, height: 503, alt: "Weekly lawn care in Bend by Clips" }],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BASE_URL + "/#business",
  name: "Clips Lawn Care LLC",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  image: `${BASE_URL}/logo.png`,
  telephone: "+15413058500",
  email: "clipslawncarebend@gmail.com",
  areaServed: [
    { "@type": "City", name: "Bend, OR" },
    { "@type": "City", name: "Redmond, OR" },
    { "@type": "City", name: "Sunriver, OR" },
    { "@type": "City", name: "Prineville, OR" },
    { "@type": "City", name: "Powell Butte, OR" },
    { "@type": "City", name: "La Pine, OR" },
  ],
  sameAs: [
    "https://www.facebook.com/share/14w4V8fcG2f/?mibextid=wwXIfr",
    "https://www.instagram.com/clipslawncarebend",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <a className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:text-black focus:p-4" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
