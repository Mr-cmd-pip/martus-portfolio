# Assets and information only you can supply

Nothing below is shown on the site as a placeholder. Each item is hidden until it exists.

## Most useful

1. **A portrait photograph** you want published. `about.portrait` in `src/data/about.js` is `null`, and the section is laid out to work without one.
2. **Klase's original design.** Export Figma frames `Login - Desktop` (2:3) and `Dashboard - Student` (4:2) as PNG at 2x. They are hidden layers, so they could not be exported for you. With them, the case study can show a true before and after.
3. **Klase redesign extras.** Export `13 — Responsive Designs`, `06 — Design System` and `04 — User Flows`. The Figma Starter plan's tool limit stopped the export. `User Research` and `Low-Fidelity Wireframes` pages say "Planned. Not designed yet", so they are not used.
4. **Early wireframes or sketches** for Resolve, Lore, Chronos or WayPointr, if any exist. No "research" section is shown because there is no research material.
5. **Lessons learned**, in your words, for the four selected projects. The template shows a `lessons` list when you add one.

## Please confirm

- **Klase "Documentation Lead"**: taken from your brief. The résumé PDF says "UI/UX Designer" and "co-authored the functional requirements".
- **Klase design frame**: it shows a sample person's name. Swap the frame if that name should not appear.
- **Prototyping** is not listed under skills: no verified prototype was found. Add it in `src/data/skills.js` if you have one.
- **Wireframing** and **User flows** are listed (they are on your résumé) but have no project link. Name the project that shows them.
- **Personal interests and availability** wording in `src/data/about.js`.
- **Resolve test counts**: the site and résumé say 372 unit and database tests; the Resolve repo's case study now says 384.
- **Chronos**: the repository is private, so no GitHub link is shown.

## Optional

- A screenshot for Discord Bots (`node scripts/images.mjs discord-bots=shot.png`, then set `screenshot`).
- A real short recording for Resolve and WayPointr.
- Awards or volunteer entries (`src/data/awards.js`, `volunteer.js`); formal work experience (`experience.js`) appears at the top of the timeline.
