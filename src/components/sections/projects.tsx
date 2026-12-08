"use client";

import { projects } from "@/data/projects";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const categories = [
    ...new Set(projects.flatMap((p) => p.category)),
  ].sort();

  return (
    <section id="work" className="py-24 border-y border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">
              Selected work
            </h2>
            <p className="text-white/60">
              A gallery of projects I have worked on. Cards marked &quot;case
              study&quot; show described work without a public link.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Badge className="cursor-pointer hover:bg-white/10 transition-colors border border-white/10 bg-white/5 text-white/60">
              All
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat}
                className="cursor-pointer hover:bg-white/10 transition-colors border border-white/10 bg-white/5 text-white/60"
              >
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <hr className="section-divider mt-16" />

        <div className="mt-8 text-center text-white/50 text-sm font-mono">
          Project links go live when public URLs are verified.
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: typeof projects[number];
}) {
  return (
    <article
      className="rounded-xl border border-white/10 bg-white/5 overflow-hidden hover:border-white/20 transition-all duration-300 group"
    >
      <div className="relative h-52 overflow-hidden">
        <PlaceholderImage
          src={project.image}
          alt={`Project image for ${project.title}`}
          label={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          fallbackLabel="Project image placeholder"
        />
        {project.externalUrl && (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-4 z-10 flex items-center gap-2 rounded-full bg-accent text-black px-3 py-1.5 text-xs font-bold hover:bg-lime-300 transition-colors shadow-lg shadow-accent/30"
          >
            Open site
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6m4 6v4m4-6v4m4-6H6m4 0 4 4m0 0-4-4m4 4V3" />
            </svg>
          </a>
        )}
        <span className="absolute bottom-4 left-4 z-10 inline-flex items-center rounded-full border border-white/10 bg-black/80 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur">
          {project.status}
        </span>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.category.map((cat) => (
            <Badge key={cat} className="text-[10px] border-white/5 text-white/50">
              {cat}
            </Badge>
          ))}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2 leading-tight">
          {project.title}
        </h3>
        <p className="text-sm text-white/70 leading-relaxed mb-4">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 5).map((tech) => (
            <Badge key={tech} className="text-[10px] border-white/5 text-white/50">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-white/40 mb-4">
          {project.role && <span>{project.role}</span>}
          {project.role && project.period && <span className="mx-1">·</span>}
          {project.period && <span>{project.period}</span>}
        </div>
        {project.disclaimer && (
          <p className="text-[10px] text-white/40 italic leading-relaxed">
            {project.disclaimer}
          </p>
        )}
      </div>
    </article>
  );
}
