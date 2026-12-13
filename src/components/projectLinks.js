/** Every link of a project, live ones first. */
export function projectLinks(project) {
  return [
    ...(project.liveLinks ?? []).map((l) => ({ ...l, kind: 'live' })),
    ...(project.repos ?? []).map((l) => ({ ...l, kind: 'repo' })),
  ];
}

/** The short list shown on a card: live links, GitHub, and Figma. The case study page has the rest. */
export function cardLinks(project) {
  return projectLinks(project).filter((l) => l.kind === 'live' || l.label === 'GitHub' || l.label === 'Figma');
}
