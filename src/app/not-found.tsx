import Link from "next/link";
import { nav } from "@/lib/content";

export default function NotFound() {
  return (
    <>
    <title>Η σελίδα δεν βρέθηκε | Μαριαλένα Κοντόση</title>
    <meta name="robots" content="noindex, follow" />
    <section className="flex min-h-[70dvh] items-center bg-paper px-5 pt-32 pb-24 lg:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <h1 className="max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-5xl">
          Η σελίδα δεν βρέθηκε
        </h1>
        <p className="mt-5 max-w-[46ch] font-body text-[16px] leading-relaxed text-muted">
          Ίσως ο σύνδεσμος άλλαξε. Δοκιμάστε από εδώ.
        </p>
        <nav className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-gold shadow-cta px-6 py-3 font-display text-[14.5px] font-bold whitespace-nowrap text-ink"
          >
            Αρχική
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-line px-6 py-3 font-display text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
    </>
  );
}
