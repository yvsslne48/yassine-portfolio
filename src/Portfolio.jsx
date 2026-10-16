import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Moon, Sun, ExternalLink, ChevronLeft, ChevronRight, Download, Eye, MessageCircle, FileText, Award, GraduationCap, Briefcase, Code2, Globe } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ loading: false, success: false, error: false });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const skills = {
    frontend: [
      { name: 'HTML', levelText: 'Intermediate', levelValue: 90 },
      { name: 'CSS', levelText: 'Intermediate', levelValue: 85 },
      { name: 'JavaScript', levelText: 'Intermediate', levelValue: 70 },
      { name: 'React', levelText: 'Intermediate', levelValue: 50 },
      { name: 'Tailwind CSS', levelText: 'Intermediate', levelValue: 70 },
      { name: 'Bootstrap', levelText: 'Intermediate', levelValue: 70 },
      // { name: 'Angular', levelText: 'Beginner', levelValue: 40 }
    ],
    backend: [
      { name: 'PHP (Symfony)', levelText: 'Intermediate', levelValue: 80 },
      { name: 'C# (.NET)', levelText: 'Intermediate', levelValue: 75 }
    ],
    databases: [
      { name: 'MySQL', levelText: 'Intermediate', levelValue: 85 },
      { name: 'PostgreSQL', levelText: 'Beginner', levelValue: 60 }
    ],
    tools: [
      { name: 'Git/GitHub', levelText: 'Intermediate', levelValue: 90 },
      { name: 'Docker', levelText: 'Intermediate', levelValue: 75 },
      { name: 'Linux', levelText: 'Intermediate', levelValue: 70 },
      { name: 'Jira', levelText: 'Intermediate', levelValue: 80 }
    ]
  };

  const projects = [
    
    {
      title: 'EHEI ChatHub',
      subtitle: 'Academic Communication Platform',
      type: 'Academic Project (2024–2025)',
      description: 'EHEI ChatHub is a full-stack web application designed to centralize internal communication between students and teachers, improving communication efficiency and reducing response time within the academic environment.',
      features: [
        'User authentication and role management',
        'Internal messaging system',
        'Conferences and announcements',
        'Notification system',
        'Admin dashboard',
        'MySQL database modeling',
        'AJAX-based dynamic interactions',
        'Tailwind CSS responsive UI'
      ],
      technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL', 'AJAX'],
      github: 'https://github.com/Loqmanmk/chatapp.git',
      images: ['images/chat-app1.png', 'images/chat-app2.png', 'images/chat-app3.png'],
      imageLabels: [
        'Authentication Interface',
        'Conference Page',
        'Create New User',
      ],
    },
    {
      title: 'Real-Time Messaging Application',
      subtitle: 'Desktop ↔ Android Communication',
      type: 'Personal Project',
      description: 'A real-time messaging system enabling seamless communication between desktop and Android mobile applications using advanced socket programming.',
      features: [
        'Real-time bidirectional messaging',
        'Desktop ↔ Mobile communication',
        'Image & file sharing capabilities',
        'Audio & video call architecture',
        'Online users detection',
        'Robust client-server architecture'
      ],
      technologies: ['Java', 'Android', 'TCP/IP', 'Socket Programming'],
      github: 'https://github.com/yvsslne48/SOCKET_ANDROID',
      images: ['images/desktop-screenshot.png', 'images/mobile-screenshot.jpg', 'images/messaging-screenshot-desk.png'],
      imageLabels: [
        'Desktop Interface',
        'Mobile Login Interface',
        'chat conversation'
      ]
    },
    {
  title: 'LearnWithLoutchee',
  subtitle: 'Exam Revision Platform',
  type: 'Personal Project — In Progress',
  description: 'LearnWithLoutchee is an interactive exam revision platform built for GI4 students at EHEI Oujda (2025–2026). It transforms real course content and past exams into structured lessons, quizzes, flashcards and practice exams — covering Symfony, Spring Boot, .NET/ASP.NET Core and Artificial Intelligence (Machine Learning).\n\nBuilt using vibe coding — an AI-assisted development approach where the architecture, features and logic were entirely designed and directed by me, with Claude (Anthropic) generating the code.',
  features: [
    '4 courses — 26+ modules with lessons, code examples, quizzes and exams',
    'Multiple exam modes: QCM (auto-corrected), real past exam questions, and PDF viewer for official subjects',
    '226 interactive flashcards organized by module with shuffle and "know it / review" tracking',
    'AI module covering KNN, SVM, K-Means, DBSCAN and Logistic Regression (Prof. Mouhib Imad)',
    '.NET module with S1/S2 semester layout, A4 fiche PDF viewer and UML real exam image',
    'Custom syntax-highlighting tokenizer written in pure JS (no Prism dependency)',
    'Progress, scores and theme persistence via Zustand'
  ],
  technologies: ['React', 'Vite', 'React Router', 'Zustand', 'Framer Motion', 'Tailwind CSS', 'Lucide React'],
  live: 'https://brain-lift.vercel.app/',
  github: 'null',
  images: [
      'images/HomePage.png',
      'images/learnhub-2.png',
      'images/learnhub-3.png',
      // 'images/ExamPart.png',
      'images/Flashcards.png'
    ],
  imageLabels: [
    'Home Page',
    'All Modules Interface',
    'Symfony Exam ',
    // 'Exam Practice Interface',
    'Flashcards Interface'
  ]
},
    {
      title: 'Elite Birds Store',
      subtitle: 'Bird Management Website',
      type: 'Personal Project',
      description: 'Elite Birds is a web application focused on managing and presenting bird-related data in a structured and user-friendly way. Demonstrates ability to design clean interfaces and handle dynamic data presentation within a full-stack environment.',
      features: [
        'Bird listing and categorization',
        'Structured data display for each bird',
        'Interactive UI for browsing content',
        'Clean and responsive interface',
        'Data-driven architecture'
      ],
      technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
      live: 'https://elite-birds.vercel.app',
      github: null,
      images: ['images/first.png', 'images/home-pc.png', 'images/boutique.png', 'images/contact.png'],
      imageLabels: [
        'Loading Page',
        'Home Interface',
        'Store Boutique',
        'Contact Interface'
      ]
    },
    {
      title: 'SkillUp Platform',
      subtitle: 'E-Learning Platform — Microservices Architecture',
      type: 'Academic Project — PFA (2025–2026)',
      description: 'SkillUp is a full-stack e-learning platform inspired by Udemy, built with a microservices architecture. Responsible for the Course Service — featuring complete CRUD, ML-powered recommendations via Recombee, view tracking, JWT inter-service auth (.NET → Symfony), and Factory & Observer design patterns.',
      features: [
        'Microservices architecture (Symfony 7.4 + API Platform 4)',
        'ML-powered course recommendations via Recombee',
        'JWT / RSA inter-service authentication',
        'Admin dashboard — user & course validation management',
        'Teacher workspace — course creation & student tracking',
        'Student dashboard — progress tracking & certificates',
        'Docker containerization & Scrum/Jira workflow',
        'FrankenPHP + MySQL backend'
      ],
      technologies: ['Symfony 7.4', 'API Platform 4', 'Recombee ML', 'Docker', 'JWT / RSA', 'FrankenPHP', 'MySQL', 'Scrum/Jira'],
      live: 'https://skill-up-f.vercel.app',
      github: null,
      images: [
        'images/skillup-register.png',
        'images/skillup-admin.png',
        'images/skillup-teacher.png',
        'images/skillup-student.png'
      ],
      imageLabels: [
        
        'Authentication Interface',
        'Admin Dashboard',
        'Teacher Workspace',
        'Student Dashboard'
      ]
    },
//ALGOLUS PROJECT
    {
      title: 'Algolus ERP — AlgoAcademy',
      subtitle: 'Multi-Tenant SaaS for School Management',
      type: 'Internship — Algolus Agency (Jul–Sep 2026)',
      description: 'AlgoAcademy is a multi-tenant SaaS platform that lets several schools run on the same application while keeping their data fully isolated. Built full stack in a monorepo (Symfony API + React app): student, teacher, level, subject and room management, granular role-based permissions, asynchronous Excel/CSV student import, and JWT authentication with session revocation.',
      features: [
        'Multi-tenant architecture — one shared database, strict per-school data isolation',
        'Super admin console — school (tenant) creation, suspension & monitoring',
        'Student management — guardians, documents, archiving & status lifecycle',
        'Asynchronous Excel/CSV import with row validation & duplicate detection (Symfony Messenger)',
        'Granular roles & permissions with Symfony Voters, scoped per school center',
        'JWT authentication with session revocation, password reset & login rate limiting',
        'Referential data — academic years, levels, subjects, rooms & school settings',
        'Docker Compose environment, GitHub Actions CI & code reviews'
      ],
      technologies: ['Symfony 7.4', 'API Platform 4', 'PHP 8.3', 'React 19', 'TypeScript', 'MySQL 8.4', 'JWT', 'Docker', 'GitHub Actions'],
      live: null,
      github: null,
      images: [
        'images/algolus-login.png',
        'images/algolus-dashboard.png',
        'images/import-student.png',
        'images/algolus-apprenant.png'
      ],
      imageLabels: [
        'Authentication Interface',
        'School tenant Dashboard',
        'Student Management & Import',
        'lists of learners'
      ]
    },
  ];

  const certifications = [
    { title: 'Git Fundamentals', issuer: 'Coursera', date: 'Dec 28, 2025' }
  ];

  const languages = [
    { name: 'Arabic', nameAr: 'العربية', level: 'Native', proficiency: 100, details: 'Native Speaker' },
    { name: 'French', nameAr: 'الفرنسية', level: 'Intermediate', proficiency: 70, details: 'Read, Write, Speak' },
    { name: 'English', nameAr: 'الإنجليزية', level: 'Intermediate', proficiency: 75, details: 'ALC Certificate (American Language Center)' }
  ];

  // CV timeline data
  const cvExperience = [
    {
      period: 'Jul – Aug 2026',
      title: 'PFA Internship',
      org: 'SkillUp Platform',
      desc: 'Built microservices e-learning platform — Course Service (CRUD, ML recommendations, JWT auth, Docker)',
      type: 'work',
      tags: ['Symfony', 'Docker', 'Recombee', 'JWT']
    }
  ];

  const cvEducation = [
    {
      period: '2024 – 2027',
      title: 'Cycle Ingénieur — Génie Informatique',
      org: 'EHEI Oujda',
      desc: 'Engineering cycle in Computer Science (in progress)',
      type: 'edu'
    },
    {
      period: '2023 – 2024',
      title: 'Classes Préparatoires Intégrées (CPI)',
      org: 'EHEI Oujda',
      desc: 'Preparatory cycle for engineering schools',
      type: 'edu'
    },
    {
      period: '2023',
      title: 'Bac Sciences Physiques',
      org: 'Lycée John Jack Russo',
      desc: 'Scientific baccalaureate with distinction',
      type: 'edu'
    }
  ];

  const cvSkillsHighlight = [
    { label: 'Backend', items: 'Symfony 7.4, API Platform, ASP.NET' },
    { label: 'Frontend', items: 'React, Tailwind CSS, JavaScript' },
    { label: 'DevOps', items: 'Docker, Git, Linux' },
    { label: 'Database', items: 'MySQL, PostgreSQL' },
    { label: 'Mobile', items: 'Android / Java, Kotlin' },
    { label: 'Methods', items: 'Scrum, Microservices, REST' }
  ];

  const nextImage = () => setActiveImageIndex((prev) => (prev + 1) % projects[activeProjectIndex].images.length);
  const prevImage = () => setActiveImageIndex((prev) => (prev - 1 + projects[activeProjectIndex].images.length) % projects[activeProjectIndex].images.length);
  const nextProjectItem = () => { setActiveProjectIndex((prev) => (prev + 1) % projects.length); setActiveImageIndex(0); };
  const prevProjectItem = () => { setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length); setActiveImageIndex(0); };

  const currentProject = projects[activeProjectIndex];

  const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: false, error: false });
    const serviceID = 'service_abc123';
    const templateID = 'template_g8e66zs';
    const publicKey = 'z915xx7m8MZPI0pjl';
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceID, template_id: templateID, user_id: publicKey,
          template_params: { ...formData, to_email: 'yassineamrani.dev@gmail.com' }
        })
      });
      if (response.ok) {
        setFormStatus({ loading: false, success: true, error: false });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus({ loading: false, success: false, error: false }), 5000);
      } else throw new Error('Failed');
    } catch {
      setFormStatus({ loading: false, success: false, error: true });
      setTimeout(() => setFormStatus({ loading: false, success: false, error: false }), 5000);
    }
  };

  const dm = darkMode;
  const skillBadge = (level) => level === 'Advanced'
    ? 'bg-emerald-500/15 text-emerald-400'
    : level === 'Intermediate'
      ? 'bg-blue-500/15 text-blue-400'
      : 'bg-orange-500/15 text-orange-400';

  return (
    <div className={`min-h-screen transition-all duration-500 ${dm ? 'bg-zinc-950 text-zinc-100' : 'bg-stone-50 text-stone-950'}`}>

      {/* ── Navigation ── */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl transition-all duration-300 ${dm ? 'bg-zinc-950/80 border-zinc-800' : 'bg-stone-50/80 border-stone-200'} border-b`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-6 flex justify-between items-center">
          <a href="#home" className="text-2xl font-light tracking-tight hover:opacity-70 transition-opacity">YA</a>
          <div className="flex items-center gap-8">
            {['about', 'skills', 'projects', 'contact'].map(s => (
              <a key={s} href={`#${s}`} className="text-sm tracking-wide hover:opacity-70 transition-opacity hidden md:block capitalize">{s === 'cv' ? 'CV' : s.charAt(0).toUpperCase() + s.slice(1)}</a>
            ))}
            <button onClick={() => setDarkMode(!dm)} className={`p-2 rounded-full transition-all ${dm ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-200 hover:bg-stone-300'}`} aria-label="Toggle theme">
              {dm ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 md:px-10 lg:px-12 pt-20">
        <div className="max-w-7xl w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-light tracking-tighter leading-none">
                  Yassine<br />
                  <span className={dm ? 'text-emerald-400' : 'text-emerald-600'}>Amrani</span>
                </h1>
                <p className={`text-xl md:text-2xl font-light ${dm ? 'text-zinc-400' : 'text-stone-600'}`}>
                  Engineering Student | Software Developer
                </p>
              </div>
              <div className={`h-px w-32 ${dm ? 'bg-zinc-700' : 'bg-stone-300'}`}></div>
              <p className={`text-lg leading-relaxed max-w-xl ${dm ? 'text-zinc-300' : 'text-stone-700'}`}>
                Specializing in backend development with Symfony, building scalable and secure applications using modern microservices architectures.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#contact" className={`px-8 py-3 ${dm ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-emerald-600 hover:bg-emerald-700'} text-white transition-colors rounded-full`}>
                  Get in touch
                </a>
                <a href="#projects" className={`px-8 py-3 border ${dm ? 'border-zinc-700 hover:border-zinc-600' : 'border-stone-300 hover:border-stone-400'} transition-colors rounded-full`}>
                  View work
                </a>
                <a href="/cv/AMRANI_Yassine_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-8 py-3 border ${darkMode
                    ? 'border-emerald-500 hover:bg-emerald-500/10 text-emerald-400': 'border-emerald-600 hover:bg-emerald-600/10 text-emerald-700'} transition-colors rounded-full flex items-center gap-2`}
                        >
                      <Eye size={18} />
                          View CV
                </a>
              </div>
            </div>
            <div className="relative">
              <div className={`absolute inset-0 blur-3xl opacity-50 ${dm ? 'bg-gradient-to-br from-emerald-500/20 to-blue-500/20' : 'bg-gradient-to-br from-emerald-300/30 to-blue-300/30'}`}></div>
              <div className={`relative aspect-square rounded-3xl overflow-hidden ${dm ? 'bg-zinc-900 border-zinc-800' : 'bg-stone-200 border-stone-300'} border`}>
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-emerald-500 shadow-xl transition-transform duration-300 ease-out md:hover:scale-105 md:hover:shadow-emerald-500/40">
                    <img src="/images/profile-1.jpg" alt="Yassine Amrani" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className={`py-32 px-6 md:px-10 lg:px-12 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-16">
            <div className="md:col-span-2">
              <h2 className={`text-5xl md:text-6xl font-light tracking-tight ${dm ? 'text-zinc-400' : 'text-stone-400'}`}>About</h2>
            </div>
            <div className="md:col-span-3 space-y-6">
              <p className={`text-xl leading-relaxed ${dm ? 'text-zinc-300' : 'text-stone-700'}`}>
                I am an engineering student at <span className={dm ? 'text-emerald-400' : 'text-emerald-600'}>EHEI Oujda</span> specializing in software development.
              </p>
              <p className={`text-xl leading-relaxed ${dm ? 'text-zinc-300' : 'text-stone-700'}`}>
                I enjoy working with backend technologies such as Symfony and .NET. My goal is to build scalable and secure applications using modern architectures and real-world engineering practices.
              </p>
              <div className={`h-px w-full ${dm ? 'bg-zinc-800' : 'bg-stone-300'} my-8`}></div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className={`text-sm uppercase tracking-wider mb-2 ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>Education</h3>
                  <p className="text-lg">EHEI Oujda</p>
                  <p className={dm ? 'text-zinc-400' : 'text-stone-600'}>Engineering Student</p>
                </div>
                <div>
                  <h3 className={`text-sm uppercase tracking-wider mb-2 ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>Focus</h3>
                  <p className="text-lg">Software Developer</p>
                  <p className={dm ? 'text-zinc-400' : 'text-stone-600'}>Full Stack</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className={`py-32 px-6 md:px-10 lg:px-12 ${dm ? 'bg-zinc-900' : 'bg-stone-100'} transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-5xl md:text-6xl font-light tracking-tight mb-20 ${dm ? 'text-zinc-400' : 'text-stone-400'}`}>Skills</h2>
          <div className="grid md:grid-cols-2 gap-16">
            {[
              { label: 'Frontend', color: dm ? 'text-emerald-400' : 'text-emerald-600', data: skills.frontend },
              { label: 'Backend', color: dm ? 'text-blue-400' : 'text-blue-600', data: skills.backend },
              { label: 'Databases', color: dm ? 'text-purple-400' : 'text-purple-600', data: skills.databases },
              { label: 'Tools & DevOps', color: dm ? 'text-orange-400' : 'text-orange-600', data: skills.tools }
            ].map(({ label, color, data }) => (
              <div key={label} className="space-y-6">
                <h3 className={`text-2xl font-light mb-8 ${color}`}>{label}</h3>
                {data.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-zinc-800/40">
                    <span className="text-lg">{skill.name}</span>
                    <span className={`text-sm px-3 py-1 rounded-full ${skillBadge(skill.levelText)}`}>{skill.levelText}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className={`py-32 px-6 md:px-10 lg:px-12 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-20">
            <h2 className={`text-5xl md:text-6xl font-light tracking-tight ${dm ? 'text-zinc-400' : 'text-stone-400'}`}>Projects</h2>
            <div className="flex items-center gap-4">
              <button onClick={prevProjectItem} className={`p-3 rounded-full transition-colors ${dm ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-200 hover:bg-stone-300'}`} aria-label="Previous project"><ChevronLeft size={20} /></button>
              <span className={`text-sm ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>{activeProjectIndex + 1} / {projects.length}</span>
              <button onClick={nextProjectItem} className={`p-3 rounded-full transition-colors ${dm ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-200 hover:bg-stone-300'}`} aria-label="Next project"><ChevronRight size={20} /></button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image Carousel */}
            <div className="relative">
              <div className={`relative rounded-2xl overflow-hidden border ${dm ? 'bg-zinc-900 border-zinc-800' : 'bg-stone-200 border-stone-300'}`}>
                <img src={currentProject.images[activeImageIndex]} alt={`${currentProject.title} screenshot ${activeImageIndex + 1}`} className="w-full h-full " />
                {/* Image label for SkillUp */}
                {currentProject.imageLabels && (
                  <div className="absolute bottom-3 left-3">
                    <span className={`text-xs px-3 py-1 rounded-full backdrop-blur-sm ${dm ? 'bg-zinc-950/80 text-zinc-300 border border-zinc-700' : 'bg-white/80 text-stone-700 border border-stone-200'}`}>
                      {currentProject.imageLabels[activeImageIndex]}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex justify-center gap-4 mt-6">
                <button onClick={prevImage} className={`p-3 rounded-full transition-colors ${dm ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-200 hover:bg-stone-300'}`} aria-label="Previous image"><ChevronLeft size={20} /></button>
                <div className="flex items-center gap-2">
                  {currentProject.images.map((_, idx) => (
                    <button key={idx} onClick={() => setActiveImageIndex(idx)}
                      className={`h-2 rounded-full transition-all ${activeImageIndex === idx ? `w-8 ${dm ? 'bg-emerald-500' : 'bg-emerald-600'}` : `w-2 ${dm ? 'bg-zinc-700' : 'bg-stone-300'}`}`}
                      aria-label={`Go to image ${idx + 1}`} />
                  ))}
                </div>
                <button onClick={nextImage} className={`p-3 rounded-full transition-colors ${dm ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-200 hover:bg-stone-300'}`} aria-label="Next image"><ChevronRight size={20} /></button>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-6">
              {currentProject.type && (
                <div className={`inline-block px-4 py-2 rounded-full text-sm ${dm ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-blue-600/20 text-blue-700 border border-blue-600/30'}`}>
                  {currentProject.type}
                </div>
              )}
              <div>
                <h3 className="text-3xl font-light mb-2">{currentProject.title}</h3>
                <p className={`text-lg ${dm ? 'text-emerald-400' : 'text-emerald-600'}`}>{currentProject.subtitle}</p>
              </div>
              <p className={`text-lg leading-relaxed ${dm ? 'text-zinc-300' : 'text-stone-700'}`}>{currentProject.description}</p>
              <div>
                <h4 className={`text-sm uppercase tracking-wider mb-4 ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>Key Features</h4>
                <ul className="space-y-2">
                  {currentProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${dm ? 'bg-emerald-500' : 'bg-emerald-600'}`}></span>
                      <span className={dm ? 'text-zinc-300' : 'text-stone-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className={`text-sm uppercase tracking-wider mb-4 ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {currentProject.technologies.map((tech, idx) => (
                    <span key={idx} className={`px-4 py-2 rounded-full text-sm ${dm ? 'bg-zinc-800 text-zinc-300' : 'bg-stone-200 text-stone-700'}`}>{tech}</span>
                  ))}
                </div>
              </div>
              {currentProject.live ? (
                <a href={currentProject.live} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-colors text-white ${dm ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                  <ExternalLink size={18} /> Live Demo
                </a>
              ) : currentProject.github && (
                <a href={currentProject.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-colors text-white ${dm ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                  <Github size={18} /> View on GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CV Section ── */}


      {/* ── Certifications ── */}
      <section
        id="certifications"
        className={`py-32 px-6 md:px-10 lg:px-12
 ${darkMode ? 'bg-zinc-900' : 'bg-stone-100'} transition-all duration-1000 ${isVisible.certifications ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-5xl md:text-6xl font-light tracking-tight mb-20 ${darkMode ? 'text-zinc-400' : 'text-stone-400'}`}>
            Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl border transition-transform duration-300 hover:scale-105 ${darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-stone-300'}`}
              >
                <div className={`text-3xl mb-4 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>🏆</div>
                <h3 className="text-xl font-light mb-2">{cert.title}</h3>
                <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>{cert.issuer}</p>
                <p className={`text-sm mt-2 ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Languages ── */}
      <section
        id="languages"
        className={`py-32 px-6 transition-all duration-1000 ${isVisible.languages ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-5xl md:text-6xl font-light tracking-tight mb-20 ${darkMode ? 'text-zinc-400' : 'text-stone-400'}`}>
            Languages
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {languages.map((lang, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl border transition-transform duration-300 hover:scale-105 ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-stone-300'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-light mb-1">{lang.name}</h3>
                    <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>{lang.nameAr}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${lang.level === 'Native'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : lang.proficiency >= 75
                      ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                      : 'bg-orange-500/15 text-orange-400 border border-orange-500/30'
                    }`}>
                    {lang.level}
                  </span>
                </div>
                <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>{lang.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── Contact ── */}
      <section
        id="contact"
        className={`py-32 px-6 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-5xl md:text-6xl font-light tracking-tight mb-8 ${darkMode ? 'text-zinc-400' : 'text-stone-400'} text-center`}>
            Let's Connect
          </h2>
          <p className={`text-xl leading-relaxed mb-16 ${darkMode ? 'text-zinc-300' : 'text-stone-700'} text-center max-w-2xl mx-auto`}>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          {/* Contact Form */}

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto mb-16">
            <form onSubmit={handleSubmit} className={`p-8 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-stone-300'}`}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    disabled={formStatus.loading}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors ${darkMode
                      ? 'bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-emerald-500'
                      : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                      } outline-none disabled:opacity-50`}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    disabled={formStatus.loading}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors ${darkMode
                      ? 'bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-emerald-500'
                      : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                      } outline-none disabled:opacity-50`}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className={`block text-sm mb-2 ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleFormChange}
                  required
                  disabled={formStatus.loading}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${darkMode
                    ? 'bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-emerald-500'
                    : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                    } outline-none disabled:opacity-50`}
                  placeholder="Project inquiry, collaboration, etc."
                />
              </div>

              <div className="mb-6">
                <label className={`block text-sm mb-2 ${darkMode ? 'text-zinc-400' : 'text-stone-600'}`}>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  disabled={formStatus.loading}
                  rows="6"
                  className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none ${darkMode
                    ? 'bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-emerald-500'
                    : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                    } outline-none disabled:opacity-50`}
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              {/* Status Messages */}
              {formStatus.success && (
                <div className="mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {formStatus.error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                  ✗ Failed to send message. Please try again or contact me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={formStatus.loading}
                className={`w-full px-8 py-4 rounded-lg transition-colors text-white font-medium ${darkMode
                  ? 'bg-emerald-500 hover:bg-emerald-600'
                  : 'bg-emerald-600 hover:bg-emerald-700'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {formStatus.loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h3 className={`text-2xl font-light mb-6 ${darkMode ? 'text-zinc-300' : 'text-stone-700'}`}>
                Or reach me directly
              </h3>
            </div>

            <div className="space-y-6">
              <a
                href="mailto:yassineamrani.dev@gmail.com"
                className={`flex items-center gap-4 p-6 rounded-2xl border transition-all group ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-emerald-500' : 'bg-white border-stone-300 hover:border-emerald-600'}`}
              >
                <div className={`p-3 rounded-full transition-colors ${darkMode ? 'bg-zinc-800 group-hover:bg-emerald-500' : 'bg-stone-200 group-hover:bg-emerald-600'}`}>
                  <Mail size={24} className="group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>Email</p>
                  <p className="text-lg">yassineamrani.dev@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+212762762846"
                className={`flex items-center gap-4 p-6 rounded-2xl border transition-all group ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-blue-500' : 'bg-white border-stone-300 hover:border-blue-600'}`}
              >
                <div className={`p-3 rounded-full transition-colors ${darkMode ? 'bg-zinc-800 group-hover:bg-blue-500' : 'bg-stone-200 group-hover:bg-blue-600'}`}>
                  <Phone size={24} className="group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>Phone</p>
                  <p className="text-lg">+212 762 762 846</p>
                </div>
              </a>

              <a
                href="https://github.com/yvsslne48"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-6 rounded-2xl border transition-all group ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-purple-500' : 'bg-white border-stone-300 hover:border-purple-600'}`}
              >
                <div className={`p-3 rounded-full transition-colors ${darkMode ? 'bg-zinc-800 group-hover:bg-purple-500' : 'bg-stone-200 group-hover:bg-purple-600'}`}>
                  <Github size={24} className="group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>GitHub</p>
                  <p className="text-lg">yvsslne48</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/yassine---amrani/"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-6 rounded-2xl border transition-all group ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-orange-500' : 'bg-white border-stone-300 hover:border-orange-600'}`}
              >
                <div className={`p-3 rounded-full transition-colors ${darkMode ? 'bg-zinc-800 group-hover:bg-orange-500' : 'bg-stone-200 group-hover:bg-orange-600'}`}>
                  <Linkedin size={24} className="group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>LinkedIn</p>
                  <p className="text-lg">yassine---amrani</p>
                </div>
              </a>
              <a
                href="https://wa.me/212762762846?text=Hello%20Yassine%2C%20I%20saw%20your%20portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-6 rounded-2xl border transition-all group ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-emerald-500' : 'bg-white border-stone-300 hover:border-emerald-600'}`}
              >
                {/* Icon */}
                <div className={`p-3 rounded-full transition-colors ${darkMode ? 'bg-zinc-800 group-hover:bg-emerald-500' : 'bg-stone-200 group-hover:bg-emerald-600'}`}>
                  <MessageCircle size={24} className="group-hover:text-white transition-colors" />
                </div>
                {/* Text */}
                <div>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-stone-500'}`}>WhatsApp</p>
                  <p className="text-lg">Contact me on WhatsApp</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* ── Footer ── */}
      <footer className={`py-12 px-6 md:px-10 lg:px-12 border-t ${dm ? 'border-zinc-800' : 'border-stone-300'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 flex-wrap">
          <p className={`text-sm ${dm ? 'text-zinc-500' : 'text-stone-500'}`}>© 2026 Yassine Amrani. All rights reserved.</p>
          <div className="flex gap-6">
            {[
              { href: 'https://github.com/yvsslne48', icon: <Github size={20} /> },
              { href: 'https://www.linkedin.com/in/yassine---amrani/', icon: <Linkedin size={20} /> },
              { href: 'https://wa.me/212762762846', icon: <MessageCircle size={20} /> },
              { href: 'mailto:yassineamrani.dev@gmail.com', icon: <Mail size={20} /> }
            ].map(({ href, icon }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={`transition-colors ${dm ? 'text-zinc-500 hover:text-zinc-300' : 'text-stone-500 hover:text-stone-700'}`}>{icon}</a>
            ))}
          </div>
          <div className="flex gap-3">
            <a href="/cv/AMRANI_Yassine_CV.pdf" target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${dm ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700' : 'bg-stone-200 text-stone-700 hover:bg-stone-300 border border-stone-300'}`}>
              <Eye size={14} /> View CV
            </a>
            <a href="/cv/AMRANI_Yassine_CV.pdf" download
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${dm ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30' : 'bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/20 border border-emerald-600/30'}`}>
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;