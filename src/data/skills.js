// Edit content here. Components never hold copy.
// Each group lists skills and, in `shownIn`, the projects that show them. Add only what a project proves.
export const skills = [
  {
    category: 'Front-End Development',
    shownIn: ['Resolve', 'Lore', 'Memora', 'WayPointr'],
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'MapLibre GL', 'IndexedDB', 'Responsive layouts'],
  },
  {
    category: 'UI/UX Design',
    shownIn: ['Klase', 'Memora', 'Lore'],
    items: ['Figma', 'Wireframing', 'User flows', 'Layout & visual hierarchy', 'Typography & color systems', 'Design systems'],
  },
  {
    category: 'Back-End and Data',
    shownIn: ['Resolve', 'Memora', 'Klase'],
    items: ['Supabase', 'PostgreSQL', 'SQLite', 'Prisma', 'Node.js', 'Python', 'Django', 'Google Gemini API'],
  },
  {
    category: 'Project Management',
    shownIn: ['Japlearn 2.0', 'MentalEase'],
    items: ['Scrum', 'Agile', 'Sprint planning', 'Project planning', 'Risk management', 'Requirements documentation', 'Gantt charts', 'Team coordination'],
  },
  {
    category: 'Testing and Tools',
    shownIn: ['Resolve', 'Lore', 'WayPointr'],
    items: ['Vitest', 'Playwright', 'Accessibility checks (axe, contrast audits)', 'Git', 'GitHub', 'VS Code', 'Docker', 'Vercel', 'Claude'],
  },
];

// Quiet line under the groups: used, but no portfolio project shows it.
export const alsoWorkedWith = ['C / C++', 'Java'];

// Optional: things you are learning right now. The list is hidden while empty.
export const learning = [];
