import type { Metadata } from "next";
import { Yatra_One, Mukta } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";

const yatraOne = Yatra_One({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-yatra-one",
});

const mukta = Mukta({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["devanagari"],
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: "वीर बिग्गाजी मंदिर | Veer Biggaji Temple",
  description: "वीर बिग्गाजी मंदिर की आधिकारिक वेबसाइट। दर्शन, आरती, उत्सव और दान संबंधी जानकारी।",
  openGraph: {
    title: "वीर बिग्गाजी मंदिर | Veer Biggaji Temple",
    description: "वीर बिग्गाजी मंदिर की आधिकारिक वेबसाइट। दर्शन, आरती, उत्सव और दान संबंधी जानकारी।",
    locale: "hi_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={`${yatraOne.variable} ${mukta.variable}`}>
      <body className="bg-cream text-brown-dark min-h-screen flex flex-col relative">
        <ScrollProgress />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
