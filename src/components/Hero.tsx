"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Phone } from "@phosphor-icons/react";
import { ctaLabel, practice } from "@/lib/content";

/**
 * Asymmetric split hero. The portrait drifts slower than the page on scroll,
 * which is the one cinematic move at the top: it separates the foreground copy
 * from the room behind it.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const rise = {
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
  };
  // The h1 and lead are the LCP candidates: they move in but are never invisible,
  // so the browser can paint them before JavaScript loads.
  const lift = {
    initial: reduce ? false : { y: 22 },
    animate: { y: 0 },
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100dvh] overflow-hidden bg-paper"
    >
      <div
        aria-hidden
        className="absolute -left-40 top-0 h-[70vh] w-[70vh] rounded-full bg-glow/70 blur-[130px]"
      />

      <div className="relative mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-20 lg:pt-24">
        <div className="max-w-[38rem]">
          <motion.p
            {...rise}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-[12.5px] uppercase tracking-[0.22em] text-accent"
          >
            {practice.name} · {practice.role}
          </motion.p>

          <motion.h1
            {...lift}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[16ch] font-display text-[2.4rem] font-extrabold leading-[1.06] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
          >
            Διαιτολόγος στη Λάρισα και τον Τύρναβο
          </motion.h1>

          <motion.p
            {...lift}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[46ch] font-body text-[16px] leading-relaxed text-muted md:text-[17px]"
          >
            Διατροφή σχεδιασμένη στην κλινική σας εικόνα. Διαιτολογικά γραφεία σε Λάρισα
            και Τύρναβο, με εξειδίκευση (MSc) στη νεφρολογική φροντίδα, στα μεταβολικά
            νοσήματα και στη διαχείριση βάρους.
          </motion.p>

          <motion.div
            {...rise}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={`tel:+30${practice.mobile}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold shadow-cta px-7 py-3.5 font-display text-[15px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              <Phone size={18} weight="fill" />
              {ctaLabel}
            </a>
            <a
              href="#ypiresies"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-7 py-3.5 font-display text-[15px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
            >
              Οι υπηρεσίες
              <ArrowDownRight size={17} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line lg:aspect-[3/4] lg:h-[76vh]"
        >
          <motion.div
            style={reduce ? undefined : { y, scale }}
            className="absolute inset-0"
          >
            <Image
              src="/photos/portrait-desk.webp"
              alt={`Η ${practice.name} στο διαιτολογικό της γραφείο`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
