import { Reveal } from "@/components/Reveal";

/**
 * Header for every inner page. One family, so the site reads as one place no
 * matter which page a visitor lands on from search.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line/60 bg-ink-2 pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div
        aria-hidden
        className="absolute -right-40 -top-40 h-[60vh] w-[60vh] rounded-full bg-surface/60 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        {eyebrow && (
          <Reveal>
            <p className="font-body text-[12.5px] uppercase tracking-[0.22em] text-accent">
              {eyebrow}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.06}>
          <h1 className="mt-5 max-w-[20ch] font-display text-[2.4rem] font-extrabold leading-[1.07] tracking-tight text-bone md:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[58ch] font-body text-[16px] leading-relaxed text-muted md:text-[17px]">
              {lead}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
