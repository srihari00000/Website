"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const plans = [
  {
    name: "Basic",
    price: "8,000",
    featured: false,
    features: [
      "Standard Sound System",
      "4-Hour DJ Performance",
      "Essential Lighting Rig",
    ],
    cta: "Select Basic",
  },
  {
    name: "Advanced",
    price: "13,000",
    featured: true,
    features: [
      "High-Fidelity Audio Setup",
      "6-Hour DJ Performance",
      "Intelligent Moving Heads",
      "Fog/Haze Atmos-Effects",
    ],
    cta: "Secure Advanced",
  },
  {
    name: "Premium",
    price: "15,000",
    featured: false,
    features: [
      "Concert Grade Soundstage",
      "Full Day DJ Coverage",
      "Custom LED Wall Integration",
      "Dedicated VJ & Tech Team",
    ],
    cta: "Select Premium",
  },
];

interface PricingCardProps {
  plan: (typeof plans)[number];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  prefersReduced: boolean | null;
}

function PricingCard({ plan, index, scrollYProgress, prefersReduced }: PricingCardProps) {
  const cardStart = 0.05 + index * 0.06;
  const cardEnd = 0.4 + index * 0.06;
  const cardY = useTransform(scrollYProgress, [cardStart, cardEnd], [prefersReduced ? 0 : 50, 0]);
  const cardScale = useTransform(scrollYProgress, [cardStart, cardEnd], [prefersReduced ? 1 : 0.95, 1]);
  const cardOpacity = useTransform(scrollYProgress, [cardStart, cardEnd], [0, 1]);

  return (
    <motion.div
      style={{ y: cardY, scale: cardScale, opacity: cardOpacity }}
      className={`glass-card p-6 sm:p-10 rounded-xl flex flex-col transition-[border-color,box-shadow] ${
        plan.featured
          ? "border-secondary/60 relative overflow-hidden shadow-[0_20px_50px_rgba(255,183,124,0.12)]"
          : "hover:border-secondary/40 group"
      }`}
    >
      {plan.featured && (
        <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-4 py-1 rounded-bl-lg font-label-caps text-label-xs">
          MOST POPULAR
        </div>
      )}
      <h3 className="font-headline-md text-headline-md mb-2">
        {plan.name}
      </h3>
      <div className="flex items-baseline gap-2 mb-8">
        <span className="font-headline-lg text-headline-lg text-secondary">
          &#8377;{plan.price}
        </span>
        <span className="text-on-surface-variant">/ event</span>
      </div>
      <ul className="space-y-4 mb-12 flex-grow">
        {plan.features.map((feat) => (
          <li
            key={feat}
            className={`flex items-center gap-3 ${
              plan.featured ? "text-on-surface" : "text-on-surface-variant"
            }`}
          >
            <svg
              className="w-4 h-4 text-secondary shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {feat}
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-4 rounded-lg font-label-caps text-label-caps transition-[transform,background-color,color,box-shadow] duration-200 ease-out active:scale-[0.97] ${
          plan.featured
            ? "bg-secondary text-on-secondary hover:shadow-[0_0_20px_rgba(255,183,124,0.3)]"
            : "border border-secondary/20 group-hover:bg-secondary group-hover:text-on-secondary"
        }`}
      >
        {plan.cta}
      </button>
    </motion.div>
  );
}

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [prefersReduced ? 0 : 15, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="plans"
      className="py-section-padding bg-surface-container-low scroll-mt-24 px-margin-mobile md:px-margin-desktop"
    >
      <div className="max-w-container-max mx-auto">
        <motion.div
          className="text-center mb-16"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <span className="font-label-caps text-label-caps text-secondary mb-4 block">
            Pricing Tiers
          </span>
          <h2 className="font-headline-lg text-headline-lg">
            Strategic Planning
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              index={i}
              scrollYProgress={scrollYProgress}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
