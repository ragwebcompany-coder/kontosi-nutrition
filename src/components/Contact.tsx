import { DeviceMobile, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { ctaLabel, offices, practice } from "@/lib/content";

export function Contact() {
  return (
    <section id="epikoinonia" className="bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-[24px] border border-line bg-ink-2 p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
              <div>
                <p className="font-body text-[12px] uppercase tracking-[0.24em] text-accent">
                  Επικοινωνία
                </p>
                <h2 className="mt-5 max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl">
                  Ας δούμε μαζί το επόμενο βήμα
                </h2>
                <p className="mt-5 max-w-[46ch] font-body text-[16px] leading-relaxed text-muted">
                  Τα ραντεβού κλείνονται τηλεφωνικά. Πείτε μου τι σας απασχολεί και
                  ποιο γραφείο σας εξυπηρετεί, και βρίσκουμε την πρώτη διαθέσιμη ώρα.
                </p>

                <a
                  href={`tel:+30${practice.mobile}`}
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-display text-[15px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                >
                  <DeviceMobile size={18} weight="fill" />
                  {ctaLabel}
                </a>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <a
                    href={`tel:+30${practice.mobile}`}
                    className="flex items-center gap-4 border-t border-line pt-4 font-body text-[16px] text-bone transition-colors hover:text-accent"
                  >
                    <DeviceMobile size={20} className="shrink-0 text-accent" />
                    {practice.mobilePretty}
                  </a>
                  <a
                    href={`mailto:${practice.email}`}
                    className="flex items-center gap-4 border-t border-line pt-4 font-body text-[15px] break-all text-bone transition-colors hover:text-accent"
                  >
                    <EnvelopeSimple size={20} className="shrink-0 text-accent" />
                    {practice.email}
                  </a>
                </div>

                <div className="flex flex-col gap-4">
                  {offices.map((office) => (
                    <div key={office.city} className="border-t border-line pt-4">
                      <h3 className="font-display text-[15px] font-bold tracking-tight text-bone">
                        {office.city}
                      </h3>
                      <p className="mt-1 font-body text-[14.5px] text-muted">
                        {office.address}
                      </p>
                      <a
                        href={`tel:+30${office.phone}`}
                        className="mt-1 inline-block font-body text-[14.5px] text-bone transition-colors hover:text-accent"
                      >
                        {office.phonePretty}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
