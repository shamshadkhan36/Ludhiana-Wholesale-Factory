import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ProvidersWrapper } from "@/components/layout/ProvidersWrapper";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ludhiana Wholesale Factory | Premium Wholesale & Retail Clothing Manufacturer",
  description: "India's trusted readymade clothing manufacturer and supplier. Discover luxury garments, premium ethnics, winterwear, denim, and custom bulk wholesale clothing solutions direct from our state-of-the-art factory.",
  keywords: "Wholesale Clothing India, Ludhiana Garment Factory, Readymade Garments Manufacturer, Bulk Apparel Supplier, Premium Shirts Jeans T-shirts, Garment Manufacturer Ludhiana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-luxury-beige text-luxury-black font-sans">
        <ProvidersWrapper>
          {children}
        </ProvidersWrapper>
      </body>
    </html>
  );
}

