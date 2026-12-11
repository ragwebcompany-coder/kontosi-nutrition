import type { Metadata } from "next";
import { Manrope, Commissioner } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Grain";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Nav } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { practice } from "@/lib/content";
import { baseGraph, defaultImage, officeMeta, siteUrl } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["greek", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const commissioner = Commissioner({
  subsets: ["greek", "latin"],
  variable: "--font-commissioner",
  display: "swap",
});

export { siteUrl } from "@/lib/seo";

const description =
  "Διαιτολόγος - Διατροφολόγος σε Λάρισα και Τύρναβο. Κλινική διατροφή με MSc στη νεφρολογική φροντίδα, διαβήτης, απώλεια βάρους, λιπομέτρηση. Ραντεβού τηλεφωνικά.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Διαιτολόγος Λάρισα & Τύρναβος | ${practice.name}`,
    template: `%s | ${practice.name}`,
  },
  description,
  applicationName: practice.name,
  authors: [{ name: practice.name, url: `${siteUrl}/viografiko/` }],
  openGraph: {
    title: `Διαιτολόγος Λάρισα & Τύρναβος | ${practice.name}`,
    description,
    locale: "el_GR",
    type: "website",
    siteName: practice.name,
    images: [{ ...defaultImage, url: `${siteUrl}${defaultImage.url}` }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "GR-42",
    "geo.placename": "Λάρισα",
    "geo.position": `${officeMeta["Λάρισα"].lat};${officeMeta["Λάρισα"].lng}`,
    ICBM: `${officeMeta["Λάρισα"].lat}, ${officeMeta["Λάρισα"].lng}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${manrope.variable} ${commissioner.variable}`}>
      <body>
        <JsonLd data={baseGraph()} />
        <Grain />
        <Nav />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
