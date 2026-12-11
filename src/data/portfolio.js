/**
 * Central portfolio content file.
 * Edit text, projects, skills, certifications, and links here without touching components.
 *
 * Clearly marked TODOs indicate optional assets or details you can add later
 * (screenshots, live demo URLs, certification dates/links, and resume PDF).
 */

export const siteData = {
  brand: {
    name: 'Matthew Rimar Martus',
    fullName: 'Matthew Rimar Martus',
    location: 'Cebu City, Philippines',
    university: 'Cebu Institute of Technology – University',
    program: 'Fourth-year BS Information Technology',
  },

  navLinks: [
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'certifications', label: 'Credentials', href: '#certifications' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  hero: {
    heading: 'Matthew Martus.',
    status: 'Open to internships and freelance work',
    // Hero flashcards: every answer is a fact already stated elsewhere in this file
    flashcards: [
      { q: 'What does Matthew design in, and build with?', a: 'Figma for the screens, React and Django for the build.' },
      { q: 'What role did he play on MentalEase?', a: 'Scrum Master: sprint planning, Agile, task coordination.' },
      { q: 'Where does he study?', a: 'Cebu Institute of Technology – University. BSIT, graduating June 2027.' },
      { q: 'Is he available?', a: 'Yes. Open to internships and freelance work. Email is fastest.' },
    ],
    subtitle:
      'Fourth-year BS Information Technology student at Cebu Institute of Technology – University. I ship web apps and Discord bots across the stack, and I lead teams as a Scrum Master and Project Manager.',
    // TODO: Add 2–3 true, verifiable proof points as { label, value } entries.
    highlights: [],
    primaryCta: {
      label: 'View projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in touch',
      href: '#contact',
    },
    resumeUrl: '/Matthew-Martus-Resume.pdf',
  },

  about: {
    photo: { src: '/images/matthew.png', alt: 'Portrait of Matthew Martus in a navy suit and tie' },
    // TODO(copy): Heading is generic. Options built only from facts on this site:
    //   'IT student in Cebu building web apps and Discord bots'
    //   'Web apps, Discord bots, and the sprints behind them'
    heading: 'I design it, build it, and run the sprint.',
    paragraphs: [
      'I am a fourth-year BS Information Technology student at Cebu Institute of Technology – University in Cebu City. I design interfaces in Figma and build them in React and Django, from Memora\'s flashcard study flow to the Figma screens for Klase.',
      'On team projects I take the coordination roles: Scrum Master on MentalEase, Project Manager on Japlearn 2.0, and Documentation Lead on Klase. Outside coursework, I run Minecraft servers and tinker with developer tooling.',
    ],
    focusItems: [
      {
        label: 'Open to internships',
        value: 'UI/UX Design, Project Management, Software Developer',
      },
      {
        label: 'Expected graduation',
        value: 'June 2027',
      },
      {
        label: 'Open to collaborating',
        value: 'Web projects and student or community builds',
      },
      {
        label: 'Based in',
        value: 'Cebu City, Philippines',
      },
    ],
  },

  projects: [
    {
      id: 'memora',
      accent: '#7C8CFF', // card glow and highlights
      tags: ['Web', 'UI/UX'], // filter chips on the Projects section
      title: 'Memora',
      role: 'Designer & Developer',
      roleNote: 'Flashcard study flow, keyboard shortcuts',
      description:
        'AI-powered study workspace that turns notes and uploaded files into drafted flashcards and quizzes, with spaced-repetition review.',
      stack: ['TypeScript', 'JavaScript', 'CSS'],
      repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/memora' }],
      screenshot: '/images/projects/memora.jpg',
      screenshotAlt: 'Memora flashcard study screen',
      liveLinks: [{ label: 'Live Demo', url: 'https://memora-knowledge.vercel.app/' }],
    },
    {
      id: 'waypointr',
      accent: '#FF6B6B', // card glow and highlights
      tags: ['Web', 'UI/UX'], // filter chips on the Projects section
      title: 'WayPointr',
      role: 'Solo Project',
      roleNote: 'Map, route browser, trip planner, and OpenStreetMap data pipeline',
      description:
        'Map-first explorer for jeepney, bus, and ferry routes in and around Cebu, with a trip planner. Runs on static OpenStreetMap data and installs as an offline-ready PWA.',
      stack: ['React', 'MapLibre GL', 'Tailwind CSS', 'Vitest', 'OpenStreetMap'],
      repos: [
        {
          label: 'GitHub',
          url: 'https://github.com/Mr-cmd-pip/waypointr',
        },
      ],
      screenshot: '/images/projects/waypointr.jpg',
      // Optional: which part of the screenshot to keep if it has to be cropped
      // (any CSS object-position, e.g. 'top', 'left top', 'center'). Defaults to 'top'.
      screenshotPosition: 'top',
      screenshotAlt: 'WayPointr map of Cebu transit routes with the route list sidebar',
      liveLinks: [
        {
          label: 'Live Demo',
          url: 'https://mr-cmd-pip.github.io/waypointr/',
        },
      ],
    },
    {
      id: 'mentalease',
      accent: '#4FD1A5', // card glow and highlights
      tags: ['Web'], // filter chips on the Projects section
      title: 'MentalEase',
      role: 'Scrum Master',
      roleNote: 'Sprint planning, Agile, task coordination',
      description:
        'Student mental health web app with mood tracking, journaling, anonymous community posts, and wellness resources.',
      stack: ['Django', 'Supabase'],
      repos: [
        {
          label: 'GitHub',
          url: 'https://github.com/Arvs013/CSIT327-G2-MentalEase',
        },
      ],
      // TODO: Add screenshot in public/images/projects/mentalease.png and set path below
      screenshot: null,
      screenshotAlt: 'MentalEase web application screenshot',
      // TODO: Add live demo URL(s) if deployed
      liveLinks: [],
    },
    {
      id: 'japlearn-2',
      accent: '#A855F7', // card glow and highlights
      tags: ['Web'], // filter chips on the Projects section
      title: 'Japlearn 2.0',
      role: 'Project Manager',
      roleNote: 'SRS/SDD documentation, background study',
      description: 'Gamified Japanese language learning platform.',
      // TODO: Add technologies used in Japlearn 2.0 if you want chips shown here
      stack: ['SRS / SDD', 'Project Management'],
      // TODO: Add GitHub repository URL if public
      repos: [],
      screenshot: '/images/projects/japlearn.jpg',
      screenshotAlt: 'Japlearn 2.0 platform screenshot',
      liveLinks: [
        {
          label: 'Student Portal',
          url: 'https://www.japlearn.com/',
        },
        {
          label: 'Teacher Portal',
          url: 'https://portal.japlearn.com/',
        },
      ],
    },
    {
      id: 'klase',
      accent: '#38BDF8', // card glow and highlights
      tags: ['Web', 'UI/UX'], // filter chips on the Projects section
      title: 'Klase',
      role: 'Documentation Lead & UI/UX Designer',
      roleNote: 'Requirements, ERD, Gantt chart, Figma UI/UX design',
      description:
        'Learning management system with course management, enrollment, assignment submission, and discussion forums.',
      stack: ['Django', 'Python', 'Figma'],
      repos: [
        {
          label: 'GitHub',
          url: 'https://github.com/Mr-cmd-pip/information-management-2-project-management',
        },
      ],
      // TODO: Add screenshot in public/images/projects/klase.png and set path below
      screenshot: null,
      screenshotAlt: 'Klase learning management system screenshot',
      liveLinks: [
        {
          label: 'Figma',
          url: 'https://www.figma.com/design/Ckwwg8ZgcVIjSnhG7iSwuW/Klase?node-id=0-1&t=yebd5jwTU9uoyFcP-1',
        },
      ],
    },
    {
      id: 'readkomi',
      accent: '#FF5FA2', // card glow and highlights
      tags: ['Web'], // filter chips on the Projects section
      title: 'ReadKomi',
      role: 'Solo Project',
      roleNote: 'Home, series, and chapter-reader pages',
      description:
        'Responsive manga, manhua, and manhwa reader on the MangaDex API with home, series, and chapter-reader pages.',
      stack: ['Next.js 15', 'React 19', 'Tailwind CSS 4', 'Vitest'],
      repos: [
        {
          label: 'GitHub',
          url: 'https://github.com/Mr-cmd-pip/mangadex-reader',
        },
      ],
      screenshot: '/images/projects/readkomi.jpg',
      screenshotAlt: 'ReadKomi application screenshot',
      liveLinks: [
        {
          label: 'Live Demo',
          url: 'https://readkomi.vercel.app/',
        },
      ],
    },
    {
      id: 'digihealth',
      accent: '#34D399', // card glow and highlights
      tags: ['Web', 'Mobile'], // filter chips on the Projects section
      title: 'DigiHealth',
      role: 'Developer',
      roleNote: 'Patient Android app & staff web dashboard',
      description:
        'Clinic appointment system where patients book through an Android app and staff manage records on a web dashboard.',
      stack: ['Spring Boot', 'React', 'Kotlin', 'MySQL'],
      repos: [
        {
          label: 'GitHub',
          url: 'https://github.com/Mr-cmd-pip/DigiHealth-IT342-GO2-Group3',
        },
      ],
      // TODO: Add screenshot in public/images/projects/digihealth.png and set path below
      screenshot: null,
      screenshotAlt: 'DigiHealth clinic appointment system screenshot',
      // TODO: Add live demo URL if deployed
      liveLinks: [],
    },
    {
      id: 'discord-bots',
      accent: '#8B9BFF', // card glow and highlights
      tags: ['Bots'], // filter chips on the Projects section
      title: 'Discord Bots',
      role: 'Solo Project',
      roleNote: 'Modular utility bot & AFK voice bot',
      description:
        'A modular bot (music, moderation, welcome, general commands) and an AFK voice bot with independent connections per server.',
      stack: ['Python', 'discord.py', 'Docker', 'Railway', 'Node.js', 'discord.js'],
      repos: [
        {
          label: 'discord-bot',
          url: 'https://github.com/Mr-cmd-pip/discord-bot',
        },
        {
          label: 'afk-bot',
          url: 'https://github.com/Mr-cmd-pip/afk-bot',
        },
      ],
      // TODO: Add screenshot in public/images/projects/discord-bots.png and set path below
      screenshot: null,
      screenshotAlt: 'Discord Bots showcase screenshot',
      liveLinks: [],
    },
  ],

  skills: [
    {
      category: 'UI/UX Design',
      items: ['Wireframing', 'User Flows', 'Layout & Visual Hierarchy', 'Typography & Color Systems', 'Responsive Layouts'],
    },
    {
      category: 'Languages',
      items: ['JavaScript', 'Python', 'Java', 'PHP', 'C', 'C++', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frameworks',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Django', 'Spring Boot'],
    },
    {
      category: 'Data & Tools',
      items: [
        'MySQL',
        'PostgreSQL',
        'Supabase',
        'Docker',
        'Git',
        'GitHub',
        'Figma',
        'REST APIs',
        'Postman',
        'VS Code',
      ],
    },
    {
      category: 'AI Tools',
      items: ['Claude', 'Antigravity', 'GitHub Copilot'],
    },
    {
      category: 'Practices',
      items: ['Agile', 'Scrum'],
    },
  ],

  // Roles come from the project entries above and the resume. Add dates only when true.
  leadership: [
    { role: 'Scrum Master', project: 'MentalEase', detail: 'Sprint planning, Agile, task coordination', dates: null },
    { role: 'Project Manager', project: 'Japlearn 2.0', detail: 'SRS/SDD documentation, background study', dates: null },
    {
      role: 'Documentation Lead & UI/UX Designer',
      project: 'Klase',
      detail: 'Requirements, ERD, 11-task plan, Figma screens for five modules',
      dates: 'Sep – Dec 2024',
    },
  ],

  certifications: [
    {
      title: 'C Language',
      issuer: 'CodeChum',
      // TODO: Add completion date (e.g. '2024') if you want it displayed
      issuedDate: null,
      credentialUrl:
        'https://drive.google.com/file/d/1XnJaxuBZxpDH4wBEPZwq_7Cz0-KolWR-/view?usp=sharing',
    },
    {
      title: 'AWS Academy: Cloud Foundations',
      issuer: 'AWS Academy',
      // TODO: Add completion date if desired
      issuedDate: null,
      credentialUrl:
        'https://www.credly.com/badges/d226a37d-824e-4da5-806d-374ac1359b23/public_url',
    },
    {
      title: 'AWS Academy: Cloud Architecting',
      issuer: 'AWS Academy',
      // TODO: Add completion date if desired
      issuedDate: null,
      credentialUrl:
        'https://www.credly.com/badges/bb62bfee-a774-4d82-8bb0-a34bfc7ba101/public_url',
    },
    {
      title: 'IBM SkillsBuild: Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      // TODO: Add completion date if desired
      issuedDate: null,
      credentialUrl:
        'https://www.credly.com/badges/ce69b835-dbe0-4724-852f-4b79fa6b0268/public_url',
    },
    {
      title: 'IBM SkillsBuild: Cybersecurity Fundamentals',
      issuer: 'IBM SkillsBuild',
      // TODO: Add completion date if desired
      issuedDate: null,
      credentialUrl:
        'https://www.credly.com/badges/ab38ba39-53f3-4472-b031-18eb32a74a91/public_url',
    },
  ],

  footer: {
    // TODO(copy): Replace or extend with your own short lines. These come only
    // from facts already on this site (About section and projects).
    facts: [
      'Also runs Minecraft servers',
      'Enjoys tinkering with developer tooling',
      'Builds Discord bots on the side',
      'Built a transit map for Cebu',
    ],
  },

  contact: {
    // TODO(copy): Heading is a slogan. Options built only from facts on this site:
    //   'Looking for UI/UX, project management, or developer internships'
    //   'Open to internships and web collaborations'
    heading: 'Open to internships and freelance work.',
    description:
      'Looking for a UI/UX Design, Project Management, or Software Developer internship, and taking on freelance web projects. Email is the fastest way to reach me.',
    email: 'matthewrimar1102@gmail.com',
    socials: [
      {
        name: 'GitHub',
        handle: 'Mr-cmd-pip',
        url: 'https://github.com/Mr-cmd-pip',
      },
      {
        name: 'LinkedIn',
        handle: 'matthew-rimar-martus-m0203',
        url: 'https://www.linkedin.com/in/matthew-rimar-martus-m0203/',
      },
      {
        name: 'Instagram',
        handle: '_mateohere',
        url: 'https://www.instagram.com/_mateohere/',
      },
    ],
  },
};
