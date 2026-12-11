import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";

/**
 * Overview grid. The two pillars that have a photo take the wide cells, so the
 * grid has rhythm instead of identical tiles.
 */
export function ServicesOverview({
  heading = "Πέντε τομείς, ένα εξατομικευμένο πλάνο",
  showAllLink = true,
}: {
  heading?: string;
  showAllLink?: boolean;
}) {
  return (
    <section className="border-t border-line/60 bg-paper-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="max-w-[22ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
              {heading}
            </h2>
          </Reveal>
          {showAllLink && (
          <Reveal delay={0.06}>
            <Link
              href="/ypiresies"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-display text-[14px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
            >
              Όλες οι υπηρεσίες
              <ArrowUpRight size={16} />
            </Link>
          </Reveal>
          )}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            // The first pillar takes a full row (and the last one too when the
            // count is even), so the rest always pair up without a gap.
            const last = i === services.length - 1;
            const wide = i === 0 || (services.length % 2 === 0 && last);
            const photoLast = wide && last && i !== 0;
            return (
            <Reveal key={service.slug} delay={i * 0.06} className={wide ? "md:col-span-2" : undefined}>
              <Link
                href={`/ypiresies/${service.slug}`}
                className={`group grid h-full overflow-hidden rounded-[24px] border border-line bg-card shadow-panel transition-colors hover:border-accent/50 ${
                  wide ? "md:grid-cols-2" : "grid-rows-[auto_1fr]"
                }`}
              >
                {service.photo && (
                  <div
                    className={`relative w-full overflow-hidden ${
                      wide ? "aspect-[16/10] md:aspect-auto md:min-h-[22rem]" : "aspect-[16/9]"
                    } ${photoLast ? "md:order-2" : ""}`}
                  >
                    <Image
                      src={service.photo.src}
                      alt={service.photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 44vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-center p-7 lg:p-9">
                  <h3 className="max-w-[20ch] font-display text-xl font-bold leading-snug tracking-tight text-ink md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-[46ch] font-body text-[15px] leading-relaxed text-muted">
                    {service.lead}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.items.slice(0, 3).map((item) => (
                      <li
                        key={item.name}
                        className="rounded-full border border-line px-3.5 py-2 font-body text-[13.5px] text-muted"
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-display text-[14px] font-semibold text-accent">
                    Δείτε τι περιλαμβάνει
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
