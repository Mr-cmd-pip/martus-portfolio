# Still placeholder or unverified

**Content only you can supply (nothing is invented; empty fields are hidden on the site)**
- Projects: **DigiHealth** and **Discord Bots** are not in `src/data/projects.js`.
- Screenshots: MentalEase and Klase have none. Other projects have one each (carousel supports more).
- Case-study text: no project has `problem`, `solution`, `result`, `team` or `timeline`.
- Dates: leadership roles (except Klase) and all certifications have no dates.
- Experience, awards, volunteer entries, "now building/learning", "learning" skills: lists are empty.
- Testimonials, blog/notes, GitHub contribution graph: not built (cut for the Dec 20 deadline).

**Needs your action**
- Contact form: set `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` in Vercel (see README). Until then it shows "email directly".
- Vercel Analytics: switch on in the project settings.
- New OG image (1200×630): replace `public/og-preview.png`. SVG logo / favicon: replace `public/favicon.svg`.
- Resume PDF contains a phone number and address and is public. Replace it if you want that removed.
- Copy to review: hero subtitle, About paragraphs and headings are drafted from your data. Confirm "Bot developer" role label.

**Known limits**
- Rate limiting is per server instance (best effort).
- Figma control-border colors are lighter than the shipped `--c-control` (code fails neither contrast check; Figma would).
- Not tested on real low-end phones.
