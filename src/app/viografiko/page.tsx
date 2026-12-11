import Image from "next/image";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { abs, ids, pageMeta } from "@/lib/seo";
import { Affiliations } from "@/components/Affiliations";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { credentials, practice } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Μαριαλένα Κοντόση, Διαιτολόγος MSc: Βιογραφικό",
  description:
    "Η Μαριαλένα Κοντόση είναι Διαιτολόγος - Διατροφολόγος με MSc στη Νεφρολογική Φροντίδα, πτυχίο Διατροφής & Διαιτολογίας και ΕΠΠΑΙΚ. Γραφεία σε Λάρισα και Τύρναβο.",
  path: "/viografiko/",
  type: "profile",
  image: { url: "/photos/portrait-consultation.jpg", alt: "Η Μαριαλένα Κοντόση στο γραφείο της" },
});

export default function BioPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: abs("/viografiko/"),
          inLanguage: "el",
          mainEntity: { "@id": ids.person },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Η Μαριαλένα", path: "/viografiko/" }]}
        eyebrow="Η Μαριαλένα"
        title="Σπουδές, εξειδίκευση και το πώς δουλεύω"
        lead="Κλινική διατροφή με μεταπτυχιακή εξειδίκευση στη νεφρολογική φροντίδα, και παιδαγωγική κατάρτιση που αλλάζει τον τρόπο με τον οποίο γίνεται η συμβουλευτική μέσα στη συνεδρία."
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line lg:sticky lg:top-28">
              <Image
                src="/photos/portrait-consultation.jpg"
                alt={`Η ${practice.name} στο γραφείο της`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-7">
            <Reveal>
              <p className="max-w-[62ch] font-body text-[16.5px] leading-relaxed text-muted md:text-[17.5px]">
                Λέγομαι Μαριαλένα Κοντόση και είμαι διαιτολόγος, διατροφολόγος. Λειτουργώ
                δύο διαιτολογικά γραφεία, στη Λάρισα και στον Τύρναβο, με έμφαση στην
                κλινική διατροφή και στην εξατομικευμένη υποστήριξη.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-[62ch] font-body text-[16px] leading-relaxed text-muted">
                Η μεταπτυχιακή μου εξειδίκευση είναι στη νεφρολογική φροντίδα, δηλαδή στον
                σχεδιασμό διαιτολογίων για ανθρώπους με χρόνια νεφρική νόσο, σε αιμοκάθαρση
                ή περιτοναϊκή κάθαρση, καθώς και σε περιπτώσεις νεφρολιθίασης. Δίπλα σε
                αυτό δουλεύω καθημερινά με μεταβολικά νοσήματα, με τη διαχείριση βάρους και
                με τη διατροφή σε κάθε στάδιο της ζωής.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-[62ch] font-body text-[16px] leading-relaxed text-muted">
                Παράλληλα διδάσκω. Η πιστοποίηση παιδαγωγικής και διδακτικής επάρκειας από
                την ΑΣΠΑΙΤΕ μού δίνει το δικαίωμα να διδάσκω σε εκπαιδευτικά ιδρύματα και
                να κάνω εισηγήσεις σε σεμινάρια, και στην πράξη αλλάζει και τη συνεδρία: την
                κάνει εκπαιδευτική και όχι απλώς συνταγογραφική.
              </p>
            </Reveal>

            <div className="mt-6 flex flex-col">
              {credentials.map((item, i) => (
                <Reveal key={item.title} delay={0.12 + i * 0.06}>
                  <article className="border-t border-line py-7">
                    <h2 className="font-display text-xl font-bold tracking-tight text-accent">
                      {item.title}
                    </h2>
                    <p className="mt-3 max-w-[60ch] font-body text-[15.5px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Affiliations />
      <CtaBand />
    </>
  );
}
