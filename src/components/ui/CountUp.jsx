import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { EASE } from '../../lib/motion.js';

/**
 * Counts from 0 to `to` the first time it is seen. `suffix` sits inline in
 * the accent colour ("+"), `unit` sits smaller beside it ("months").
 */
export function CountUp({ to, suffix, unit, duration = 1.6, className }) {
  const numberRef = useRef(null);
  const inView = useInView(numberRef, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = numberRef.current;
    if (!inView || !node) return undefined;
    if (reduceMotion) {
      node.textContent = String(to);
      return undefined;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, reduceMotion]);

  return (
    <span className={className}>
      <span className="sr-only">
        {to}
        {suffix} {unit}
      </span>
      <span aria-hidden="true">
        <span ref={numberRef} className="tabular-nums">
          0
        </span>
        {suffix && <span className="text-accent">{suffix}</span>}
        {unit && <span className="ml-1.5 text-[0.4em] font-medium tracking-normal text-muted">{unit}</span>}
      </span>
    </span>
  );
}
