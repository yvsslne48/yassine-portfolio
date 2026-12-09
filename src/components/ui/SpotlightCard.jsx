import { cn } from '../../lib/utils.js';

function trackPointer(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
}

/** A surface whose glow and border light up under the pointer. `as` may be a tag or a component. */
export function SpotlightCard({ as: Component = 'div', className, children, ...rest }) {
  return (
    <Component onPointerMove={trackPointer} className={cn('spotlight', className)} {...rest}>
      {children}
    </Component>
  );
}
