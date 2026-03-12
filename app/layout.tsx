import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Esco Lawn Care and More | Professional Lawn Care & Landscaping Services",
  description:
    "Professional lawn care and landscaping services for homeowners. Clean lawns, sharp edges, and quality curb appeal. Serving the Dallas-Fort Worth area with reliable residential lawn care.",
  keywords: [
    "lawn care services",
    "landscaping services",
    "residential lawn care",
    "yard maintenance",
    "professional lawn service",
    "property care",
  ],
  authors: [{ name: "Gallagher Escobedo", url: "https://escolawncare.com" }],
  openGraph: {
    title: "Esco Lawn Care and More | Professional Lawn Care & Landscaping",
    description: "Clean lawns, sharp edges, professional results. Quality lawn care and landscaping for your property.",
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
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${bebasNeue.variable} antialiased font-sans`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
