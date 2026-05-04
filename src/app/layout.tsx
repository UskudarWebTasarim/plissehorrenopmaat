import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plisse Horren op Maat | Hollanda Plisse Sineklik | Avusturya Plisse Perde",
  description: "Plisse Horren op Maat - Premium kwaliteit insectenwering en perdesystemen voor Nederland, Duitsland, België en Oostenrijk. Maatwerk horren, jaluzien en zip screens met 5 jaar garantie.",
  keywords: "plisse horren op maat, hollanda sineklik, hollanda plisse sineklik, avusturya plisse perde, insectenwering, horren, jaluzien, zonwering, raamhorren, deurhorren, zip screens, duette gordijnen, nederland horren, duitsland horren, belgië horren, oostenrijk horren",
  authors: [{ name: "Plisse Horren op Maat" }],
  openGraph: {
    title: "Plisse Horren op Maat | Hollanda Plisse Sineklik | Avusturya Plisse Perde",
    description: "Plisse Horren op Maat - Premium kwaliteit insectenwering en perdesystemen voor Nederland, Duitsland, België en Oostenrijk. Maatwerk horren, jaluzien en zip screens met 5 jaar garantie.",
    url: "https://plissehorrenopmaat.nl",
    siteName: "Plisse Horren op Maat",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "https://plissehorrenopmaat.nl/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Plisse Horren op Maat - Premium Insectenwering",
      },
    ],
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
  verification: {
    google: "google-site-verification-token",
  },
  alternates: {
    canonical: "https://plissehorrenopmaat.nl",
    languages: {
      "nl-NL": "https://plissehorrenopmaat.nl/nl",
      "tr-TR": "https://plissehorrenopmaat.nl/tr",
      "de-DE": "https://plissehorrenopmaat.nl/de",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-inter">{children}</body>
    </html>
  );
}
