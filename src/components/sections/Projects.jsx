import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { projectCategories, projects } from '../../data/projects.js';
import { EASE, SPRING } from '../../lib/motion.js';
import { cn, filterProjects } from '../../lib/utils.js';
import { Reveal } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { ProjectCard } from './ProjectCard.jsx';
import { ProjectModal } from './ProjectModal.jsx';

export function Projects() {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);
  const visible = filterProjects(projects, category);

  const open = useCallback((project, trigger) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <section id="projects" className="relative isolate py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-40 -z-10 mx-auto h-[30rem] max-w-5xl rounded-full bg-accent-2/[0.05] blur-[110px]"
      />
      <div className="container-page">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title={
              <>
                Selected <em>work</em>.
              </>
            }
            description="An internship SaaS, a microservices platform, and tools I built for my own classmates. Open any project for screenshots and details."
          />
          <Reveal delay={0.15} className="shrink-0">
            {/* A 2×2 segmented control on phones, one pill row from `sm` up. */}
            <div
              role="group"
              aria-label="Filter projects"
              className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface/60 p-1.5 backdrop-blur sm:inline-flex sm:rounded-full"
            >
              {projectCategories.map((item) => {
                const isActive = item.id === category;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(item.id)}
                    className={cn(
                      'relative isolate flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm transition-colors duration-300 sm:rounded-full',
                      isActive ? 'text-on-accent' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 -z-10 rounded-xl bg-accent sm:rounded-full"
                        transition={SPRING}
                      />
                    )}
                    {item.label}
                    <span className={cn('font-mono text-[10px]', isActive ? 'text-on-accent/70' : 'text-subtle')}>
                      {filterProjects(projects, item.id).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <motion.ul layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="h-full"
                >
                  <ProjectCard project={project} onOpen={open} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </Reveal>
      </div>

      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
