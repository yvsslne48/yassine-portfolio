import { cn } from '../../lib/utils.js';

/** Endless horizontal ticker; pauses on hover, stays still for reduced motion. */
export function Marquee({ items, className }) {
  const loop = [...items, ...items];
  return (
    <div
      className={cn(
        'group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]',
        className,
      )}
    >
      <p className="sr-only">{items.join(', ')}</p>
      <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
        {loop.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-center pr-8 font-mono text-sm text-muted">
            <span className="mr-8 h-1.5 w-1.5 rounded-full bg-accent/70" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
