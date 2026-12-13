# Phase 4: project improvement findings (Dec 13, 2026)

Lighthouse CLI 12.8, default mobile preset (simulated slow 4G, 4x CPU), live sites.

| Project | Perf | A11y | BP | SEO | Notes |
|---|---|---|---|---|---|
| WayPointr | 94-98 (6 runs) | 96 | 100 | 100 | An earlier single run scored 43; not reproducible in 6 later runs, treated as noise. No change made. |
| ReadKomi | 59 | 100 | 100 | 100 | LCP 11.7 s, 4.9 MB. See below. |
| Memora | 94 | 99 | 100 | 100 | heading-order fixed (patch, not pushed). |
| MentalEase | 96 | 100 | 96 | 90 | Team-owned: missing meta description, a console error, a redirect costing ~1 s. Not modified. |

## Open items (need your decision before pushing anything)
- **ReadKomi LCP**: the featured cover is only requested after a client-side API call, so it is not discoverable in the first HTML. Real fix: fetch the featured title on the server (or in a server component) so the cover URL is in the initial document. Covers already use the 512 px thumbnail. Not changed.
- **WayPointr target-size**: overlapping map markers at the default zoom fail the 24 px target rule. Inherent to a dense map; options are clustering or a larger zoom floor. Not changed.
- **Memora heading order**: patch in `phase4/memora-heading-order.patch` (pillar titles h3 -> h2). Tests 271 pass. Apply to the Memora repo and push when you approve (a push to its main deploys to production).
- **MentalEase** (team repo): add a meta description, fix the console error, avoid the redirect; also rotate the keys in the committed `.env`.
