import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { offices } from "@/lib/content";

/** Compact version of the offices, for the home page. */
export function OfficesStrip() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
                Δύο γραφεία, Λάρισα και Τύρναβος
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-6 max-w-[42ch] font-body text-[16px] leading-relaxed text-muted">
                Οι συνεδρίες γίνονται δια ζώσης, σε διαφορετικές μέρες ανά πόλη.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/grafeia"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-display text-[14px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
              >
                Ωράρια και χάρτες
                <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {offices.map((office, i) => (
              <Reveal key={office.city} delay={i * 0.08}>
                <Link
                  href="/grafeia"
                  className="group block overflow-hidden rounded-[24px] border border-line shadow-panel transition-colors hover:border-accent/50"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={office.photo.src}
                      alt={office.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="bg-card p-6">
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                      {office.city}
                    </h3>
                    <p className="mt-2 flex items-start gap-2.5 font-body text-[14px] leading-relaxed text-muted">
                      <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                      {office.address}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
