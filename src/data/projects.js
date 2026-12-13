// Edit content here. Components never hold copy.
// Optional per project: problem, solution, result, team, timeline. Fields you leave out are simply not shown. Add only true ones.
export const projects = [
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
    screenshot: '/images/projects/memora.webp',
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
    screenshot: '/images/projects/waypointr.webp',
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
    id: 'japlearn-2',
    accent: '#A855F7', // card glow and highlights
    tags: ['Web'], // filter chips on the Projects section
    title: 'Japlearn 2.0',
    role: 'Project Manager',
    roleNote: 'SRS/SDD documentation, background study',
    timeline: 'Feb – Dec 2026',
    description: 'Gamified Japanese language learning platform.',
    deliverables: ['SRS / SDD', 'Project Management'],
    // TODO: Add technologies used in Japlearn 2.0 (stack is empty until then)
    stack: [],
    // TODO: Add GitHub repository URL if public (this link is a Google Drive file, not a repo)
    repos: [{ label: 'Project files (Drive)', url: 'https://drive.google.com/file/d/1J_y4LAMxgdjdmWUaP3kWoE76tfKLxgQu/view?usp=sharing' }],
    screenshot: '/images/projects/japlearn.webp',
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
    screenshot: '/images/projects/klase.png',
    screenshotAlt: 'Klase learning management system screenshot',
    liveLinks: [
      { label: 'Live Demo', url: 'https://klase-two.vercel.app/' },
      {
        label: 'Figma',
        url: 'https://www.figma.com/design/vSgB07hCwSr54QPheBsdOy/Klase---Learning-Management-System?node-id=0-1&t=q5doZxvIva8cOx5I-1',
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
        url: 'https://github.com/Mr-cmd-pip/readkomi',
      },
    ],
    screenshot: '/images/projects/readkomi.webp',
    screenshotAlt: 'ReadKomi application screenshot',
    liveLinks: [
      {
        label: 'Live Demo',
        url: 'https://readkomi.vercel.app/',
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
    screenshot: '/images/projects/mentalease.jpg',
    screenshotAlt: 'MentalEase dashboard with a daily mood log, mood history and trends, and a reflective journal',
    liveLinks: [{ label: 'Live Demo', url: 'https://mentalease-eight.vercel.app/' }],
  },
];
