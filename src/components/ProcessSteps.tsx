import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/content";

/**
 * How a session is structured. Numbered because the order is the point, and the
 * numerals carry the rhythm instead of four identical cards.
 */
export function ProcessSteps({
  heading = "Πώς δουλεύουμε",
}: {
  heading?: string;
}) {
  return (
    <section className="border-t border-line/60 bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl">
            {heading}
          </h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07} as="li">
              <div className="border-t border-line pt-5">
                <span className="font-display text-[13px] font-bold tracking-tight text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[34ch] font-body text-[15px] leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
