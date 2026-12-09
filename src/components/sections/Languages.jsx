import { motion } from 'motion/react';
import { Award, Dumbbell, Gamepad2, Radar } from 'lucide-react';
import { certifications, interests, languages } from '../../data/extras.js';
import { EASE, VIEWPORT } from '../../lib/motion.js';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

const SEGMENTS = 5;
const INTEREST_ICONS = { 'tech-watch': Radar, 'video-games': Gamepad2, 'strength-training': Dumbbell };

const meter = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const segment = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Five-segment proficiency bar; filled segments sweep in one after another.
 * The bar itself is observed: a segment at scaleX(0) has no area to intersect.
 */
function LevelMeter({ score }) {
  return (
    <motion.div
      role="img"
      aria-label={`Proficiency: ${score} out of ${SEGMENTS}`}
      variants={meter}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className="flex gap-1.5"
    >
      {Array.from({ length: SEGMENTS }, (_, index) => (
        <span key={index} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          {index < score && (
            <motion.span
              variants={segment}
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-accent to-accent-2"
            />
          )}
        </span>
      ))}
    </motion.div>
  );
}

function IconTile({ icon: Icon }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2 text-accent">
      <Icon size={20} />
    </span>
  );
}

export function Languages() {
  return (
    <section id="languages" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Beyond code"
          title={
            <>
              Languages & <em>interests</em>.
            </>
          }
          description="The languages I work in with people, and what keeps me curious away from the keyboard."
        />

        <Stagger as="ul" className="mt-16 grid gap-4 md:grid-cols-3">
          {languages.map((language) => (
            <StaggerItem as="li" key={language.name} className="h-full">
              <SpotlightCard className="card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{language.name}</h3>
                    {language.native !== language.name && (
                      <p lang={language.lang} className="mt-1 text-lg text-muted">
                        {language.native}
                      </p>
                    )}
                  </div>
                  <span className="chip !border-accent/25 !bg-accent/10 !text-accent">{language.level}</span>
                </div>
                <p className="mt-4 text-sm text-muted">{language.detail}</p>
                <div className="mt-auto pt-6">
                  <LevelMeter score={language.score} />
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="card h-full p-6 sm:p-8">
              <h3 className="eyebrow">Interests</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-3">
                {interests.map((interest) => (
                  <li key={interest.id}>
                    <IconTile icon={INTEREST_ICONS[interest.id]} />
                    <p className="mt-4 font-semibold tracking-tight">{interest.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{interest.detail}</p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <SpotlightCard className="card h-full p-6 sm:p-8">
              <h3 className="eyebrow">Certifications</h3>
              <ul className="mt-6 space-y-5">
                {certifications.map((certification) => (
                  <li key={certification.title} className="flex gap-4">
                    <IconTile icon={Award} />
                    <div>
                      <p className="font-semibold tracking-tight">{certification.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {certification.issuer}
                        {certification.date && <span className="text-subtle"> · {certification.date}</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
