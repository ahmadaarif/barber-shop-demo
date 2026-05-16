import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBookButton from "@/components/layout/MobileBookButton";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sharp Cuts Manchester | Barbers in Manchester",
    template: "%s | Sharp Cuts Manchester",
  },
  description:
    "Manchester's sharpest cuts since 2019. Skin fades, beard trims, hot towel shaves & more. Walk-ins welcome. Halal-friendly. Serving Cheetham Hill, Longsight & Rusholme.",
  keywords: [
    "barber Manchester",
    "barber shop Manchester",
    "skin fade Manchester",
    "beard trim Manchester",
    "Cheetham Hill barber",
    "Longsight barber",
    "Rusholme barber",
    "halal barber Manchester",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Sharp Cuts Manchester",
    title: "Sharp Cuts Manchester | Barbers in Manchester",
    description:
      "Manchester's sharpest cuts since 2019. Walk-ins welcome. Halal-friendly.",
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
    <html lang="en-GB" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBookButton />
      </body>
    </html>
  );
}
