import Image from "next/image";

import ProjectCard, {
  PRIMARY_LINK_CLASSES,
  SECONDARY_LINK_CLASSES,
} from "@/components/ProjectCard";
import type { MoreProject, Project } from "@/lib/projects";
import { useReveal } from "@/lib/useReveal";

/** Delay added per card so they reveal in sequence rather than all at once. */
const STAGGER_MS = 100;

/** Compact card for the "More projects" grid: thumbnail, one line, links. */
function MiniCard({ project }: { project: MoreProject }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-[border-color,box-shadow] duration-200 hover:border-sage hover:shadow-lift">
      {project.image && (
        <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-background">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, 470px"
            className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col px-5 py-5">
        <h4 className="text-base font-bold text-ink">{project.title}</h4>
        <p className="mt-2 flex-1 text-sm leading-[1.65] text-muted">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[0.7rem] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PRIMARY_LINK_CLASSES} px-3 py-1.5 text-xs`}
            >
              Live Demo <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${SECONDARY_LINK_CLASSES} px-3 py-1.5 text-xs`}
          >
            GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects({
  projects,
  moreProjects,
}: {
  projects: Project[];
  moreProjects: MoreProject[];
}) {
  const register = useReveal();

  return (
    <section id="projects" className="scroll-mt-16 py-20">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8">
        <div className="max-w-[960px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            Projects
          </p>

          <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.02em] text-ink md:text-[2.5rem]">
            What I’ve Built
          </h2>

          <p className="mt-4 max-w-[640px] text-base leading-[1.8] text-muted">
            Backends that stay correct under retries and crashes, secure
            multi-tenant web apps, and ML work evaluated honestly — including
            where the models fall short.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                ref={register}
                // The delay sits here, not on the card, so it never holds up
                // the card's own hover transition.
                style={{ transitionDelay: `${index * STAGGER_MS}ms` }}
                className="reveal"
              >
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>

          {moreProjects.length > 0 && (
            <div ref={register} className="reveal mt-16">
              <h3 className="text-xl font-bold text-ink">More projects</h3>
              <p className="mt-1 text-sm text-muted">
                Hackathon builds and experiments.{" "}
                <a
                  href="https://github.com/Dhwanitisshah?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sage underline-offset-4 hover:underline"
                >
                  Everything else is on GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {moreProjects.map((project) => (
                  <li key={project.slug}>
                    <MiniCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
