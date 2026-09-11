import type { Metadata } from "next";
import { Manrope, Commissioner } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Grain";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Nav } from "@/components/Nav";
import { offices, practice } from "@/lib/content";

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

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kontosi-nutrition.vercel.app";

const description =
  "Διαιτολογικά γραφεία σε Λάρισα και Τύρναβο. Κλινική διατροφή με εξειδίκευση (MSc) στη νεφρολογική φροντίδα, μεταβολικά νοσήματα, διαχείριση βάρους και διατροφή στα στάδια της ζωής.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${practice.name} | ${practice.role} σε Λάρισα και Τύρναβο`,
    template: `%s | ${practice.name}`,
  },
  description,
  openGraph: {
    title: `${practice.name} | ${practice.role}`,
    description,
    locale: "el_GR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Nutritionist",
  name: practice.name,
  jobTitle: practice.role,
  url: siteUrl,
  telephone: `+30${practice.mobile}`,
  email: practice.email,
  areaServed: ["Λάρισα", "Τύρναβος"],
  address: offices.map((office) => ({
    "@type": "PostalAddress",
    streetAddress: office.address,
    addressLocality: office.city,
    addressCountry: "GR",
    telephone: `+30${office.phone}`,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${manrope.variable} ${commissioner.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Grain />
        <Nav />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
