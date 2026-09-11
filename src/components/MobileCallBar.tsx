"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useState } from "react";
import { Phone } from "@phosphor-icons/react";
import { ctaLabel, practice } from "@/lib/content";

/**
 * Phone-first practice, phone-first mobile UI: once the hero has scrolled away
 * the number stays within thumb reach instead of forcing a trip back to the
 * top. Hidden from the large layout, where the nav already carries the CTA.
 */
export function MobileCallBar() {
  const [shown, setShown] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setShown(v > 520));

  return (
    <motion.div
      aria-hidden={!shown}
      initial={false}
      animate={
        shown
          ? { y: 0, opacity: 1, pointerEvents: "auto" }
          : { y: reduce ? 0 : 90, opacity: reduce ? 0 : 0, pointerEvents: "none" }
      }
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line/70 bg-paper/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden"
    >
      <a
        href={`tel:+30${practice.mobile}`}
        tabIndex={shown ? 0 : -1}
        className="flex items-center justify-center gap-2.5 rounded-full bg-gold shadow-cta px-6 py-3.5 font-display text-[15.5px] font-bold text-ink active:scale-[0.98]"
      >
        <Phone size={18} weight="fill" />
        {ctaLabel}
        <span className="font-body text-[14px] font-medium opacity-70">
          {practice.mobilePretty}
        </span>
      </a>
    </motion.div>
  );
}
