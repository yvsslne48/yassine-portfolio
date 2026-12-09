import { CalendarCheck, Code2, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { cn } from '../../lib/utils.js';
import { Stagger, StaggerItem } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

const ICONS = { location: MapPin, school: GraduationCap, focus: Code2, availability: CalendarCheck };

export function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            eyebrow="About"
            title={
              <>
                Backend depth, frontend <em>care</em>.
              </>
            }
          />
          <Stagger className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <StaggerItem as="p" key={paragraph}>
                {paragraph}
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Stagger delay={0.1} className="grid gap-4 self-end sm:grid-cols-2 lg:col-span-5">
          {profile.facts.map((fact) => {
            const Icon = ICONS[fact.id];
            const highlight = fact.id === 'availability';
            return (
              <StaggerItem key={fact.id} className="h-full">
                <SpotlightCard className={cn('card h-full p-5', highlight && 'border-accent/40 bg-accent/[0.06]')}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Icon size={18} />
                  </span>
                  <p className="eyebrow mt-5 !text-[10px]">{fact.label}</p>
                  <p className="mt-1.5 text-lg font-semibold tracking-tight">{fact.value}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{fact.detail}</p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
