/** Every link of a project, live ones first. */
export function projectLinks(project) {
  return [
    ...(project.liveLinks ?? []).map((l) => ({ ...l, kind: 'live' })),
    ...(project.repos ?? []).map((l) => ({ ...l, kind: 'repo' })),
  ];
}
