import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { affiliations } from "@/lib/content";

/**
 * Full-bleed media band. Its own layout family, so the page does not read as a
 * third image-and-text split in a row.
 */
export function Affiliations() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line/60 bg-ink-2">
      <Image
        src="/photos/seminar.jpg"
        alt="Ενημερωτικό banner της ομάδας The Health Lab σε εκπαιδευτική δράση"
        fill
        sizes="100vw"
        className="object-cover object-[30%_35%] opacity-[0.2]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <h2 className="max-w-[24ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl lg:text-5xl">
            Διδασκαλία, σεμινάρια και αρθρογραφία
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[54ch] font-body text-[16px] leading-relaxed text-muted md:text-[17px]">
            Η παιδαγωγική κατάρτιση δεν μένει στο γραφείο. Μεταφέρεται σε τάξεις,
            σε ομάδες και σε κείμενα για το κοινό.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-3">
          {affiliations.map((item, i) => (
            <Reveal key={item.name} delay={0.12 + i * 0.07}>
              <div className="border-t border-accent/50 pt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-bone">
                  {item.name}
                </h3>
                <p className="mt-2 max-w-[34ch] font-body text-[15px] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
