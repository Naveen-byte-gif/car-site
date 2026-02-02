import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hyderabad to Karimnagar Car Rental | Trusted Travel Service",
  description: "Affordable and reliable car rental services from Hyderabad to Karimnagar. Call now for safe and comfortable travel with experienced drivers.",
  keywords: "Hyderabad to Karimnagar car rental, Hyderabad travel service, outstation taxi Hyderabad, car rental Hyderabad, Karimnagar taxi service, Hyderabad to Warangal, Hyderabad to Vijayawada",
  authors: [{ name: "Hyderabad Car Travel Service" }],
  openGraph: {
    title: "Hyderabad to Karimnagar Car Rental | Trusted Travel Service",
    description: "Affordable and reliable car rental services from Hyderabad to Karimnagar",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Hyderabad Car Travel Service",
              description: "Car rental service from Hyderabad to Karimnagar",
              url: "https://yourwebsite.com",
              telephone: "+91XXXXXXXX",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "17.3850",
                longitude: "78.4867",
              },
              areaServed: [
                {
                  "@type": "City",
                  name: "Hyderabad",
                },
                {
                  "@type": "City",
                  name: "Karimnagar",
                },
                {
                  "@type": "City",
                  name: "Warangal",
                },
                {
                  "@type": "City",
                  name: "Vijayawada",
                },
              ],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
