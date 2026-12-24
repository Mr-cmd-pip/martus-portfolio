/** Every link of a project, live ones first. */
export function projectLinks(project) {
  return [
    ...(project.liveLinks ?? []).map((l) => ({ ...l, kind: 'live' })),
    ...(project.repos ?? []).map((l) => ({ ...l, kind: 'repo' })),
  ];
}

/** The short list for a card: the live links, then the first public GitHub repository. */
export function cardLinks(project) {
  const repo = (project.repos ?? []).find((l) => l.url.startsWith('https://github.com/'));
  return [...(project.liveLinks ?? []), ...(repo ? [{ url: repo.url, label: 'GitHub' }] : [])];
}
