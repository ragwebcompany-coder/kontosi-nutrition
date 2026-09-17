import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { tyrnavosGallery } from "@/lib/content";

/**
 * Ο χώρος του Τυρνάβου. Ασύμμετρο πλέγμα, ένα ψηλό κάδρο δίπλα σε δύο μικρότερα,
 * ώστε να μη διαβάζεται σαν τρίτο grid από ίσες κάρτες μετά τα γραφεία.
 */
export function TyrnavosSpace() {
  const [lead, ...rest] = tyrnavosGallery;

  return (
    <section className="border-t border-line/70 bg-paper-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-[52ch]">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
              Ο χώρος στον Τύρναβο
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 font-body text-[16px] leading-relaxed text-muted md:text-[17px]">
              Ένα ήσυχο γραφείο στην Ελευθερίας 17, με τον εξοπλισμό μέτρησης στη θέση
              του και χώρο αναμονής για όποιον σας συνοδεύει.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <Reveal className="sm:col-span-2 lg:col-span-1">
            <figure className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line">
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 font-display text-[13.5px] font-semibold tracking-tight text-muted">
                {lead.caption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
            {rest.map((photo, i) => (
              <Reveal key={photo.src} delay={0.08 + i * 0.08}>
                <figure>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-4 font-display text-[13.5px] font-semibold tracking-tight text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
