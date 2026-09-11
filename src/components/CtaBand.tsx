import Link from "next/link";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { ctaLabel, practice } from "@/lib/content";

/** Closing call to action, shared by every page except the contact page. */
export function CtaBand({
  title = "Ας δούμε μαζί το επόμενο βήμα",
  body = "Τα ραντεβού κλείνονται τηλεφωνικά, για τα γραφεία σε Λάρισα και Τύρναβο.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="border-t border-line/60 bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 rounded-[24px] border border-accent/25 bg-mint p-8 shadow-panel md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="max-w-[18ch] font-display text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">
                {title}
              </h2>
              <p className="mt-4 max-w-[46ch] font-body text-[15.5px] leading-relaxed text-muted">
                {body}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={`tel:+30${practice.mobile}`}
                className="inline-flex items-center gap-2 rounded-full bg-gold shadow-cta px-7 py-3.5 font-display text-[15px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
              >
                <Phone size={18} weight="fill" />
                {ctaLabel}
              </a>
              <Link
                href="/epikoinonia"
                className="inline-flex items-center rounded-full border border-line px-7 py-3.5 font-display text-[15px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
              >
                Στοιχεία επικοινωνίας
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
