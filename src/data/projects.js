// Edit content here. Components never hold copy.
// Per project: categories (Front-End Development, UI/UX Design, Project Management, Full-Stack Development). Optional: problem, solution, result, team, timeline. Fields you leave out are simply not shown. Add only true ones.
const allProjects = [
  {
    id: 'resolve',
    kind: 'IT service management platform',
    pitch: 'IT teams need to spot urgent incidents and move them through a reliable process. Resolve brings triage, SLA clocks, and enforced lifecycle rules into one service desk.',
    myRole: 'Product design · Full-stack · Solo',
    order: 1,
    year: '2026',
    accent: '#F59E0B', // card glow and highlights
    categories: ['Full-Stack Development'], // filter chips; the first one is the label on the card
    title: 'Resolve',
    role: 'Solo Project',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Incident lifecycle, SLA engine, roles, and database-enforced rules',
    description:
      'IT service desk with incidents, SLA clocks, a service catalog, assets, reports, and a knowledge base. Lifecycle, privacy, and tenant isolation rules are enforced in Postgres and tested.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Playwright'],
    repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/Resolve' }],
    screenshot: '/images/projects/resolve.webp',
    screenshotAlt: 'Resolve dashboard: a Needs you next list with SLA states, incident counters and an SLA performance panel',
    liveLinks: [{ label: 'Live Demo', url: 'https://resolve-live.vercel.app/' }],
  },
  {
    id: 'lore',
    kind: 'Local-first recap studio',
    pitch: 'Your personal data is spread across services, but a recap should not require handing it to another one. Lore turns local exports into a private, swipeable year in review.',
    myRole: 'UI/UX design · Data visualization · Solo',
    order: 2,
    year: '2026',
    accent: '#C4FF3D', // card glow and highlights
    categories: ['Full-Stack Development', 'UI/UX Design'], // filter chips; the first one is the label on the card
    status: 'Live demo, private beta',
    title: 'Lore',
    role: 'Designer & Developer',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Design and development: import parsers, analytics engine, recap viewer, and export studio',
    description:
      'Privacy-first, local-first Wrapped-style recap studio. Exports from Spotify, Discord, GitHub, Netflix, ChatGPT and more are parsed in the browser and turned into swipeable recaps. Nothing is uploaded.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'IndexedDB', 'Vitest', 'Playwright'],
    repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/Lore' }],
    screenshot: '/images/projects/lore.webp',
    screenshotAlt: 'Lore landing page: the headline "Your year, as lore." over pink and violet rings',
    liveLinks: [{ label: 'Live Demo', url: 'https://lore-teal.vercel.app' }],
  },
  {
    id: 'memora',
    kind: 'AI study workspace',
    pitch: 'Drafts flashcards from your notes and files, then schedules them for review.',
    myRole: 'Design · Full-stack · Solo',
    order: 3,
    year: '2026',
    accent: '#7C8CFF', // card glow and highlights
    categories: ['Full-Stack Development', 'UI/UX Design'], // filter chips; the first one is the label on the card
    timeline: 'Commits Dec 3 – 10, 2026',
    title: 'Memora',
    role: 'Designer & Developer',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Design and full-stack development: notes, flashcards, spaced repetition, and AI generation',
    description:
      'AI-powered study workspace that turns notes and uploaded files into drafted flashcards and quizzes, with spaced-repetition review.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Google Gemini'],
    repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/memora' }],
    screenshot: '/images/projects/memora.webp',
    screenshotAlt: 'Memora flashcard study screen',
    liveLinks: [{ label: 'Live Demo', url: 'https://memora-knowledge.vercel.app/' }],
  },
  {
    id: 'waypointr',
    kind: 'Cebu transit explorer',
    pitch: 'Finding a way across Cebu by jeepney, bus, or ferry can mean asking around. WayPointr puts routes on one map and plans a trip, including transfers and ferry legs.',
    myRole: 'Product design · Front-end · Solo',
    order: 4,
    year: '2026',
    accent: '#FF6B6B', // card glow and highlights
    categories: ['Front-End Development'], // filter chips; the first one is the label on the card
    timeline: 'Commits Nov 28 – Dec 3, 2026',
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
    screenshotAlt: 'WayPointr map of Cebu with color-coded transit routes and the route list',
    liveLinks: [
      {
        label: 'Live Demo',
        url: 'https://mr-cmd-pip.github.io/waypointr/',
      },
    ],
  },
  {
    id: 'freq',
    kind: 'Music player with synced lyrics',
    pitch: 'Streams Creative Commons tracks with lyrics that follow the song word by word.',
    myRole: 'Design · Full-stack · Solo',
    order: 5,
    year: '2026',
    accent: '#A78BFA', // card glow and highlights
    categories: ['Full-Stack Development'], // filter chips; the first one is the label on the card
    status: 'Live demo',
    timeline: 'Commits Dec 18, 2026',
    title: 'Freq',
    role: 'Solo Project',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Catalog, playback, synced-lyrics engine, Spotify sign-in, library, and Cloudflare deploy',
    description:
      'Web music streaming with a Spotify-style catalog and Apple Music-style synced lyrics. Plays Creative Commons tracks, parses word-timed lyrics, and installs as an offline-ready PWA.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Hono', 'Cloudflare Pages', 'D1', 'Vitest', 'Playwright'],
    repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/freq' }],
    screenshot: '/images/projects/freq.webp',
    screenshotAlt: 'Freq home screen with the lyrics panel open beside a demo track list and the player bar',
    liveLinks: [{ label: 'Live Demo', url: 'https://freq-2h2.pages.dev/' }],
  },
  {
    id: 'marginalia',
    kind: 'Multiplayer drawing game',
    pitch: 'A draw-and-guess game for friends, styled like the margins of a school notebook.',
    myRole: 'Design · Full-stack · Solo',
    order: 6,
    year: '2026',
    accent: '#FB923C', // card glow and highlights
    categories: ['Full-Stack Development'], // filter chips; the first one is the label on the card
    status: 'Live demo',
    timeline: 'Commits Dec 22, 2026',
    title: 'Marginalia',
    role: 'Solo Project',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Game server, synced canvas, guessing and scoring, reconnects, and Render deploy',
    description:
      'Real-time draw-and-guess game for 2 to 12 friends, styled like the edges of a school notebook. One player draws a secret word while everyone else races to guess it in the chat.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Socket.IO', 'Vite'],
    repos: [{ label: 'GitHub', url: 'https://github.com/Mr-cmd-pip/marginalia' }],
    screenshot: '/images/projects/marginalia.webp',
    screenshotAlt: 'Marginalia game screen on lined paper: a drawing of a house, a blank five-letter word, the guess chat and the player list',
    liveLinks: [{ label: 'Play', url: 'https://marginalia-kopq.onrender.com/' }],
  },
  {
    id: 'chronos',
    kind: 'Git learning game',
    pitch: 'Git is easier to learn by doing than by memorizing commands. Chronos turns practice into missions where you type commands to repair a broken timeline.',
    myRole: 'Learning design · Front-end · Solo',
    order: 7,
    year: '2026',
    accent: '#FFC857', // card glow and highlights
    categories: ['Front-End Development'], // filter chips; the first one is the label on the card
    status: 'Live demo',
    timeline: 'Commits from Dec 23, 2026',
    title: 'Chronos',
    role: 'Solo Project',
    mode: 'solo', // shelf badge: 'solo' | 'team'
    roleNote: 'Git simulation engine, missions, timeline map, and in-game terminal',
    description:
      'Browser game that teaches Git by typing commands. You repair broken timelines in a simulated repository while a robot called Pip gives hints.',
    stack: ['React', 'Vite', 'Vitest'],
    screenshot: '/images/projects/chronos.webp',
    screenshotAlt: 'Chronos sandbox: the Pip hint panel, a timeline map after a merge, a Git terminal and a file panel',
    liveLinks: [{ label: 'Play', url: 'https://chronos-git-learning.vercel.app/' }],
  },
  {
    id: 'japlearn-2',
    kind: 'Japanese learning platform',
    pitch: 'A gamified Japanese learning platform, built by a capstone team of five.',
    myRole: 'Project Manager · Team of 5',
    order: 8,
    year: '2026',
    accent: '#A855F7', // card glow and highlights
    categories: ['Project Management'], // filter chips; the first one is the label on the card
    title: 'Japlearn 2.0',
    role: 'Project Manager',
    team: 'Team of 5, including me',
    timeline: 'Feb – Dec 2026',
    description:
      'Gamified Japanese learning platform: an Android student app, a web portal for teachers and admins, and a Spring Boot backend.',
    problem:
      'JapLearn 2.0 is the second iteration of a Japanese learning app, built for IT411 Capstone 2. The MVP was validated by 29 Nihongo students and one instructor (Sep 23 – Oct 4, 2026) against three SMART goals: situational communication at 84% (target 80%), politeness recognition at 81% (target 75%), and conversational response at 73%, below its 75% target. That miss became the main refactoring priority.',
    solution:
      'As Project Manager and team leader, I was responsible for planning, the risk list, the project management plan (SPMP), and the budget. The plan ran on a weekly team meeting and a weekly adviser consultation, with the risk list scored by probability and impact in a shared Google Sheet. After validation, the team re-baselined the scope and refactored the requirements and design around a proficiency-based conversational progression, while documentation, implementation, and testing ran in parallel to meet the midterm date. The team of five built a React Native Android app, a React teacher and admin portal, and a Spring Boot and MongoDB backend, and coordinated through Discord, Messenger, shared docs and spreadsheets, and GitHub.',
    result:
      'The final validation (Nov 13 – Dec 4, 2026; 32 students and 1 Nihongo instructor) met all 11 success criteria. First-attempt accuracy was 86.7% for situational communication (target 80%), 84.9% for conversational response (target 75%, up from 73% in the MVP), and 81.6% for politeness recognition (target 75%). All 81 automated backend tests passed. The weak spots were also recorded: the student SUS score was 68.67, only 0.67 above the benchmark, and just 40% of QuackResponse attempts were completed. Released as v1.1.0, with the teacher and admin portal live at portal.japlearn.com.',
    deliverables: ['SPMP', 'Risk list', 'Budget'],
    stack: ['React Native', 'Expo', 'React', 'TypeScript', 'Spring Boot', 'MongoDB', 'Google Gemini', 'Azure Speech'],
    repos: [
      { label: 'Project documents (SPMP, SRS, SDD)', url: 'https://drive.google.com/drive/folders/16Q0awf0e3DDL9vjNH2xjpk--ptdd4B_h?usp=drive_link' },
      { label: 'Final validation results', url: 'https://drive.google.com/drive/folders/1xI0DkkxARWO79kK2XbETept8tRe99Gqs?usp=drive_link' },
      { label: 'Android app', url: 'https://github.com/rychfghg/JapLearn-2.0' },
      { label: 'Teacher & Admin Portal', url: 'https://github.com/rychfghg/Japlearn-Website' },
      { label: 'Backend API', url: 'https://github.com/rychfghg/JapLearn2.0' },
    ],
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
    kind: 'Learning management system',
    pitch: 'Courses, assignments and study tools in one place, designed in Figma and built in Django.',
    myRole: 'UI/UX design and documentation lead · Team of 3',
    order: 9,
    year: '2024',
    accent: '#38BDF8', // card glow and highlights
    categories: ['UI/UX Design'], // filter chips; the first one is the label on the card
    team: 'Team of three, including me',
    timeline: 'Sep – Dec 2024',
    title: 'Klase',
    role: 'UI/UX Designer and Documentation Lead',
    mode: 'team', // team class project
    roleNote: 'Figma UI/UX design for the original and redesigned interface',
    description:
      'Learning management system with course management, enrollment, assignment submission, and discussion forums.',
    stack: ['Django', 'Python', 'Figma'],
    repos: [
      {
        label: 'GitHub',
        url: 'https://github.com/Mr-cmd-pip/Klase',
      },
    ],
    screenshot: '/images/projects/klase-figma-dashboard.webp',
    screenshotAlt: 'Klase student dashboard design: assignments due, progress figures, courses, calendar and grades',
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
    kind: 'Manga reader',
    pitch: 'An ad-free reader for manga, manhwa and manhua on the public MangaDex API.',
    myRole: 'Design · Front-end · Solo',
    year: '2026',
    accent: '#FF5FA2', // card glow and highlights
    categories: ['Front-End Development', 'Full-Stack Development'], // filter chips; the first one is the label on the card
    timeline: 'Commits Nov 19 – Dec 9, 2026',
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
    kind: 'Student wellness web app',
    pitch: 'Mood logging, journaling and anonymous posts for students, built by a team of five.',
    myRole: 'Scrum Master · Team of 5',
    year: '2025',
    accent: '#4FD1A5', // card glow and highlights
    categories: ['Project Management'], // filter chips; the first one is the label on the card
    team: 'Team of five, including me',
    timeline: 'Sep – Dec 2025',
    status: 'Live demo, sign-in needed',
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
    screenshot: '/images/projects/mentalease.webp',
    screenshotAlt: 'MentalEase dashboard with a daily mood log, mood history and trends, and a reflective journal',
    liveLinks: [{ label: 'Live Demo', url: 'https://mentalease-eight.vercel.app/' }],
  },
  {
    id: 'discord-bots',
    kind: 'Discord utilities',
    pitch: 'A modular server bot, and a second bot that stays in your voice channel.',
    myRole: 'Development · Solo',
    year: '2026',
    accent: '#8B9BFF', // card glow and highlights
    categories: ['Full-Stack Development'],
    title: 'Discord Bots',
    cover: [['Utility bot · discord.py', 'Music, moderation, welcome, general commands'], ['AFK voice bot · discord.js', 'Stays in your voice channel until told to leave']],
    role: 'Solo Project',
    roleNote: 'Modular utility bot & AFK voice bot',
    description:
      'A modular bot (music, moderation, welcome, general commands) and an AFK voice bot with independent connections per server.',
    stack: ['Python', 'discord.py', 'Docker', 'Railway', 'Node.js', 'discord.js'],
    repos: [
      { label: 'discord-bot', url: 'https://github.com/Mr-cmd-pip/discord-bot' },
      { label: 'afk-bot', url: 'https://github.com/Mr-cmd-pip/afk-bot' },
    ],
    screenshot: null,
    screenshotAlt: '',
    liveLinks: [],
  },
];

// hidden: true keeps an entry here but off the site.
const visible = allProjects.filter((p) => !p.hidden);

/** The four on the hero and under Selected Work, in this order. */
export const selectedWork = ['resolve', 'lore', 'chronos', 'waypointr'];
/** Archive order: Klase first (the Figma work), then the order above. */
const archiveFirst = ['klase', 'memora'];

const rank = (p) => {
  const s = selectedWork.indexOf(p.id);
  if (s >= 0) return s;
  const a = archiveFirst.indexOf(p.id);
  return selectedWork.length + (a >= 0 ? a : archiveFirst.length);
};
/** Every project, selected work first. This is the order of the carousel, the palette and next/previous. */
export const projects = [...visible].sort((a, b) => rank(a) - rank(b));
