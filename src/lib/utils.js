/** Joins truthy class names. */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/** Maps any integer onto 0..length-1, wrapping in both directions. */
export function wrapIndex(index, length) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/** Projects of one category, or all of them for "all". */
export function filterProjects(projects, category) {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

/** A mailto: link that carries the contact form's content. */
export function buildMailto({ to, name, email, subject, message }) {
  const signature = [name, email && `(${email})`].filter(Boolean).join(' ');
  const body = signature ? `${message}\n\n— ${signature}` : message;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
