import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plisse Horren op Maat: Luxe Insectenwering Voor Elk",
  description: "Plisse Horren op Maat biedt hoogwaardige insectenwering met perfecte pasvorm. Geniet van frisse lucht zonder insecten, stijlvol, duurzaam en veilig.",
  keywords: "Plisse Horren op Maat, plisse horren, insectenwering, horren op maat, jaluzien, zonwering, horren, raamhorren, deurhorren",
  authors: [{ name: "Plisse Horren op Maat" }],
  openGraph: {
    title: "Plisse Horren op Maat: Luxe Insectenwering Voor Elk",
    description: "Plisse Horren op Maat biedt hoogwaardige insectenwering met perfecte pasvorm. Geniet van frisse lucht zonder insecten.",
    url: "https://plissehorrenopmaat.nl",
    siteName: "Plisse Horren op Maat",
    locale: "nl_NL",
    type: "website",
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
