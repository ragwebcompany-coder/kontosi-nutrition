import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { abs, ids, pageMeta } from "@/lib/seo";
import { Contact } from "@/components/Contact";
import { PageHeader } from "@/components/PageHeader";
import { offices } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Επικοινωνία & ραντεβού διαιτολόγου",
  description:
    "Ραντεβού τηλεφωνικά στο 698 238 6784, στο γραφείο Λάρισας 2410 252288 ή στο γραφείο Τυρνάβου 24920 22013. Διευθύνσεις, email και μέρες λειτουργίας.",
  path: "/epikoinonia/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: abs("/epikoinonia/"),
          inLanguage: "el",
          mainEntity: { "@id": ids.person },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Επικοινωνία", path: "/epikoinonia/" }]}
        eyebrow="Επικοινωνία"
        title="Κλείστε το ραντεβού σας"
        lead="Τα ραντεβού κλείνονται τηλεφωνικά. Πείτε μου τι σας απασχολεί και ποιο γραφείο σας εξυπηρετεί."
      />

      <Contact />

      <section className="border-t border-line/60 bg-paper-2 py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
            Ώρες λειτουργίας
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
            {offices.map((office, i) => (
              <Reveal key={office.city} delay={i * 0.07}>
                <div className="border-t border-accent/50 pt-5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {office.city}
                  </h3>
                  <ul className="mt-4 flex flex-col gap-2 font-body text-[15.5px] text-muted">
                    {office.hours.map((slot) => (
                      <li key={slot}>{slot}</li>
                    ))}
                  </ul>
                  <a
                    href={`tel:+30${office.phone}`}
                    className="mt-4 inline-flex min-h-11 items-center font-body text-[15.5px] text-ink transition-colors hover:text-accent"
                  >
                    {office.phonePretty}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
