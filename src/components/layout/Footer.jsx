import { Download, FileText } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { SocialLinks } from '../ui/SocialLinks.jsx';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#home" className="text-3xl font-semibold tracking-tight">
            {profile.firstName} <em className="font-serif font-normal italic text-gradient">{profile.lastName}</em>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {profile.role} · {profile.availability.label}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !py-2.5">
              <FileText size={16} />
              View CV
            </a>
            <a href={profile.cv} download className="btn btn-ghost !px-2 !py-2.5">
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <SocialLinks />
          <p className="font-mono text-xs text-subtle">
            © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind CSS & Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
