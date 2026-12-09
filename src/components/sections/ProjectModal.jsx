import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, Github, Lock, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';
import { EASE } from '../../lib/motion.js';
import { cn, wrapIndex } from '../../lib/utils.js';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 500;

const slide = {
  enter: (direction) => ({ x: direction > 0 ? '22%' : direction < 0 ? '-22%' : 0, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? '-22%' : direction < 0 ? '22%' : 0, opacity: 0 }),
};

const details = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const detail = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function GalleryButton({ side, label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/70',
        side === 'left' ? 'left-3' : 'right-3',
      )}
    >
      {children}
    </button>
  );
}

function Gallery({ project }) {
  const [[index, direction], setSlide] = useState([0, 0]);
  const total = project.images.length;
  const image = project.images[index];

  const go = useCallback((delta) => setSlide(([current]) => [wrapIndex(current + delta, total), delta]), [total]);
  const goTo = (target) => setSlide(([current]) => [target, Math.sign(target - current)]);

  useEffect(() => {
    if (total < 2) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, total]);

  const onDragEnd = (_, { offset, velocity }) => {
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) go(1);
    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) go(-1);
  };

  return (
    <div className="border-b border-line bg-surface-2 [container-type:inline-size]">
      {/* 16:10 of the dialog width, capped so the project title shows in the first view on short screens. */}
      <div className="relative h-[min(62.5cqw,58vh)] overflow-hidden">
        {/* Blurred copy fills the letterbox around tall phone screenshots. */}
        <img src={image.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl" />
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={image.src}
            src={image.src}
            alt={`${project.title}: ${image.label}`}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: EASE }}
            drag={total > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={onDragEnd}
            draggable={false}
            className={cn('absolute inset-0 h-full w-full object-contain', total > 1 && 'cursor-grab active:cursor-grabbing')}
          />
        </AnimatePresence>

        {total > 1 && (
          <>
            <GalleryButton side="left" label="Previous screenshot" onClick={() => go(-1)}>
              <ChevronLeft size={20} />
            </GalleryButton>
            <GalleryButton side="right" label="Next screenshot" onClick={() => go(1)}>
              <ChevronRight size={20} />
            </GalleryButton>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
          <span className="rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white backdrop-blur-md">{image.label}</span>
          {total > 1 && (
            <span aria-live="polite" className="shrink-0 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 font-mono text-[11px] text-white/85 backdrop-blur-md">
              {index + 1} / {total}
            </span>
          )}
        </div>
      </div>

      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto p-3">
          {project.images.map((thumb, thumbIndex) => (
            <button
              key={thumb.src}
              type="button"
              onClick={() => goTo(thumbIndex)}
              aria-label={`Show screenshot ${thumbIndex + 1}: ${thumb.label}`}
              aria-current={thumbIndex === index ? 'true' : undefined}
              className={cn(
                'h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition duration-300',
                thumbIndex === index ? 'border-accent ring-2 ring-accent/30' : 'border-line opacity-55 hover:opacity-100',
              )}
            >
              <img
                src={thumb.src}
                alt=""
                loading="lazy"
                style={thumb.position ? { objectPosition: thumb.position } : undefined}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectLinks({ project }) {
  const { live, github } = project.links;
  if (!live && !github) {
    return (
      <p className="flex items-center gap-2 text-sm text-subtle">
        <Lock size={14} />
        Private codebase (company project)
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <ExternalLink size={16} />
          Live demo
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <Github size={16} />
          Source code
        </a>
      )}
    </div>
  );
}

/** Full-screen project details: gallery, overview, features, stack and links. */
export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  useLockBodyScroll(true);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const titleId = `project-${project.id}-title`;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/65 backdrop-blur-md" onClick={onClose} />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ y: 48, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 32, opacity: 0, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 280, damping: 32 }}
        className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-surface shadow-2xl sm:max-h-[90vh] sm:rounded-[1.75rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70 sm:right-4 sm:top-4"
        >
          <X size={18} />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <Gallery project={project} />

          <motion.div variants={details} initial="hidden" animate="show" className="p-6 sm:p-10">
            <motion.div variants={detail} className="flex flex-wrap items-center gap-2">
              <span className="chip !border-accent/25 !bg-accent/10 !text-accent">{project.badge}</span>
              {project.period && <span className="chip">{project.period}</span>}
            </motion.div>
            <motion.h2 variants={detail} id={titleId} className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </motion.h2>
            <motion.p variants={detail} className="mt-2 text-lg text-accent">
              {project.subtitle}
            </motion.p>
            <motion.p variants={detail} className="mt-1 text-sm text-subtle">
              {project.role}
            </motion.p>

            {project.stats && (
              <motion.dl variants={detail} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse rounded-2xl border border-line bg-surface-2/60 p-4">
                    <dt className="mt-1 text-xs text-muted">{stat.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight text-gradient">{stat.value}</dd>
                  </div>
                ))}
              </motion.dl>
            )}

            <motion.div variants={detail} className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_1fr]">
              <div>
                <h3 className="eyebrow">Overview</h3>
                <div className="mt-4 space-y-4 text-pretty leading-relaxed text-muted">
                  {project.description.split('\n\n').map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <h3 className="eyebrow mt-10">Key features</h3>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-10 lg:border-l lg:border-line lg:pl-10">
                <div>
                  <h3 className="eyebrow">Stack</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow">Links</h3>
                  <div className="mt-4">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
