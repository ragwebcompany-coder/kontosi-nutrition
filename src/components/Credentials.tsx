import { Reveal } from "@/components/Reveal";
import { credentials } from "@/lib/content";

export function Credentials() {
  return (
    <section id="eidikefsi" className="border-t border-line/60 bg-ink-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl lg:text-5xl">
            Η εξειδίκευση πίσω από κάθε πλάνο
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col">
          {credentials.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <article className="grid grid-cols-1 gap-3 border-t border-line py-8 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-12 lg:py-10">
                <h3 className="font-display text-xl font-bold tracking-tight text-accent md:text-2xl">
                  {item.title}
                </h3>
                <p className="max-w-[62ch] font-body text-[15.5px] leading-relaxed text-muted md:text-[16.5px]">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
