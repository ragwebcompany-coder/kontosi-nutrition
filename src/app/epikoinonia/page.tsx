import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageHeader } from "@/components/PageHeader";
import { offices } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Επικοινωνία",
  description:
    "Τηλέφωνα, email και διευθύνσεις για τα διαιτολογικά γραφεία σε Λάρισα και Τύρναβο. Τα ραντεβού κλείνονται τηλεφωνικά.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Επικοινωνία"
        title="Κλείστε το ραντεβού σας"
        lead="Τα ραντεβού κλείνονται τηλεφωνικά. Πείτε μου τι σας απασχολεί και ποιο γραφείο σας εξυπηρετεί."
      />

      <Contact />

      <section className="border-t border-line/60 bg-ink-2 py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-bone md:text-3xl">
            Ώρες λειτουργίας
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
            {offices.map((office, i) => (
              <Reveal key={office.city} delay={i * 0.07}>
                <div className="border-t border-accent/50 pt-5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-bone">
                    {office.city}
                  </h3>
                  <ul className="mt-4 flex flex-col gap-2 font-body text-[15.5px] text-muted">
                    {office.hours.map((slot) => (
                      <li key={slot}>{slot}</li>
                    ))}
                  </ul>
                  <a
                    href={`tel:+30${office.phone}`}
                    className="mt-4 inline-flex min-h-11 items-center font-body text-[15.5px] text-bone transition-colors hover:text-accent"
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
