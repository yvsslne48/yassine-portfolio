import { motion } from 'motion/react';
import { EASE, VIEWPORT } from '../../lib/motion.js';

/** Fades and rises into place the first time it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, y = 24, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}

const parent = {
  hidden: {},
  show: (delay = 0) => ({ transition: { staggerChildren: 0.08, delayChildren: delay } }),
};

const child = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Reveals its StaggerItem children one after another. */
export function Stagger({ as = 'div', delay = 0, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={parent}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component className={className} variants={child} {...rest}>
      {children}
    </Component>
  );
}
