"use client";

import { motion, useReducedMotion } from "motion/react";

const testimonials = [
  {
    stars: 5,
    quote:
      "The technical execution was flawless. They didn't just provide a DJ; they designed a soundstage that transformed our entire venue.",
    name: "Karthik",
    event: "Corporate Gala",
    initial: "K",
  },
  {
    stars: 5,
    quote:
      "My wedding reception was exactly what I dreamed of. The transition between songs and the light show during the dance sets was perfection.",
    name: "Priya",
    event: "Wedding Event",
    initial: "P",
  },
  {
    stars: 5,
    quote:
      "VS Creation brought an energy I've never seen before. Professional, timely, and absolute masters of their craft.",
    name: "Arun",
    event: "Birthday Bash",
    initial: "A",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Testimonials() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="reviews"
      className="py-section-padding scroll-mt-24 px-margin-mobile md:px-margin-desktop"
    >
      <div className="max-w-container-max mx-auto">
        <motion.div
          className="flex justify-between items-end mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <span className="font-label-caps text-label-caps text-secondary mb-4 block">
              Testimonials
            </span>
            <h2 className="font-headline-lg text-headline-lg">
              Voice of Experience
            </h2>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.name}
              variants={cardVariants}
              className="glass-card p-8 rounded-xl border-l-2 border-l-secondary"
            >
              <div className="flex gap-1 text-secondary mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant italic mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center font-bold text-secondary">
                  {t.initial}
                </div>
                <div>
                  <p className="font-headline-md text-body-md font-bold text-on-surface">
                    {t.name}
                  </p>
                  <p className="font-label-caps text-label-xs text-on-surface-variant">
                    {t.event}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
