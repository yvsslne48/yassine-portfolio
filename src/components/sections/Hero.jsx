import { motion } from 'motion/react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { useState } from 'react';
import { profile, stats } from '../../data/profile.js';
import { EASE } from '../../lib/motion.js';
import { cn } from '../../lib/utils.js';
import { CountUp } from '../ui/CountUp.jsx';
import { SocialLinks } from '../ui/SocialLinks.jsx';

const INTRO_DELAY = 0.25;
const INTRO_STAGGER = 0.09;

const intro = {
  hidden: {},
  show: { transition: { staggerChildren: INTRO_STAGGER, delayChildren: INTRO_DELAY } },
};

// The stats row is the 7th item of the intro; its numbers count once the row
// has begun to fade in, not while it is still invisible (seconds after mount).
const STATS_COUNT_AT = INTRO_DELAY + 6 * INTRO_STAGGER + 0.15;

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const nameLine = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1.1, ease: EASE } },
};

const CHIPS = [
  { label: 'Symfony 7.4', position: '-left-3 top-[12%] sm:-left-10', float: 0 },
  { label: 'React + TypeScript', position: '-right-3 top-[44%] sm:-right-12', float: 1.4 },
  { label: 'API Platform 4', position: '-left-2 bottom-[22%] sm:-left-12', float: 2.6 },
];

const RING_GRADIENT =
  'conic-gradient(from 0deg, rgb(var(--accent)) 0deg, transparent 70deg, transparent 180deg, rgb(var(--accent-2)) 250deg, transparent 320deg, rgb(var(--accent)) 360deg)';

function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-56 left-[calc(50%-24rem)] h-[48rem] w-[48rem] animate-aurora rounded-full bg-accent/[0.14] blur-[120px]" />
      <div className="absolute -right-48 top-24 h-[34rem] w-[34rem] animate-aurora rounded-full bg-accent-2/[0.12] blur-[120px] [animation-delay:-9s]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
      className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-[25rem]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] p-[1.5px] shadow-soft">
        <div aria-hidden="true" className="absolute -inset-[45%] animate-spin-slow" style={{ background: RING_GRADIENT }} />
        <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1.5px)] bg-surface">
          <img
            src={profile.photo}
            alt="Portrait of Yassine Amrani"
            width="484"
            height="604"
            fetchpriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4">
            <div>
              <p className="text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-white/70">{profile.role}</p>
            </div>
            <span className="flex items-center gap-1 text-xs text-white/80">
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>
        </div>
      </div>

      {CHIPS.map((chip) => (
        <motion.div
          key={chip.label}
          className={cn('absolute', chip.position)}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1 + chip.float * 0.12, duration: 0.6, ease: EASE }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: chip.float }}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs font-medium text-fg shadow-soft backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-2" />
            {chip.label}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function Hero() {
  const [countStartAt] = useState(() => performance.now() + STATS_COUNT_AT * 1000);

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center pb-20 pt-32 sm:pt-36">
      <Backdrop />
      <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <motion.div variants={intro} initial="hidden" animate="show" className="lg:col-span-7">
          <motion.a
            variants={rise}
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-accent transition-colors hover:bg-accent/15 sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            {profile.availability.label}
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-7 text-[clamp(3.4rem,10.5vw,7.75rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
            <span className="block overflow-hidden">
              <motion.span variants={nameLine} className="block">
                {profile.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <motion.span
                variants={nameLine}
                className="block pr-[0.12em] font-serif font-normal italic tracking-[-0.02em] text-gradient"
              >
                {profile.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p variants={rise} className="mt-6 max-w-xl text-pretty text-xl leading-snug text-fg/90 sm:text-2xl">
            {profile.headline}
          </motion.p>
          <motion.p variants={rise} className="mt-4 max-w-xl text-pretty leading-relaxed text-muted sm:text-lg">
            {profile.pitch}
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary group">
              View my work
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={profile.cv} download className="btn btn-secondary">
              <Download size={16} />
              Download CV
            </a>
            <SocialLinks className="sm:ml-2" />
          </motion.div>

          <motion.dl variants={rise} className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-8 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-xs leading-snug text-muted sm:text-sm">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} unit={stat.unit} startAt={countStartAt} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="lg:col-span-5">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
