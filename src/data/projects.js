// Edit content here. Components never hold copy.
// Optional per project: problem, solution, result, team, timeline. Fields you leave out are simply not shown. Add only true ones.
export const projects = [
  {
    id: 'memora',
    accent: '#7C8CFF', // card glow and highlights
    tags: ['Web', 'UI/UX'], // filter chips on the Projects section
    title: 'Memora',
    role: 'Designer & Developer',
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
    // Short versions shown in the expanded card; the case study page uses the full text above.
    summary: {
      problem: 'The MVP missed its conversational accuracy target (73% vs 75%), which became the main refactoring priority.',
      solution: 'As team leader of five, I handled planning, the risk list, the SPMP, and the budget while the team refactored the app.',
      result: 'Final validation (33 respondents) met all 11 criteria, with conversational accuracy up to 84.9%.',
    },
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
        url: 'https://github.com/Mr-cmd-pip/Klase',
      },
    ],
    screenshot: '/images/projects/klase.webp',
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
    screenshot: '/images/projects/mentalease.webp',
    screenshotAlt: 'MentalEase dashboard with a daily mood log, mood history and trends, and a reflective journal',
    liveLinks: [{ label: 'Live Demo', url: 'https://mentalease-eight.vercel.app/' }],
  },
];
