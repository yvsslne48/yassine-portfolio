import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../../data/profile.js';
import { cn } from '../../lib/utils.js';

const LINKS = [
  { id: 'github', label: 'GitHub', href: contact.github, Icon: Github },
  { id: 'linkedin', label: 'LinkedIn', href: contact.linkedin, Icon: Linkedin },
  { id: 'email', label: 'Email', href: `mailto:${contact.email}`, Icon: Mail },
  { id: 'whatsapp', label: 'WhatsApp', href: contact.whatsapp, Icon: MessageCircle },
];

export function SocialLinks({ className }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {LINKS.map(({ id, label, href, Icon }) => (
        <li key={id}>
          <a
            href={href}
            {...(id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={label}
            title={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/60 text-muted backdrop-blur transition duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent/50 hover:text-fg"
          >
            <Icon size={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}
