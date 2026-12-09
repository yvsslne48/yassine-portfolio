import { cn } from '../../lib/utils.js';
import { Reveal } from './Reveal.jsx';

/**
 * Numbered section title. Wrap an accent word of `title` in <em> to set it
 * in the serif italic gradient.
 */
export function SectionHeading({ index, eyebrow, title, description, className }) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <Reveal className="flex items-center gap-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        <span className="h-px w-10 bg-line" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal
        as="h2"
        delay={0.06}
        className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl [&_em]:font-serif [&_em]:font-normal [&_em]:italic [&_em]:tracking-normal [&_em]:text-gradient [&_em]:pr-1"
      >
        {title}
      </Reveal>
      {description && (
        <Reveal as="p" delay={0.12} className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          {description}
        </Reveal>
      )}
    </div>
  );
}
