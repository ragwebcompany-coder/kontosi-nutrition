import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/content";
import { abs, ids, pageMeta } from "@/lib/seo";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServicesOverview } from "@/components/ServicesOverview";

export const metadata: Metadata = pageMeta({
  title: "Υπηρεσίες διαιτολόγου στη Λάρισα & τον Τύρναβο",
  description:
    "Διατροφή στη νεφρική νόσο και την αιμοκάθαρση, διαβήτης και χοληστερίνη, απώλεια βάρους και λιπομέτρηση, εγκυμοσύνη και τρίτη ηλικία, διατροφική εκπαίδευση.",
  path: "/ypiresies/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Υπηρεσίες",
          url: abs("/ypiresies/"),
          inLanguage: "el",
          about: { "@id": ids.person },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: abs(`/ypiresies/${s.slug}/`),
            })),
          },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Υπηρεσίες", path: "/ypiresies/" }]}
        eyebrow="Υπηρεσίες"
        title="Πέντε τομείς, ένα εξατομικευμένο πλάνο"
        lead="Από την υποστήριξη σε χρόνια νεφρική νόσο και διαβήτη, ως τη διαχείριση βάρους, τη διατροφή στα στάδια της ζωής και τα σεμινάρια διατροφικής εκπαίδευσης."
      />
      <ServicesOverview heading="Διαλέξτε τον τομέα που σας αφορά" showAllLink={false} />
      <ProcessSteps />
      <CtaBand />
    </>
  );
}
