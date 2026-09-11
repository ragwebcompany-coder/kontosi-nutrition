"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { List, X, Phone } from "@phosphor-icons/react";
import { ctaLabel, nav, practice } from "@/lib/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Feedback: the bar earns a background only once it sits over content.
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open
          ? "border-b border-line/70 bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={1200}
            height={813}
            className="h-8 w-auto"
            priority
          />
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
            {practice.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`font-body text-[14px] transition-colors hover:text-ink ${
                isActive(item.href) ? "text-ink" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:+30${practice.mobile}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold shadow-cta px-5 py-2.5 font-display text-[13.5px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
          >
            <Phone size={16} weight="fill" />
            {ctaLabel}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
        >
          {open ? <X size={18} /> : <List size={18} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-line bg-paper/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`border-b border-line/60 py-4 font-display text-lg ${
                  isActive(item.href) ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:+30${practice.mobile}`}
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold shadow-cta px-5 py-3.5 font-display text-[15px] font-bold text-ink"
            >
              <Phone size={17} weight="fill" />
              {ctaLabel}
            </a>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
