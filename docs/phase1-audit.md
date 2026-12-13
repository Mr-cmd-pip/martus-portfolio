# Phase 1 — Initial audit and baseline

Audited 2026-12-13 against https://martus-portfolio.vercel.app/ (live, commit `d4d2d41`). Nothing here is estimated: each number comes from a tool run, noted in brackets.

## 1. Baseline measurements

| Check | Result | Source |
|---|---|---|
| Lighthouse mobile, home | Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 1.8 s, CLS 0.008, TBT 0 ms, FCP 1.7 s | Lighthouse 12, headless Chrome |
| Lighthouse desktop, home | Performance 100, Accessibility 97, Best Practices 100, SEO 100. LCP 0.5 s, CLS 0 | same |
| axe-core (WCAG 2.0/2.1/2.2 A and AA, best-practice) | 0 violations on `/` and all 6 `/work/*` pages, in both light and dark themes | Playwright + axe 4.14 |
| axe-core on the 404 page | 1 moderate: content outside landmarks (`.secondary-actions`) | same |
| Horizontal overflow | None at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px on `/`, `/work/japlearn-2`, `/work/waypointr` (light theme) | Playwright |
| Console errors | None on real pages. Only the expected 404 on `/nope` | Playwright |
| Sitemap / robots | 7 URLs (home + 6 case studies); robots allows all and points to the sitemap | curl |
| Existing tests / lint / typecheck | **None exist** in this repo. `package.json` has only `dev`, `build`, `preview`. `axe-core` and `playwright` are devDependencies but no test files are committed | repo |

Not yet measured: Firefox and WebKit, the command palette, keyboard-only flow, screen-reader behaviour, INP (needs field data), a bundle size breakdown, and the mobile layout of every section.

### Lighthouse findings worth acting on
- Desktop contrast failure (1 element): the second line of the rotating roles (`.t-h3`, `#474747` on `#0a0a0a`, 2.13:1). It is caught mid-fade by the opacity animation, so it is probably a measurement artifact, but the text is also `text-muted` during the transition. Check it again after the hero redesign.
- Images: `klase.png` (125 KB, about 80 KB saveable as WebP) and `mentalease.jpg` (85 KB, about 57 KB saveable).
- 36 KB of unused JavaScript in the `App` chunk, and a long-cache-TTL warning for one resource.

## 2. Links (checked as an unauthenticated visitor)

All 6 demos, the resume PDF, the OG image and every GitHub link return 200 after the earlier fixes (ReadKomi repo link corrected, Memora repo made public). The old `information-management-2-project-management` link redirects to `Mr-cmd-pip/Klase`, so it works, but the portfolio should point at the real name.

