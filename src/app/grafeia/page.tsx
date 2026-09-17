import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Offices } from "@/components/Offices";
import { PageHeader } from "@/components/PageHeader";
import { TyrnavosSpace } from "@/components/TyrnavosSpace";

export const metadata: Metadata = {
  title: "Γραφεία σε Λάρισα και Τύρναβο",
  description:
    "Διαιτολογικό γραφείο Λάρισας: Κύπρου 81 & Αλ. Παπαναστασίου 52, 3ος όροφος. Γραφείο Τυρνάβου: Ελευθερίας 17. Ωράρια, τηλέφωνα και χάρτες.",
};

export default function OfficesPage() {
  return (
    <>
      <PageHeader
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
