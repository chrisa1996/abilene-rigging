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

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Abilene Rigging | Machinery Rigging & Heavy Equipment Moving in Abilene, TX",
    template: "%s | Abilene Rigging",
  },
  description:
    "Quote machinery rigging, data center equipment placement, crane lifts, heavy hauling, and millwright installation in Abilene, TX and the Big Country.",
  alternates: { canonical: site.domain },
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${barlow.variable} ${source.variable} h-full antialiased`}>
      <head>
        <meta property="og:title" content="Abilene Rigging" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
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
