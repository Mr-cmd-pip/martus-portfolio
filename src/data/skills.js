// Edit content here. Components never hold copy.
// Skills are evidence, not self-ratings, and are sorted by one rule:
//   core   = shown in two or more projects, each with a one-line "how" and the project ids (a project id with a page links to its case study)
//   single = shown in exactly one project
//   base   = foundations every web project uses (no single project to point at)
//   also   = used, but no portfolio project shows it
// Add a skill only when a project proves it. Project ids are in projects.js.
export const skills = [
  {
    category: 'Front-End Development',
    core: [
      { name: 'React', how: 'Screens for a service desk, a recap studio, a transit map and a manga reader', projects: ['resolve', 'lore', 'waypointr', 'readkomi'] },
      { name: 'Next.js', how: 'The recap studio, the AI study workspace, and a reader with API proxy routes', projects: ['lore', 'memora', 'readkomi'] },
      { name: 'TypeScript', how: 'Typed front ends, plus a TypeScript copy of the SLA logic that cross-checks the SQL', projects: ['resolve', 'lore', 'memora'] },
      { name: 'Tailwind CSS', how: 'Layouts and themes across four of my own projects', projects: ['resolve', 'lore', 'waypointr', 'readkomi'] },
      { name: 'Responsive layouts', how: 'A phone layout, a map with a bottom sheet, and Klase checked at 1440, 768 and 390 px', projects: ['resolve', 'waypointr', 'klase'] },
    ],
    single: [
      { name: 'MapLibre GL', project: 'waypointr', how: 'Map and route layers' },
      { name: 'IndexedDB', project: 'lore', how: 'Keeps imported records on the device' },
    ],
    base: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    category: 'UI/UX Design',
    core: [
      { name: 'Interface design', how: 'Dashboards, a Kanban board, recap slides, a flashcard study flow, map panels, and the Klase screens', projects: ['resolve', 'lore', 'memora', 'waypointr', 'klase'] },
    ],
    single: [
      { name: 'Figma', project: 'klase', how: 'The original design and the Redesign frames the app follows' },
      { name: 'Design systems', project: 'memora', how: 'An index-card identity, documented in the repository' },
    ],
    also: ['Wireframing', 'User flows', 'Layout and visual hierarchy', 'Typography and color systems'],
  },
  {
    category: 'Back-End and Data',
    core: [
      { name: 'Python', how: 'Discord bots, and the Django app behind Klase', projects: ['discord-bots', 'klase'] },
      { name: 'Node.js', how: 'An AFK voice bot, and the real-time server behind a drawing game', projects: ['discord-bots', 'marginalia'] },
    ],
    single: [
      { name: 'Supabase', project: 'resolve', how: 'Sign-in, private attachment storage, and the Postgres rules' },
      { name: 'PostgreSQL', project: 'resolve', how: 'Row-level security, triggers, and an SLA engine in SQL' },
      { name: 'Prisma and SQLite', project: 'memora', how: 'Notes, decks and cards' },
      { name: 'Google Gemini API', project: 'memora', how: 'Drafts flashcards, with a Claude fallback' },
      { name: 'Django', project: 'klase', how: 'The learning management system' },
    ],
  },
  {
    category: 'Project Management',
    core: [
      { name: 'Team coordination', how: 'Weekly team and adviser meetings on Japlearn; sprint tasks on MentalEase', projects: ['japlearn-2', 'mentalease'] },
      { name: 'Requirements documentation', how: 'Functional requirements for Klase; re-baselined requirements on Japlearn', projects: ['klase', 'japlearn-2'] },
    ],
    single: [
      { name: 'Scrum, Agile and sprint planning', project: 'mentalease', how: 'Scrum Master for a team of five' },
      { name: 'Project planning', project: 'japlearn-2', how: 'The project management plan (SPMP) and budget' },
      { name: 'Risk management', project: 'japlearn-2', how: 'A risk register scored by probability and impact' },
      { name: 'Gantt charts', project: 'klase', how: 'A Gantt chart with an owner per task' },
    ],
  },
  {
    category: 'Testing and Tools',
    core: [
      { name: 'Vitest', how: 'Unit tests for parsers, the trip planner and the reader', projects: ['lore', 'waypointr', 'readkomi'] },
      { name: 'Playwright', how: 'Browser tests across Chromium, Firefox and WebKit', projects: ['resolve', 'lore'] },
      { name: 'Accessibility checks (axe)', how: 'Automated axe scans of the interface', projects: ['resolve', 'lore'] },
      { name: 'Claude Code', how: 'Used as an AI coding assistant; stated on each case study', projects: ['lore', 'marginalia', 'chronos'] },
      { name: 'Vercel', how: 'Hosting for the live demos', projects: ['resolve', 'lore', 'memora', 'readkomi'] },
    ],
    single: [
      { name: 'Docker', project: 'discord-bots', how: 'Packages the bots' },
    ],
    base: ['Git', 'GitHub', 'VS Code'],
  },
];

// Quiet line under the groups: used, but no portfolio project shows it.
export const alsoWorkedWith = ['C / C++', 'Java'];

// Optional: things you are learning right now. The list is hidden while empty.
export const learning = [];
