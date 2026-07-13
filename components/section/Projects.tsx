"use client";

import { projects } from "@/lib/projects";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useTilt } from "@/hooks/useTilt";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

function ProjectCard({
  project,
  prefersReduced,
}: {
  project: (typeof projects)[number];
  prefersReduced: boolean | null;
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
    <Link href={`/projects/${project.id}`}>
      <motion.article
        ref={ref}
        variants={cardVariants}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card rounded-xl overflow-hidden group transition-[transform,box-shadow,border-color] duration-200 ease-out h-full hover:-translate-y-1 hover:border-secondary/40 hover:shadow-[0_8px_30px_rgba(255,183,124,0.08)] active:scale-[0.98]"
        style={{
          transform: `perspective(600px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
      >
        <div className="aspect-[4/3] bg-surface-container-high flex items-center justify-center overflow-hidden">
          <div className="w-16 h-16 rounded-full border-2 border-secondary/30 flex items-center justify-center group-hover:bg-secondary/10 group-hover:border-secondary transition-[background-color,border-color] duration-200 ease-out">
            <span className="font-label-caps text-label-caps text-secondary/60 group-hover:text-secondary transition-colors duration-200 ease-out">
              {project.category.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-3">
          <span className="font-label-caps text-label-xs text-secondary tracking-widest uppercase">
            {project.category}
          </span>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            {project.title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {project.description}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}

export default function Projects() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="showcase"
      className="py-section-padding px-margin-mobile md:px-margin-desktop scroll-mt-24"
    >
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <span className="font-label-caps text-label-caps text-secondary mb-4 block">
            Portfolio
          </span>
          <h2 className="font-headline-lg text-headline-lg">Recent Work</h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              prefersReduced={prefersReduced}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
