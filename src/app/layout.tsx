import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { localBusinessSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const source = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
});

const ogImage = {
  url: "https://abilenerigging.com/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Abilene Rigging machinery rigging and heavy equipment moving",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Machinery Rigging & Heavy Equipment Moving | Abilene, TX",
    template: "%s | Abilene Rigging",
  },
  description:
    "Quote machinery rigging, data center equipment placement, crane lifts, heavy hauling, and millwright installation in Abilene, TX and the Big Country.",
  alternates: { canonical: site.domain },
  openGraph: {
    title: "Machinery Rigging & Heavy Equipment Moving | Abilene, TX",
    description:
      "Quote machinery rigging, data center equipment placement, crane lifts, heavy hauling, and millwright installation in Abilene, TX and the Big Country.",
    url: site.domain,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Machinery Rigging & Heavy Equipment Moving | Abilene, TX",
    description:
      "Quote machinery rigging, data center equipment placement, crane lifts, heavy hauling, and millwright installation in Abilene, TX and the Big Country.",
    images: [ogImage.url],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${barlow.variable} ${source.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink pb-20 text-ink md:pb-0">
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main className="flex-1 bg-paper">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
