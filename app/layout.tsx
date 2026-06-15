import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beleza by Mel — Enhancing Beauty, Effortlessly",
  description:
    "Luxury beauty treatments designed to help you feel confident, refreshed, and beautifully yourself. Brows, lashes, keratin and bespoke beauty care — beauty in trusted hands.",
  keywords: [
    "Beleza by Mel",
    "luxury beauty",
    "brows",
    "lashes",
    "keratin",
    "beauty treatments",
    "personalised beauty",
  ],
  openGraph: {
    title: "Beleza by Mel — Enhancing Beauty, Effortlessly",
    description:
      "Luxury beauty treatments designed to help you feel confident, refreshed, and beautifully yourself.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
