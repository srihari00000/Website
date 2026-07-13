"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTilt } from "@/hooks/useTilt";
import Modal from "@/components/ui/Modal";

const services = [
  {
    id: "dj-service",
    title: "DJ Service",
    subtitle: "Curated Soundscapes",
    description:
      "From deep house to Bollywood anthems — seamless mixes that keep the energy alive all night.",
    longDescription:
      "Our DJ service is more than just playing tracks — it's crafting a sonic journey. We start with a detailed consultation to understand your vibe, then build a custom setlist that flows with the energy of the room. From warm-up ambient sets to peak-hour bangers, every transition is seamless. We bring industry-grade CDJs, turntables, and a curated library spanning deep house, techno, Bollywood, hip-hop, and everything in between.",
    images: [
      "/images/dj-service-1.jpg",
      "/images/dj-service-2.jpg",
      "/images/dj-service-3.jpg",
    ],
    cardImage: "/images/dj-service-card.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
  },
  {
    id: "wedding-reception",
    title: "Wedding & Reception",
    subtitle: "Unforgettable Moments",
    description:
      "Grand entry music, first dance orchestration, and live-mixed receptions that feel cinematic.",
    longDescription:
      "Your wedding deserves a soundtrack as unforgettable as the moment itself. We orchestrate every musical beat — from the dramatic grand entrance to the emotional first dance, from family medleys to the late-night dance floor. Our team coordinates with your planner and venue to ensure flawless timing. We handle ceremony audio, cocktail hour ambience, and reception energy — all with redundant backup gear for peace of mind.",
    images: [
      "/images/wedding-service-1.jpg",
      "/images/wedding-service-2.jpg",
      "/images/wedding-service-3.jpg",
    ],
    cardImage: "/images/wedding-service-card.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    id: "birthday-party",
    title: "Birthday Party",
    subtitle: "Celebration Vibes",
    description:
      "High-energy beats, themed playlists, and interactive moments that make every birthday unforgettable.",
    longDescription:
      "Whether it's a milestone celebration or an intimate gathering, we bring the party to you. Our birthday service includes themed playlists tailored to the guest of honor, interactive crowd moments, and a curated energy arc that builds from warm welcome to peak celebration. We provide professional sound, intelligent lighting, and a DJ who reads the room — keeping the dance floor alive from the first song to the last.",
    images: [
      "/images/birthday-service-1.jpg",
      "/images/birthday-service-2.jpg",
      "/images/birthday-service-3.jpg",
    ],
    cardImage: "/images/birthday-service-card.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.126-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

function ServiceCard({
  service,
  prefersReduced,
  onClick,
}: {
  service: (typeof services)[number];
  prefersReduced: boolean | null;
  onClick: () => void;
}) {
  const { ref, tilt, handleMouseMove, handleMouseLeave } = useTilt(3);

  const cardVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.article
      ref={ref}
      variants={cardVariants}
      layoutId={`service-card-${service.id}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="glass-card rounded-xl overflow-hidden group h-full cursor-pointer"
    >
      <motion.div
        className="transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-secondary/40 hover:shadow-[0_8px_30px_rgba(255,183,124,0.08)] active:scale-[0.98] h-full"
        style={{
          transform: `perspective(600px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
      >
        <div className="aspect-[4/3] bg-surface-container flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,183,124,0.08)_0%,transparent_70%)]" />
          {(service as { cardImage?: string }).cardImage ? (
            <img
              src={(service as { cardImage?: string }).cardImage}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="relative w-20 h-20 rounded-full border border-secondary/20 flex items-center justify-center group-hover:bg-secondary/10 group-hover:border-secondary/40 transition-[background-color,border-color] duration-200 ease-out">
              <div className="text-secondary/60 group-hover:text-secondary transition-colors duration-200 ease-out">
                {service.icon}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 space-y-3">
          <span className="font-label-caps text-label-xs text-secondary tracking-widest uppercase">
            {service.subtitle}
          </span>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            {service.title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {service.description}
          </p>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Showcase() {
  const prefersReduced = useReducedMotion();
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);

  return (
    <section
      id="showcase"
      className="py-section-padding px-margin-mobile md:px-margin-desktop scroll-mt-24"
    >
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <span className="font-label-caps text-label-caps text-secondary mb-4 block">
            Our Services
          </span>
          <h2 className="font-headline-lg text-headline-lg">Showcase</h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              prefersReduced={prefersReduced}
              onClick={() => setSelectedService(service)}
            />
          ))}
        </motion.div>
      </div>

      <Modal
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        serviceId={selectedService?.id ?? ""}
        title={selectedService?.title ?? ""}
        subtitle={selectedService?.subtitle ?? ""}
        images={selectedService?.images ?? []}
        description={selectedService?.longDescription ?? ""}
      />
    </section>
  );
}
