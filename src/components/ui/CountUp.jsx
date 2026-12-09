import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { EASE, secondsUntil, VIEWPORT } from '../../lib/motion.js';

/**
 * Counts from 0 to `to` the first time it is seen, and not before `startAt`
 * (a performance.now() time) when its row is still fading in. `suffix` sits
 * inline in the accent colour ("+"), `unit` sits smaller beside it ("months").
 */
export function CountUp({ to, suffix, unit, duration = 1.6, startAt, className }) {
  const numberRef = useRef(null);
  const inView = useInView(numberRef, VIEWPORT);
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
      delay: secondsUntil(startAt, performance.now()),
      ease: EASE,
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, startAt, reduceMotion]);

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
