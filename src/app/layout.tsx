import type { Metadata } from "next";
import { Manrope, Commissioner } from "next/font/google";
import "./globals.css";
import { practice } from "@/lib/content";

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

const description =
  "Διαιτολογικά γραφεία σε Λάρισα και Τύρναβο. Κλινική διατροφή με εξειδίκευση (MSc) στη νεφρολογική φροντίδα, μεταβολικά νοσήματα, διαχείριση βάρους και διατροφή ανά στάδιο ζωής.";

export const metadata: Metadata = {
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${manrope.variable} ${commissioner.variable}`}>
      <body>{children}</body>
    </html>
  );
}
