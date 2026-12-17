import Image from "next/image";
import { useState } from "react";

import type { Project, ProjectStatus } from "@/lib/projects";

/**
 * Status pill palettes. These sit outside the core sage/clay system — they are
 * conventional state colours, so they live here rather than in the theme.
 * Class strings are written out in full so Tailwind can find them.
 */
const STATUS_STYLES: Record<ProjectStatus, string> = {
  "Production-ready": "bg-[#e8f5e9] text-[#2e7d32]",
  Deployed: "bg-[#e3f2fd] text-[#1565c0]",
  "Working prototype": "bg-[#f1f3f4] text-[#4b5563]",
  "In Progress": "bg-[#fff8e1] text-[#b45309]",
  "Research Paper in Progress": "bg-[#f3e5f5] text-[#6a1b9a]",
};

/** Shared with the compact cards in `Projects.tsx`. */
export const PRIMARY_LINK_CLASSES =
  "inline-flex items-center gap-1.5 rounded-md bg-sage px-3.5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-sage-dark";
export const SECONDARY_LINK_CLASSES =
  "inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-sage hover:text-sage";

export default function ProjectCard({ project }: { project: Project }) {
  // Preview images are optional and may not be in `public/assets` yet; falling
  // back on error means dropping one in is all it takes to show it.
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-surface transition-[border-color,box-shadow] duration-200 hover:border-sage hover:shadow-lift">
      {showImage && (
        <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-border bg-background">
          <Image
            src={project.image as string}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 1000px) 100vw, 960px"
            className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}

      <div className="px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[project.status]}`}
          >
            {project.status}
          </span>
          <span className="text-sm text-muted">{project.role}</span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-ink">{project.title}</h3>

        <p className="mt-2 max-w-[72ch] text-base leading-[1.7] text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-col gap-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 text-sm text-muted">
              <span aria-hidden="true" className="select-none">
                —
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={PRIMARY_LINK_CLASSES}
            >
              Live Demo <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}

          {project.demo && project.demoNote && (
            <span className="text-xs text-muted">{project.demoNote}</span>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={SECONDARY_LINK_CLASSES}
          >
            Code on GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
