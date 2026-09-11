import { DeviceMobile, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { ctaLabel, offices, practice } from "@/lib/content";

export function Contact() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-[24px] border border-line bg-card p-8 shadow-panel md:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
              <div>
                <h2 className="max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl">
                  Στοιχεία επικοινωνίας
                </h2>
                <p className="mt-5 max-w-[46ch] font-body text-[16px] leading-relaxed text-muted">
                  Καλέστε στο κινητό για ραντεβού και στα σταθερά των γραφείων τις
                  μέρες που λειτουργούν. Το email είναι για ό,τι δεν βιάζεται.
                </p>

                <a
                  href={`tel:+30${practice.mobile}`}
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold shadow-cta px-7 py-3.5 font-display text-[15px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                >
                  <DeviceMobile size={18} weight="fill" />
                  {ctaLabel}
                </a>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <a
                    href={`tel:+30${practice.mobile}`}
                    className="flex min-h-11 items-center gap-4 border-t border-line pt-4 font-body text-[16px] text-ink transition-colors hover:text-accent"
                  >
                    <DeviceMobile size={20} className="shrink-0 text-accent" />
                    {practice.mobilePretty}
                  </a>
                  <a
                    href={`mailto:${practice.email}`}
                    className="flex min-h-11 items-center gap-4 border-t border-line pt-4 font-body text-[15px] break-all text-ink transition-colors hover:text-accent"
                  >
                    <EnvelopeSimple size={20} className="shrink-0 text-accent" />
                    {practice.email}
                  </a>
                </div>

                <div className="flex flex-col gap-4">
                  {offices.map((office) => (
                    <div key={office.city} className="border-t border-line pt-4">
                      <h3 className="font-display text-[15px] font-bold tracking-tight text-ink">
                        {office.city}
                      </h3>
                      <p className="mt-1 font-body text-[14.5px] text-muted">
                        {office.address}
                      </p>
                      <a
                        href={`tel:+30${office.phone}`}
                        className="mt-1 inline-flex min-h-11 items-center font-body text-[15px] text-ink transition-colors hover:text-accent"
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
