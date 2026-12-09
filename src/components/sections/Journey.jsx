import { motion, useScroll, useSpring } from 'motion/react';
import { Briefcase, Check, GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { journey } from '../../data/journey.js';
import { cn } from '../../lib/utils.js';
import { Reveal } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

function WorkCard({ item }) {
  return (
    <SpotlightCard as="article" className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip !border-accent/30 !bg-accent/10 !text-accent">Internship · {item.duration}</span>
          <span className="chip">{item.context}</span>
        </div>
        <span className="font-mono text-xs text-subtle">{item.period}</span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{item.title}</h3>
      <p className="mt-2 text-muted">
        <span className="font-medium text-fg">{item.org}</span> — {item.product}
      </p>
      <ul className="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
        {item.points.map((point) => (
          <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
            <Check size={16} className="mt-0.5 shrink-0 text-accent" />
            {point}
          </li>
        ))}
      </ul>
      <ul aria-label="Stack" className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
        {item.stack.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

function EducationCard({ item }) {
  return (
    <SpotlightCard
      as="article"
      className="card flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
    >
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {item.org}
          {item.note && <span className="text-subtle"> · {item.note}</span>}
        </p>
      </div>
      <span className="font-mono text-xs text-subtle sm:shrink-0">{item.period}</span>
    </SpotlightCard>
  );
}

export function Journey() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="journey" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Journey"
          title={
            <>
              Experience & <em>education</em>.
            </>
          }
          description="From preparatory classes to shipping a multi-tenant SaaS with a real team."
        />

        <div ref={listRef} className="relative mt-16">
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px bg-line sm:left-6" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent sm:left-6"
          />
          <ol className="space-y-6 sm:space-y-8">
            {journey.map((item) => {
              const isWork = item.kind === 'work';
              const Icon = isWork ? Briefcase : GraduationCap;
              return (
                <Reveal as="li" key={item.id} className="relative pl-14 sm:pl-20">
                  <span
                    className={cn(
                      'absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border bg-surface sm:h-12 sm:w-12',
                      isWork ? 'border-accent/50 text-accent shadow-glow' : 'border-line text-muted',
                    )}
                  >
                    <Icon size={18} />
                  </span>
                  {isWork ? <WorkCard item={item} /> : <EducationCard item={item} />}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
