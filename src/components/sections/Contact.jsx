import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contact, profile } from '../../data/profile.js';
import { EMAILJS_ENDPOINT, emailJsBody } from '../../lib/contact.js';
import { EASE } from '../../lib/motion.js';
import { buildMailto, cn } from '../../lib/utils.js';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

const CHANNELS = [
  { id: 'phone', label: 'Phone', value: contact.phone, href: contact.phoneHref, icon: Phone },
  { id: 'whatsapp', label: 'WhatsApp', value: 'Send me a message', href: contact.whatsapp, icon: MessageCircle, external: true },
  { id: 'linkedin', label: 'LinkedIn', value: contact.linkedinLabel, href: contact.linkedin, icon: Linkedin, external: true },
  { id: 'github', label: 'GitHub', value: contact.githubLabel, href: contact.github, icon: Github, external: true },
];

const FIELD =
  'mt-2 w-full rounded-2xl border border-line bg-surface-2/60 px-4 py-3 text-fg placeholder:text-subtle transition duration-300 focus:border-accent/60 focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15 disabled:opacity-60';

const statusMotion = {
  initial: { opacity: 0, y: 10, height: 0 },
  animate: { opacity: 1, y: 0, height: 'auto' },
  exit: { opacity: 0, y: -6, height: 0 },
  transition: { duration: 0.35, ease: EASE },
};

function IconTile({ icon: Icon }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2 text-accent transition duration-500 ease-out-expo group-hover:-rotate-6">
      <Icon size={19} />
    </span>
  );
}

function EmailRow() {
  const [copyState, setCopyState] = useState('idle');
  const resetTimer = useRef(null);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState('idle'), 2200);
  };

  return (
    <div className="card group flex items-center gap-4 p-3 pr-3 transition-colors hover:border-accent/40 sm:p-4">
      <IconTile icon={Mail} />
      <a href={`mailto:${contact.email}`} className="min-w-0 flex-1">
        <span className="eyebrow block !text-[10px]">Email</span>
        <span className="block truncate font-medium">{contact.email}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className={cn(
          'flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors',
          copyState === 'copied' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-muted hover:text-fg',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copyState}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-1.5"
          >
            {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
            {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy'}
          </motion.span>
        </AnimatePresence>
      </button>
      <span aria-live="polite" className="sr-only">
        {copyState === 'copied' ? 'Email address copied to the clipboard' : ''}
      </span>
    </div>
  );
}

function ChannelLink({ channel }) {
  const { label, value, href, icon, external } = channel;
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="card group flex h-full items-center gap-4 p-3 transition-colors hover:border-accent/40 sm:p-4"
    >
      <IconTile icon={icon} />
      <span className="min-w-0 flex-1">
        <span className="eyebrow block !text-[10px]">{label}</span>
        <span className="block truncate font-medium">{value}</span>
      </span>
      <ArrowUpRight
        size={18}
        className="shrink-0 text-subtle transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </a>
  );
}

function Field({ label, name, as: Tag = 'input', className, ...props }) {
  const id = `contact-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Tag id={id} name={name} required className={cn(FIELD, Tag === 'textarea' && 'min-h-[9rem] resize-y')} {...props} />
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');
  const resetTimer = useRef(null);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    clearTimeout(resetTimer.current);
    setStatus('loading');
    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emailJsBody(form, contact.email)),
      });
      if (!response.ok) throw new Error(`EmailJS answered ${response.status}`);
      setStatus('success');
      setForm(EMPTY_FORM);
      resetTimer.current = setTimeout(() => setStatus('idle'), 6000);
    } catch {
      // Keep what the visitor typed: the fallback link below reuses it.
      setStatus('error');
    }
  };

  const loading = status === 'loading';
  const mailto = buildMailto({ to: contact.email, ...form, subject: form.subject || 'Hello from your portfolio' });

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={update} disabled={loading} />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={update}
          disabled={loading}
        />
      </div>
      <Field
        className="mt-5"
        label="Subject"
        name="subject"
        placeholder="PFE internship, project, question…"
        value={form.subject}
        onChange={update}
        disabled={loading}
      />
      <Field
        className="mt-5"
        label="Message"
        name="message"
        as="textarea"
        rows={6}
        placeholder="Tell me about your team and what you're building."
        value={form.message}
        onChange={update}
        disabled={loading}
      />

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-subtle">All fields are required.</p>
        <button type="submit" disabled={loading} className="btn btn-primary group min-w-[11rem] disabled:cursor-wait disabled:opacity-80">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={loading ? 'loading' : 'idle'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} className="transition-transform duration-300 group-hover:-rotate-12" />}
              {loading ? 'Sending…' : 'Send message'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <div aria-live="polite">
        <AnimatePresence initial={false}>
          {status === 'success' && (
            <motion.div key="success" {...statusMotion} className="overflow-hidden">
              <p className="mt-6 flex gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4 text-sm text-fg">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                Thanks, your message is on its way. I'll get back to you soon.
              </p>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div key="error" {...statusMotion} className="overflow-hidden">
              <div className="mt-6 flex gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-fg">
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
                <p>
                  Your message couldn't be sent from here.{' '}
                  <a href={mailto} className="font-medium text-accent underline underline-offset-4">
                    Open it in your email app
                  </a>{' '}
                  (your text is kept) or write to {contact.email}.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative isolate py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-[28rem] max-w-5xl rounded-full bg-accent/[0.07] blur-[110px]"
      />
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title={
            <>
              Let's build something <em>together</em>.
            </>
          }
          description={`I'm looking for a ${profile.availability.detail} If your team builds with Symfony, API Platform or React, I'd love to talk.`}
        />
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Stagger as="ul" delay={0.1} className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <StaggerItem as="li" className="sm:col-span-2 lg:col-span-1">
              <EmailRow />
            </StaggerItem>
            {CHANNELS.map((channel) => (
              <StaggerItem as="li" key={channel.id}>
                <ChannelLink channel={channel} />
              </StaggerItem>
            ))}
            <StaggerItem as="li" className="flex items-center gap-2 px-1 pt-2 text-sm text-muted sm:col-span-2 lg:col-span-1">
              <MapPin size={16} className="text-accent" />
              Based in {profile.location} · {profile.school}
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
