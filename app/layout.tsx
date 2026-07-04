import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import { HERO } from "@/lib/photos";
import WhatsAppFab from "@/components/WhatsAppFab";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thesthaan.com"), // TODO: replace with the real deploy domain
  title: "The Sthaan: A Quiet Homestay Above Vashisht, Manali",
  description:
    "A hidden homestay above Vashisht Village, Manali. Mountain views, minutes from a waterfall, and only a few rooms.",
  openGraph: {
    title: "The Sthaan",
    description:
      "A hidden homestay above Vashisht Village, Manali. Mountain views, minutes from a waterfall.",
    images: [
      {
        url: HERO,
        width: 4000,
        height: 3000,
        alt: "The Sthaan at dusk above the Beas valley",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppFab />
      </body>
    </html>
  );
}
