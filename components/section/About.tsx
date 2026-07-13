"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { CountUp, parseStatValue } from "@/components/ui/CountUp";

const stats = [
  { label: "Events Curated", value: "200+" },
  { label: "Years Experience", value: "8" },
  { label: "Happy Clients", value: "180+" },
  { label: "Venues Covered", value: "50+" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.35], [prefersReduced ? 0 : 25, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  const textY = useTransform(scrollYProgress, [0.05, 0.4], [prefersReduced ? 0 : 30, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.05, 0.4], [0, 1]);

  const processY = useTransform(scrollYProgress, [0.1, 0.45], [prefersReduced ? 0 : 35, 0]);
  const processOpacity = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);

  const statsScale = useTransform(scrollYProgress, [0.15, 0.5], [prefersReduced ? 1 : 0.95, 1]);
  const statsY = useTransform(scrollYProgress, [0.15, 0.5], [prefersReduced ? 0 : 20, 0]);
  const statsOpacity = useTransform(scrollYProgress, [0.15, 0.5], [0, 1]);

  const quoteY = useTransform(scrollYProgress, [0.2, 0.55], [prefersReduced ? 0 : 25, 0]);
  const quoteOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-section-padding bg-surface-container-lowest px-margin-mobile md:px-margin-desktop overflow-hidden scroll-mt-24"
    >
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-6 space-y-8">
            <motion.div style={{ y: headingY, opacity: headingOpacity }}>
              <span className="font-label-caps text-label-caps text-secondary mb-4 block tracking-[0.2em] uppercase">
                About
              </span>
              <h2 className="font-headline-lg text-headline-lg mb-6">
                Where Sound Meets Spectacle
              </h2>
            </motion.div>

            <motion.div style={{ y: textY, opacity: textOpacity }} className="space-y-6">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                VS Creation Events was born from a simple belief — that every
                event deserves to be unforgettable. We are a team of audio
                engineers, lighting designers, and creative curators who treat
                each event as a blank canvas for a one-of-a-kind sensory
                experience.
              </p>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                From intimate gatherings to large-scale productions, we combine
                technical precision with artistic vision. Our gear is industry
                grade, our playlists are custom-curated, and our approach is
                relentlessly detail-oriented. We don&apos;t just show up — we
                engineer moments.
              </p>
            </motion.div>

            <motion.div
              style={{ scale: statsScale, y: statsY, opacity: statsOpacity }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4"
            >
              {stats.map((stat) => {
                const { target, suffix } = parseStatValue(stat.value);
                return (
                  <div
                    key={stat.label}
                    className="glass-card rounded-xl p-5 text-center"
                  >
                    <p className="font-headline-lg text-headline-lg text-secondary">
                      <CountUp target={target} suffix={suffix} />
                    </p>
                    <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-6">
            <motion.div style={{ y: processY, opacity: processOpacity }} className="glass-card rounded-xl p-8">
              <h3 className="font-headline-md text-headline-md text-secondary mb-4">
                Our Process
              </h3>
              <ul className="space-y-5">
                {[
                  {
                    step: "01",
                    title: "Consult",
                    desc: "We learn your vision, venue, and vibe.",
                  },
                  {
                    step: "02",
                    title: "Design",
                    desc: "We blueprint the sound, light, and flow.",
                  },
                  {
                    step: "03",
                    title: "Execute",
                    desc: "We deliver a seamless, immersive experience.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="font-headline-md text-headline-md text-on-surface-variant/30 w-10 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-body-md text-body-md font-semibold text-on-surface">
                        {item.title}
                      </p>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              style={{ y: quoteY, opacity: quoteOpacity }}
              className="glass-card rounded-xl p-8 border-l-2 border-l-secondary"
            >
              <p className="font-body-lg text-body-lg italic text-on-surface leading-relaxed">
                &ldquo;We treat every event as a premiere — because for the
                people in that room, it is.&rdquo;
              </p>
              <p className="font-label-caps text-label-caps text-secondary mt-4">
                — VS Creation Team
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
