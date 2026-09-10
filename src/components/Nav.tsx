"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { List, X, Phone } from "@phosphor-icons/react";
import { ctaLabel, nav, practice } from "@/lib/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  // Feedback: the bar earns a background only once it sits over content.
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-ink/85 backdrop-blur-xl border-b border-line/70" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 lg:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={1200}
            height={813}
            className="h-8 w-auto"
            priority
          />
          <span className="font-display text-[15px] font-semibold tracking-tight text-bone">
            {practice.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-[14px] text-muted transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:+30${practice.mobile}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-[13.5px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-bone lg:hidden"
        >
          {open ? <X size={18} /> : <List size={18} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-line bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 font-display text-lg text-bone"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:+30${practice.mobile}`}
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-display text-[15px] font-bold text-ink"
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
