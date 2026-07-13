import { projects, Project } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | VS Creation Events`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug);
  if (!project) notFound();

  return (
    <section className="pt-32 pb-section-padding px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant transition-colors duration-200 ease-out hover-underline mb-12"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8 space-y-8">
            <div className="aspect-[16/9] bg-surface-container-high rounded-xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-label-caps text-label-caps text-on-surface-variant/40">
                  {project.category.slice(0, 2).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <span className="font-label-caps text-label-caps text-secondary tracking-[0.2em] uppercase">
                {project.category}
              </span>
              <h1 className="font-display-lg text-display-lg-mobile md:text-headline-lg">
                {project.title}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="glass-card rounded-xl p-6 md:p-8 space-y-6">
              <h3 className="font-headline-md text-headline-md text-secondary">
                Tech Stack
              </h3>
              <ul className="space-y-3">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-on-surface"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span className="font-body-md text-body-md">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-xl p-6 md:p-8">
              <Link
                href={project.link}
                className="w-full bg-secondary text-on-secondary py-4 rounded-full font-label-caps text-label-caps transition-[transform,box-shadow] duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,183,124,0.3)] active:scale-[0.97] block text-center"
              >
                View Full Case Study
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
