/** Display facts for the shelf, derived from data/projects.js. Nothing here invents a value: a missing one comes back null. */
export const yearOf = (p) => (/^\d{4}$/.test(p.year ?? '') ? p.year : null);

/** 'solo' | 'team'. An explicit `mode` wins; otherwise a `team` field or any role other than "Solo Project" means team. */
export const modeOf = (p) => p.mode ?? (p.team || p.role !== 'Solo Project' ? 'team' : 'solo');

/** Optional `status` wins; otherwise "Live demo" when there is a live link, else nothing. */
export const statusOf = (p) => p.status ?? (p.liveLinks?.length ? 'Live demo' : null);

/** Shelf order: an explicit `order` first, then newest year, then data order (sort is stable). */
export const byShelfOrder = (list) =>
  [...list].sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || (yearOf(b) ?? 0) - (yearOf(a) ?? 0));
