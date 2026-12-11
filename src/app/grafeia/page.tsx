import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CtaBand } from "@/components/CtaBand";
import { Offices } from "@/components/Offices";
import { PageHeader } from "@/components/PageHeader";
import { TyrnavosSpace } from "@/components/TyrnavosSpace";

export const metadata: Metadata = pageMeta({
  title: "Διαιτολογικά γραφεία σε Λάρισα και Τύρναβο",
  description:
    "Γραφείο Λάρισας: Κύπρου 81 & Αλ. Παπαναστασίου 52, 3ος όροφος, τηλ. 2410 252288. Γραφείο Τυρνάβου: Ελευθερίας 17, τηλ. 24920 22013. Μέρες λειτουργίας και χάρτες.",
  path: "/grafeia/",
});

export default function OfficesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Γραφεία", path: "/grafeia/" }]}
        eyebrow="Γραφεία"
        title="Λάρισα και Τύρναβος"
        lead="Οι συνεδρίες γίνονται δια ζώσης. Κάθε γραφείο λειτουργεί σε συγκεκριμένες μέρες, οπότε το ραντεβού κλείνεται τηλεφωνικά ανάλογα με το πού σας εξυπηρετεί."
      />
      <Offices />
      <TyrnavosSpace />
      <CtaBand
        title="Ποιο γραφείο σας εξυπηρετεί"
        body="Πείτε μου την πόλη και τι σας απασχολεί, και βρίσκουμε την πρώτη διαθέσιμη ώρα."
      />
    </>
  );
}
