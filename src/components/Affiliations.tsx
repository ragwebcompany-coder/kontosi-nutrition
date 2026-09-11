import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { affiliations } from "@/lib/content";

/**
 * Teaching and affiliations. A beige band with one photo panel, so it reads as
 * its own layout family next to the card grids and the split sections.
 */
export function Affiliations() {
  return (
    <section className="border-y border-line/70 bg-paper-2 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
        <div>
          <Reveal>
            <h2 className="max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
              Διδασκαλία, σεμινάρια και αρθρογραφία
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[48ch] font-body text-[16px] leading-relaxed text-muted md:text-[17px]">
              Η παιδαγωγική κατάρτιση δεν μένει στο γραφείο. Μεταφέρεται σε τάξεις,
              σε ομάδες και σε κείμενα για το κοινό.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-col">
            {affiliations.map((item, i) => (
              <Reveal key={item.name} delay={0.12 + i * 0.07}>
                <div className="border-t border-line py-6">
                  <h3 className="font-display text-lg font-bold tracking-tight text-accent">
                    {item.name}
                  </h3>
                  <p className="mt-2 max-w-[46ch] font-body text-[15.5px] leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line">
            <Image
              src="/photos/seminar.jpg"
              alt="Ενημερωτικό banner της ομάδας The Health Lab σε εκπαιδευτική δράση"
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover object-[16%_42%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
