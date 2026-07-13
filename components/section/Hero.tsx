"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useCallback } from "react";

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 80]);
  const headingY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 15]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const subtextY = useTransform(scrollYProgress, [0, 0.3], [0, prefersReduced ? 0 : -20]);
  const subtextOpacity = useTransform(scrollYProgress, [0.1, 0.4], [1, 0]);

  const ctaY = useTransform(scrollYProgress, [0, 0.35], [0, prefersReduced ? 0 : -30]);
  const ctaOpacity = useTransform(scrollYProgress, [0.15, 0.45], [1, 0]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.__lenis.scrollTo(y, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop scroll-mt-24"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none -z-0"
        style={{ y: bgY }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,12,0.2)_0%,rgba(4,8,20,0.15)_45%,rgba(2,4,8,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(119,54,255,0.16),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(0,209,255,0.12),transparent_40%)]" />
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        style={{ y: headingY, opacity: headingOpacity }}
      >
        <motion.span
          className="font-label-caps text-label-caps text-secondary mb-4 block tracking-[0.2em] uppercase"
          initial={{ opacity: 0, y: prefersReduced ? 0 : 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
        >
          The Art of the Spectacle
        </motion.span>

        <motion.h1
          className="font-display-lg text-display-lg-mobile md:text-display-lg leading-tight mb-8 sticky top-[calc(50vh-120px)]"
          initial={{ opacity: 0, y: prefersReduced ? 0 : 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.18 }}
        >
          Precision in Every Beat.{" "}
          <br />
          <span className="text-secondary-fixed-dim">
            Spectacle in Every Frame.
          </span>
        </motion.h1>
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto mt-4"
        style={{ y: subtextY, opacity: subtextOpacity }}
      >
        <motion.p
          className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: prefersReduced ? 0 : 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.26 }}
        >
          Luxury event planning meets technical mastery. We craft immersive
          environments where sound, light, and motion converge.
        </motion.p>
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        style={{ y: ctaY, opacity: ctaOpacity }}
      >
        <motion.div
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: prefersReduced ? 0 : 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.34 }}
        >
          <button
            onClick={() => scrollTo("showcase")}
            className="bg-secondary text-on-secondary px-10 py-4 rounded-lg font-label-caps text-label-caps text-lg shadow-[0_0_20px_rgba(255,183,124,0.3)] transition-transform duration-200 ease-out hover:scale-105 active:scale-[0.97] cursor-pointer"
          >
            Explore Services
          </button>
          <button
            onClick={() => scrollTo("reviews")}
            className="border border-secondary/30 text-secondary px-10 py-4 rounded-lg font-label-caps text-label-caps text-lg transition-[background-color,border-color] duration-200 ease-out hover:bg-secondary/10 active:scale-[0.97] cursor-pointer"
          >
            View Reviews
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <span className="font-label-caps text-label-xs uppercase tracking-widest">
          Scroll to Begin
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-secondary to-transparent" />
      </motion.div>
    </section>
  );
}
