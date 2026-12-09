export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    blurb: 'What I write every day',
    items: ['PHP', 'JavaScript', 'TypeScript', 'C#', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Interfaces that feel fast',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'AJAX'],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'APIs and business logic',
    items: ['Symfony', 'API Platform', 'FrankenPHP', 'ASP.NET Core'],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    blurb: 'How the pieces fit together',
    items: ['REST APIs', 'Microservices', 'MVC', 'Multi-tenant', 'Monorepo', 'JWT'],
  },
  {
    id: 'data',
    title: 'Data & messaging',
    blurb: 'Storage, search and events',
    items: ['MySQL', 'SQL Server', 'Elasticsearch', 'RabbitMQ', 'MinIO'],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    blurb: 'Shipping and collaborating',
    items: ['Docker', 'Git', 'GitHub', 'GitLab', 'Trello'],
  },
];

export const marqueeItems = skillGroups.flatMap((group) => group.items);
