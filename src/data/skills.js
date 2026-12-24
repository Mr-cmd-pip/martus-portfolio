// Edit content here. Components never hold copy.
// Skills are evidence, not self-ratings. `projects` are ids from projects.js; `how` says what the skill did there.
// A skill with no project to point at is listed without a disclosure. Add a skill only when your work supports it.
const s = (name, projects, how) => ({ name, projects, how });
export const skills = [
  { category: 'UI/UX Design', items: [
    s('Figma', ['klase'], 'The original design and the Redesign frames the app follows'),
    s('Wireframing'),
    s('User flows'),
    s('Visual hierarchy', ['resolve', 'klase'], 'Dashboards that lead with what needs attention'),
    s('Design systems', ['memora'], 'An index-card identity, documented in the repository'),
    s('Responsive design', ['resolve', 'waypointr', 'klase'], 'A phone layout, a map with a bottom sheet, and pages checked at 1440, 768 and 390 px'),
  ] },
  { category: 'Front-End Development', items: [
    s('HTML'),
    s('CSS'),
    s('JavaScript', ['chronos', 'marginalia'], 'A Git simulation, and a synced drawing canvas'),
    s('TypeScript', ['resolve', 'lore', 'memora'], 'Typed front ends, plus a copy of the SLA logic that cross-checks the SQL'),
    s('React', ['resolve', 'lore', 'waypointr', 'chronos'], 'A service desk, a recap studio, a transit map and a Git game'),
    s('Next.js', ['lore', 'memora', 'readkomi'], 'The recap studio, the study workspace, and a reader with proxy routes'),
    s('Tailwind CSS', ['resolve', 'lore', 'waypointr', 'readkomi'], 'Layouts and themes'),
    s('IndexedDB', ['lore'], 'Keeps imported records on the device'),
    s('MapLibre GL', ['waypointr'], 'Map and route layers'),
  ] },
  { category: 'Back-End and Data', items: [
    s('Node.js', ['marginalia', 'discord-bots'], 'A real-time game server and a voice bot'),
    s('Python', ['discord-bots', 'klase'], 'A Discord bot, and the Django app behind Klase'),
    s('Django', ['klase'], 'The learning management system'),
    s('Supabase', ['resolve'], 'Sign-in, private attachment storage and the Postgres rules'),
    s('PostgreSQL', ['resolve'], 'Row-level security, triggers and an SLA engine in SQL'),
    s('SQLite and Prisma', ['memora'], 'Notes, decks and cards'),
    s('Google Gemini API', ['memora'], 'Drafts flashcards, with a Claude fallback'),
    s('REST APIs', ['freq', 'readkomi'], 'A Hono API with a provider layer, and rate-limited proxy routes'),
  ] },
  { category: 'Testing and Tools', items: [
    s('Git'),
    s('GitHub'),
    s('Vitest', ['lore', 'waypointr', 'chronos'], 'Unit tests for parsers, the trip planner and the Git engine'),
    s('Playwright', ['resolve', 'lore', 'freq'], 'Browser tests across Chromium, Firefox and WebKit'),
    s('Accessibility testing', ['resolve', 'lore', 'freq'], 'Automated axe scans of the interface'),
    s('Vercel', ['resolve', 'lore', 'memora', 'chronos'], 'Hosting for the live demos'),
    s('Docker', ['discord-bots'], 'Packages the bots'),
    s('Claude Code', ['lore', 'marginalia', 'chronos'], 'Used as an AI coding assistant; stated on each case study'),
  ] },
  { category: 'Project Management', items: [
    s('Agile and Scrum', ['mentalease'], 'Scrum Master for a team of five'),
    s('Sprint planning', ['mentalease'], 'Five two-week sprints'),
    s('Requirements documentation', ['klase', 'japlearn-2'], 'Functional requirements for Klase; re-baselined requirements on Japlearn'),
    s('Project planning', ['japlearn-2', 'klase'], 'The project management plan, budget and a Gantt chart'),
    s('Risk management', ['japlearn-2'], 'A risk register scored by probability and impact'),
    s('Team coordination', ['japlearn-2', 'mentalease'], 'Weekly team and adviser meetings; sprint tasks'),
  ] },
];

// Quiet line under the groups: used, but no portfolio project shows it.
export const alsoWorkedWith = ['C / C++', 'Java'];

// Optional: things you are learning right now. The list is hidden while empty.
export const learning = [];
