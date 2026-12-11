import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { About } from "@/components/About";
import { CtaBand } from "@/components/CtaBand";
import { Credentials } from "@/components/Credentials";
import { Hero } from "@/components/Hero";
import { OfficesStrip } from "@/components/OfficesStrip";
import { ServicesOverview } from "@/components/ServicesOverview";

export const metadata: Metadata = pageMeta({
  title: "Διαιτολόγος Λάρισα & Τύρναβος | Μαριαλένα Κοντόση, MSc",
  description:
    "Διαιτολόγος - Διατροφολόγος σε Λάρισα και Τύρναβο με MSc στη νεφρολογική φροντίδα: νεφρική νόσος, αιμοκάθαρση, διαβήτης, απώλεια βάρους, λιπομέτρηση.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Credentials />
      <About />
      <ServicesOverview />
      <OfficesStrip />
      <CtaBand />
    </>
  );
}
