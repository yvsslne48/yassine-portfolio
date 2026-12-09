import { Code2, Container, Database, LayoutTemplate, Network, Server } from 'lucide-react';
import { skillGroups } from '../../data/skills.js';
import { Stagger, StaggerItem } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

const ICONS = {
  languages: Code2,
  frontend: LayoutTemplate,
  backend: Server,
  architecture: Network,
  data: Database,
  tools: Container,
};

export function Skills() {
  return (
    <section id="skills" className="relative isolate py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-accent/[0.06] blur-[100px]"
      />
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title={
            <>
              The stack I <em>build</em> with.
            </>
          }
          description="Grouped the way I use them, from the language I write to how it ships."
        />

        <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = ICONS[group.id];
            return (
              <StaggerItem key={group.id} className="h-full">
                <SpotlightCard className="card group h-full p-6 transition duration-500 ease-out-expo hover:-translate-y-1">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-surface-2 text-accent transition duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs text-subtle">{String(group.items.length).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{group.title}</h3>
                  <p className="mt-1 text-sm text-muted">{group.blurb}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip transition-colors hover:border-accent/50 hover:text-fg">
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
