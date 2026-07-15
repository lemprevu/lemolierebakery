import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lemolierefrenchcafe.com"),
  title: {
    default: "Le Molière — French Café & Bakery | Palm Beach Gardens",
    template: "%s | Le Molière French Café & Bakery",
  },
  description:
    "A French Maison in Palm Beach Gardens, FL — artisan pâtisserie, trompe-l'œil creations, French baguette sandwiches and custom cakes.",
  openGraph: {
    type: "website",
    siteName: "Le Molière French Café & Bakery",
    title: "Le Molière — French Café & Bakery | Palm Beach Gardens",
    description:
      "A little piece of France in Palm Beach Gardens — French pâtisserie, artisan creations and a certain taste for beautiful things.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-ivoire font-sans text-noir antialiased">
        {children}
      </body>
    </html>
  );
}
