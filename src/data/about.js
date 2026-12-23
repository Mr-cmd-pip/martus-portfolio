// Edit content here. Components never hold copy.
export const about = {
  // Optional "now" widget. Shown only when at least one is filled in (true facts only).
  now: { building: null, learning: null },
  heading: 'Student, designer, team lead',
  paragraphs: [
    'I am a fourth-year BS Information Technology student at Cebu Institute of Technology – University in Cebu City. I design interfaces, build them, and coordinate the people building them.',
    'Outside coursework, I run Minecraft servers, tinker with developer tooling, and built a transit map for Cebu.',
  ],
  // The three strengths, each backed by projects (ids from projects.js; ids with a page link to their case study). Facts only.
  strengths: [
    { label: 'I design interfaces', text: 'The Figma screens for Klase, and the layouts, flows and recap slides in my own projects.', projects: ['klase', 'resolve', 'lore', 'memora'] },
    { label: 'I build working software', text: 'Seven live projects built solo, from the design to the deployed code.', projects: ['resolve', 'lore', 'memora', 'waypointr', 'freq', 'marginalia', 'chronos'] },
    { label: 'I coordinate projects and teams', text: 'Project Manager for a team of five, and Scrum Master for a team of five.', projects: ['japlearn-2', 'mentalease'] },
  ],
  // Optional: a short statement of how you design or build. Leave null until you have one; it is hidden while empty.
  approach: null,
  focusItems: [
    {
      label: 'Open to internships',
      value: 'UI/UX Design, Front-end Development, Project Management',
    },
    {
      label: 'Open to freelance work',
      value: 'Web projects and student or community builds',
    },
    {
      label: 'Based in',
      value: 'Cebu City, Philippines',
    },
  ],
};
