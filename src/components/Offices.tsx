import Image from "next/image";
import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { offices } from "@/lib/content";

export function Offices() {
  return (
    <section id="grafeia" className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <h2 className="max-w-[20ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
            Δύο γραφεία, Λάρισα και Τύρναβος
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
          {offices.map((office, i) => (
            <Reveal key={office.city} delay={i * 0.08}>
              <article className="overflow-hidden rounded-[24px] border border-line bg-card shadow-panel">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={office.photo.src}
                    alt={office.photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 44vw"
                    style={{ objectPosition: office.photo.objectPosition }}
                    className="object-cover object-center"
                  />
                </div>

                <div className="p-7 lg:p-9">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                    {office.city}
                  </h3>

                  <div className="mt-5 flex flex-col gap-3 font-body text-[15px] text-muted">
                    <p className="flex items-start gap-3">
                      <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                      {office.address}
                    </p>
                    <p className="flex items-center gap-3 md:-my-2">
                      <Phone size={18} className="shrink-0 text-accent" />
                      <a
                        href={`tel:+30${office.phone}`}
                        className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-accent"
                      >
                        {office.phonePretty}
                      </a>
                    </p>
                  </div>

                  <h4 className="mt-8 font-display text-[15px] font-bold tracking-tight text-ink">
                    Ώρες λειτουργίας
                  </h4>
                  <ul className="mt-3 flex flex-col gap-1.5 font-body text-[15px] text-muted">
                    {office.hours.map((slot) => (
                      <li key={slot}>{slot}</li>
                    ))}
                  </ul>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-display text-[13.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
                  >
                    Δείτε τον χάρτη
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
