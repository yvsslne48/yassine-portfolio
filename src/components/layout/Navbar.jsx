import { AnimatePresence, motion } from 'motion/react';
import { Download, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navSections, profile } from '../../data/profile.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { useInertSiblings } from '../../hooks/useInertSiblings.js';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';
import { useTheme } from '../../hooks/useTheme.js';
import { EASE, SPRING, scrollToSection } from '../../lib/motion.js';
import { cn } from '../../lib/utils.js';

// Every section is watched so the highlight clears over sections without a menu entry.
const WATCHED_SECTIONS = ['home', ...navSections.map((section) => section.id), 'languages'];

const menuList = {
  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const menuItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-surface/70 text-muted backdrop-blur transition hover:border-accent/50 hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -18, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 18, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar() {
  const active = useActiveSection(WATCHED_SECTIONS);
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  useLockBodyScroll(menuOpen);
  // Keyboard focus and screen readers stay in the open menu, not the page hidden behind it.
  useInertSiblings(headerRef, menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onResize = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const goTo = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    // Wait one frame so the scroll lock is released before scrolling.
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Content fades out under the floating bar once the page is scrolled. */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg via-bg/80 to-transparent transition-opacity duration-500',
          scrolled && !menuOpen ? 'opacity-100' : 'opacity-0',
        )}
      />
      <motion.div
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
        className={cn(
          'container-page relative flex items-center justify-between gap-4 transition-[padding] duration-500 ease-out-expo',
          scrolled ? 'pt-3' : 'pt-5',
        )}
      >
        <a href="#home" onClick={(event) => goTo(event, 'home')} className="group flex items-center gap-3" aria-label="Yassine Amrani, back to top">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface/80 font-mono text-sm font-semibold backdrop-blur transition duration-500 ease-out-expo group-hover:rotate-[-8deg] group-hover:border-accent/50">
            <span className="text-gradient">YA</span>
          </span>
          <span className="hidden text-sm font-medium tracking-tight lg:block">{profile.name}</span>
        </a>

        <nav
          aria-label="Main"
          className={cn(
            'hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-500 md:flex',
            scrolled ? 'border-line bg-surface/85 shadow-soft' : 'border-line/70 bg-surface/50',
          )}
        >
          {navSections.map((section) => {
            const isActive = active === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative isolate rounded-full px-4 py-2 text-sm transition-colors duration-300',
                  isActive ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {isActive && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface-2 ring-1 ring-line" transition={SPRING} />
                )}
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !py-2.5 sm:inline-flex">
            <FileText size={16} />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-fg backdrop-blur md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 bg-bg/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.15 } }}
            transition={{ duration: 0.3 }}
          >
            <motion.nav
              aria-label="Mobile"
              className="container-page flex h-full flex-col justify-center pt-16"
              variants={menuList}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              {navSections.map((section, index) => (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(event) => goTo(event, section.id)}
                  variants={menuItem}
                  className={cn(
                    'flex items-baseline gap-4 border-b border-line py-4 text-4xl font-semibold tracking-tight',
                    active === section.id ? 'text-fg' : 'text-fg/80',
                  )}
                >
                  <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                  {section.label}
                </motion.a>
              ))}
              <motion.div variants={menuItem} className="mt-8 flex flex-wrap gap-3">
                <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <FileText size={16} />
                  View resume
                </a>
                <a href={profile.cv} download className="btn btn-secondary">
                  <Download size={16} />
                  Download PDF
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
