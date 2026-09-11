import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServicesOverview } from "@/components/ServicesOverview";

export const metadata: Metadata = {
  title: "Υπηρεσίες",
  description:
    "Κλινική διατροφή για νεφρική νόσο και μεταβολικά νοσήματα, διαχείριση βάρους και σύστασης σώματος, διατροφή στα στάδια της ζωής, διατροφική εκπαίδευση και σεμινάρια.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Υπηρεσίες"
        title="Τέσσερις τομείς, ένα εξατομικευμένο πλάνο"
        lead="Από την υποστήριξη σε χρόνια νεφρική νόσο και διαβήτη, ως τη διαχείριση βάρους, τη διατροφή στα στάδια της ζωής και τα σεμινάρια διατροφικής εκπαίδευσης."
      />
      <ServicesOverview heading="Διαλέξτε τον τομέα που σας αφορά" showAllLink={false} />
      <ProcessSteps />
      <CtaBand />
    </>
  );
}
