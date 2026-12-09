import { ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

const VISIBLE_TECH = 4;

function addressBar(project) {
  if (project.links.live) return new URL(project.links.live).host;
  if (project.links.github) return new URL(project.links.github).host + new URL(project.links.github).pathname;
  return 'private · company project';
}

/** Card for the projects grid; the whole card opens the detail view. */
export function ProjectCard({ project, onOpen }) {
  const cover = project.images[0];
  const hiddenTech = project.technologies.length - VISIBLE_TECH;

  return (
    <SpotlightCard
      as="article"
      className="card group relative flex h-full flex-col overflow-hidden transition duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-soft has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
    >
      <div className="relative m-2 overflow-hidden rounded-[1.25rem] border border-line bg-surface-2">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
          <span className="ml-2 truncate font-mono text-[10px] text-subtle">{addressBar(project)}</span>
          {project.links.live && (
            <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Live
            </span>
          )}
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={cover.src}
            alt={`${project.title}: ${cover.label}`}
            loading="lazy"
            decoding="async"
            style={cover.position ? { objectPosition: cover.position } : undefined}
            className="h-full w-full object-cover object-top transition duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="chip !border-accent/25 !bg-accent/10 !text-accent">{project.badge}</span>
          {project.period && <span className="font-mono text-xs text-subtle">{project.period}</span>}
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-1 text-sm text-accent">{project.subtitle}</p>
        <p className="mt-3 text-pretty leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Main technologies">
          {project.technologies.slice(0, VISIBLE_TECH).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {hiddenTech > 0 && <li className="chip">+{hiddenTech}</li>}
        </ul>
        <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-fg" aria-hidden="true">
          View details
          <ArrowUpRight
            size={16}
            className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </SpotlightCard>
  );
}
