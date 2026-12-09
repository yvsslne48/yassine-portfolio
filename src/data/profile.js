export const profile = {
  name: 'Yassine Amrani',
  firstName: 'Yassine',
  lastName: 'Amrani',
  role: 'Full-stack developer',
  headline: 'Full-stack developer & final-year computer engineering student at EHEIM Oujda.',
  pitch:
    'I build web platforms with Symfony, API Platform, React and TypeScript — from a multi-tenant SaaS to event-driven microservices.',
  location: 'Morocco',
  school: 'EHEIM Oujda',
  photo: '/images/profile-1.jpg',
  cv: '/cv/AMRANI_Yassine_CV.pdf',
  availability: {
    label: 'Open to a PFE internship · Feb 2027',
    detail: '4–6 month end-of-studies internship in web development, starting February 2027.',
  },
  about: [
    "I'm a final-year computer engineering student at EHEIM Oujda, focused on full-stack web development with Symfony, API Platform, React and TypeScript.",
    'During my internship at Algolus Agency I worked on a multi-tenant SaaS platform for schools. In my end-of-year project I built the core service of a microservices e-learning platform with RabbitMQ, Elasticsearch and Docker.',
    "I'm autonomous, rigorous and used to working in a team with Git and code reviews. I'm now looking for a 4–6 month PFE internship starting in February 2027.",
  ],
  facts: [
    { id: 'location', label: 'Based in', value: 'Morocco', detail: 'Studying in Oujda' },
    { id: 'school', label: 'Studying', value: 'Computer engineering', detail: 'EHEIM Oujda · final year' },
    { id: 'focus', label: 'Focus', value: 'Full-stack web', detail: 'Symfony · API Platform · React · TypeScript' },
    { id: 'availability', label: 'Available from', value: 'February 2027', detail: 'PFE internship · 4–6 months' },
  ],
};

export const contact = {
  email: 'yassineamrani.dev@gmail.com',
  phone: '+212 7 62 76 28 46',
  phoneHref: 'tel:+212762762846',
  whatsapp: 'https://wa.me/212762762846?text=Hello%20Yassine%2C%20I%20saw%20your%20portfolio',
  linkedin: 'https://www.linkedin.com/in/yassine---amrani/',
  linkedinLabel: 'yassine amrani',
  github: 'https://github.com/yvsslne48',
  githubLabel: 'yvsslne48',
};

export const stats = [
  { value: 3, suffix: 'months', label: 'Full-stack internship on a SaaS platform' },
  { value: 6, label: 'Projects — professional, academic & personal' },
  { value: 20, suffix: '+', label: 'Technologies across my stack' },
];

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