**Memora has two live deployments** with the same title: `memora-knowledge.vercel.app` (what the portfolio links to) and `cardio-gilt.vercel.app` (the GitHub repo's homepage, and the URL in your brief). Only one should be canonical.

Not yet checked: Figma file access, every Google Drive link opened as a logged-out user, the five Credly links' contents, and the social profiles.

## 3. Project evidence (what the sources support)

| Project | Verified from sources | Gap or risk |
|---|---|---|
| WayPointr | Public repo with a detailed README (map, route browser, trip planner, PWA, Cebu + Bohol, OSM data pipeline), Vitest, `typecheck` and a WCAG contrast audit script, GitHub Pages deploy. | All 12 commits are authored by the GitHub account `NewbieCoder02` (git name "Mr-cmd-pip"), so they do not appear under `Mr-cmd-pip`. The portfolio card says "Cebu" and the resume says "Cebu & Bohol". No route or test counts are published yet (I did not count them). |
| Klase | Public repo `Mr-cmd-pip/Klase` with a full README, `FunctionalRequirements.docx` and a Gantt chart `.xlsx`. 175 of about 186 commits are yours. Stack: Django 5.1, PostgreSQL in production, Bootstrap, Vercel. | Figma not yet inspected (needs access). Your exact design contribution is not stated in the repo. The README says it was built for Information Management 2 (CSIT327 Group 7). |
| Japlearn 2.0 | Case study, final validation results and SPMP are done (earlier work). The SPMP names you Project Manager and team leader. | Private team documents (Gantt, board, risk register, backlog) are not yet cleared for publication. |
| ReadKomi | Public `readkomi` repo, 8 commits, all yours. Next.js 15, React 19, Tailwind 4, Vitest with 5 test files, a rate-limited API proxy, a nonce-based CSP, and six real screenshots in `screenshots/`. | The portfolio understates it: it says nothing of the proxy, reader modes or security work. |
| Memora | 72 commits, all yours. Next.js 16, Prisma 7, SQLite, Gemini with Claude fallback, about 29 Vitest files, `docs/AUDIT-2026-12.md` and `DESIGN-SYSTEM.md`. | The card says only "TypeScript, JavaScript, CSS" and "flashcard study flow, keyboard shortcuts", which undersells a full-stack build. I did not verify the camera-scan, note-sharing or PWA claims; the README mentions neither PWA nor gamification. |
| MentalEase | Public repo (`Arvs013`). The README names you Scrum Master in a six-person team (3 developers, Product Owner, Business Analyst, Scrum Master). Screenshot and live demo now added. | No sprint documentation exists in the repo, so the Sprint 1 to 5 breakdown in your brief cannot be verified. The README also says the team has 6 members, not 5. A `.env` file is committed in this public repo (contents not read). |
| DigiHealth | Spring Boot, React, Kotlin Android. | The only contributor is `IamJesssie` (5 commits). Your contribution cannot be shown, so I recommend not adding it. |
| OAuth2 Integration | Java, a stub README. | Two accounts (`NewbieCoder02` 6, `Mr-cmd-pip` 2). Not portfolio-worthy. |

## 4. Resume (public PDF)
- Shows a **mobile phone number and a street-level address** to anyone with the link (also noted in `PLACEHOLDERS.md`).
- The objective is written for a UI/UX internship only. It does not mention project management, Scrum, Japlearn or MentalEase, so it no longer matches the portfolio's positioning.
- Content is otherwise consistent (Memora, Klase, ReadKomi, WayPointr; five certifications).
- I have not changed it, as instructed. A replacement needs your input.

## 5. Other findings
- The `/about`, `/projects`, `/skills`, `/credentials`, `/contact` routes are rewrites to `/`, so all share one `<title>`. Unique titles per section would need real routes, or accepting one page title.
- `GEMINI.md` and `PLACEHOLDERS.md` are stale (PLACEHOLDERS still says no project has a problem or result, and that the GitHub graph is pending).
- Pushing to `main` deploys to production immediately. The brief says not to deploy without approval, so I recommend working on a branch with a Vercel preview deployment.

## 6. Blockers and questions (answers needed before Phase 3)
1. Is `NewbieCoder02` your account? It authored all of WayPointr and part of OAuth2.
2. Which Memora URL is canonical: `memora-knowledge` or `cardio-gilt`?
3. Klase: what exactly did you design and write? Can you share the Figma file with view access, or paste its link permissions?
4. MentalEase: do you have sprint plans, boards or retrospectives? Without them I will describe only what the repo supports.
5. Japlearn: may I publish excerpts of the Gantt chart, backlog and risk register, with names removed?
6. Resume: do you want a new version (without phone and address) and with PM content? I will not edit the PDF myself.
7. Roles: "Scrum Master" is in your target roles but the site now says "Project Management". Keep both visible?
8. Is the proposed hero headline "I design it, build it, and run the sprint." approved?

## 7. Proposed implementation plan
1. **Phase 1 fixes** (small, low risk): point the Klase repo link at `Klase`, settle the Memora URL, recompress the two images to WebP, fix the 404 landmark, add a `test` script with an axe and Playwright smoke test.
2. **Phase 2:** hero redesign with a featured WayPointr screenshot; replace the carousel with a 3 + 3 project grid and filters; reorganize skills; recheck contrast.
3. **Phase 3 and 4:** reusable case-study layout, then WayPointr, Klase, Japlearn (partly done), ReadKomi, Memora and MentalEase, using only verified evidence and your answers above.
4. **Phase 5 to 7:** leadership section, About rewrite, certifications review, SEO per page, cross-browser tests, and a final before-and-after report.

Work on a `redesign` branch, with commits you can review one by one.
