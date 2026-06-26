import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackgroundParticles from "@/components/BackgroundParticles";
import GridBackground from "@/components/GridBackground";
import CursorGlow from "@/components/CursorGlow";

const inter = Inter({
  variable: "--font-body-next",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-display-next",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Bitcoin Bazaar - Affordable Cryptocurrency Exchange in Vancouver",
  description: "A secure and easy way to trade Bitcoin and other cryptocurrencies with the best rates and no hidden charges in Port Coquitlam, Vancouver, and the BC Lower Mainland.",
  metadataBase: new URL("https://btcbazaar.ca"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <BackgroundParticles />
        <GridBackground />
        <CursorGlow />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

