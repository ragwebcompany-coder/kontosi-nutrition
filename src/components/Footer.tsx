import Image from "next/image";
import Link from "next/link";
import { nav, offices, practice, services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-paper-2 pb-32 pt-16 lg:pb-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <Image src="/logo.png" alt="" width={1200} height={813} className="h-11 w-auto" />
          <p className="mt-5 font-display text-[16px] font-bold tracking-tight text-ink">
            {practice.name}
          </p>
          <p className="mt-1 font-body text-[14.5px] text-muted">{practice.role}</p>
          <a
            href={`tel:+30${practice.mobile}`}
            className="mt-3 inline-flex min-h-11 items-center font-body text-[15px] text-ink transition-colors hover:text-accent"
          >
            {practice.mobilePretty}
          </a>
        </div>

        <nav aria-label="Σελίδες">
          <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
            Σελίδες
          </h2>
          <ul className="mt-3 flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center font-body text-[15px] text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Γραφεία">
          <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
            Γραφεία
          </h2>
          <ul className="mt-3 flex flex-col">
            {[
              { label: "Διαιτολόγος Λάρισα", href: "/diaitologos-larisa" },
              { label: "Διαιτολόγος Τύρναβος", href: "/diaitologos-tyrnavos" },
              { label: "Γύρω περιοχές", href: "/perioxes" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center font-body text-[15px] text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Υπηρεσίες">
          <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
            Υπηρεσίες
          </h2>
          <ul className="mt-3 flex flex-col">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/ypiresies/${service.slug}`}
                  className="inline-flex min-h-11 items-center font-body text-[15px] text-muted transition-colors hover:text-ink"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1400px] flex-col gap-3 border-t border-line px-5 pt-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <p className="font-body text-[13px] text-muted">
          {new Date().getFullYear()} {practice.name}. Με επιφύλαξη παντός δικαιώματος.
        </p>
        <p className="font-body text-[13px] text-muted">
          {offices.map((o) => `${o.city}, ${o.address}`).join(" · ")}
        </p>
        <a
          href="https://clinicbrain.gr/?utm_source=client-site&utm_medium=footer&utm_campaign=made-by"
          target="_blank"
          rel="noopener"
          className="whitespace-nowrap font-body text-[12.5px] text-muted opacity-70 transition-opacity hover:underline hover:opacity-100 focus-visible:opacity-100"
        >
          Made by <strong>CLINICBRAIN</strong> <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
