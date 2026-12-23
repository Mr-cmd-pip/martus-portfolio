// Case-study copy, keyed by project id. Every sentence here is backed by a repo, a test run, or a document the author owns.
// Every field is optional; a section with no data is not rendered.
//   overview: string | goals: string[]
//   contributions: { designed, developed, managed, others }: string[] each
//   process: [{ title, text }] | challenges: [{ challenge, solution }]
//   results: string[] | limits: string[] (honest scope notes)
//   gallery: [{ src, alt, caption, portrait? }]
// Optional, each hidden until filled in (only true, checkable statements):
//   glance: { data }                 one line on what data the project runs on (demo vs real)
//   users: string[]                  who it is for
//   decisions: [{ title, text }]     design decisions and why
//   flows: { text, images: [{ src, alt, caption }] }   user flows and wireframes
//   architecture: { text, caption, steps: [{ label, off?, items: [{ name, note }] }] }   how the pieces fit, top to bottom; off = built but switched off
//   testing: string[]                how it was tested and validated
//   planned: string[]                planned, NOT built
//   lessons: string[] | future: string[]
export const caseStudies = {
  resolve: {
    architecture: {
      text: 'The same screens run on Supabase or on sample data in the browser, through one Repo interface. The rules that matter live in Postgres, not in the client, so a modified client cannot bypass them.',
      caption: 'Resolve. Demo mode never touches live data.',
      steps: [
        { label: 'Screens', items: [{ name: 'React, TypeScript, Tailwind', note: 'TanStack Query and Table; deployed on Vercel' }] },
        { label: 'Data layer', items: [{ name: 'Repo interface', note: 'one contract with two implementations' }] },
        { label: 'Implementations', items: [
          { name: 'Supabase', note: 'live data, sign-in, and a private bucket for attachments' },
          { name: 'Demo mode', note: 'sample data in the browser, its own cache, and a visible banner' },
        ] },
        { label: 'In Postgres (Supabase)', items: [
          { name: 'Row-level security, triggers, privileges', note: 'incident lifecycle, priority matrix, version lock, credential rejection' },
          { name: 'SLA engine in SQL', note: 'time zones, holidays, pause and resume; pg_cron runs it every minute' },
        ] },
        { label: 'Checked by', items: [
          { name: 'Database tests on PGlite', note: 'migrations run in PostgreSQL compiled to WASM, switching roles the way Supabase does' },
          { name: 'A TypeScript copy of the SLA logic', note: 'compared with the SQL results on shared cases' },
          { name: 'Browser tests', note: 'Chromium, Firefox and WebKit, with an axe-core scan' },
        ] },
      ],
    },
    glance: { data: 'Fictional demo data, no real users' },
    overview:
      'Resolve is an IT service desk in the spirit of ServiceNow and Jira Service Management: incidents, assignment groups, SLA clocks, a service catalog, assets, reports, and a knowledge base. It is a portfolio project with no real users and only fictional data. Its point is that the rules that matter (who sees which ticket, which status changes are legal, what a business-hours deadline means) are correct and provable, not just plausible in the interface.',
    goals: [
      'Enforce lifecycle, privacy, and tenant isolation in the database, so a modified client cannot bypass them',
      'Compute SLA deadlines across time zones, holidays, and pauses, and check them against a second implementation',
      'Keep requesters away from internal work notes and from other organisations',
      'Be reviewable with no setup, through a demo mode that never touches live data',
    ],
    contributions: {
      designed: ['Service desk screens: dashboard, sortable incident table, Kanban board where invalid moves are not offered, ticket page, and a phone layout', 'Light and dark themes, checked with an automated accessibility scan'],
      developed: [
        'Postgres rules: row-level security, triggers, and privileges for the incident lifecycle, priority matrix, version lock, and credential rejection',
        'SLA engine in SQL with IANA time zones, holidays, pause and resume, run every minute by pg_cron, cross-checked against a TypeScript copy',
        'Service catalog with approvals and fulfilment, in-app notifications, attachments in a private bucket, assets, and reports',
        'A Repo interface with a Supabase implementation and a browser-only demo implementation',
        'React, TypeScript, Tailwind, and TanStack Query and Table front end, deployed on Vercel',
      ],
      others: ['Solo project'],
    },
    process: [
      { title: 'Phased build', text: 'MVP, then a real backend and auth, an SLA engine, a security review, browser tests, UI refinement, and deployment readiness. The catalog, approvals, notifications, attachments, reports, assets, and people management came after, built the same way.' },
      { title: 'Test against a real database', text: 'Database tests run the migrations in PGlite (PostgreSQL compiled to WASM) and switch roles the way Supabase does. Writing tests against each layer before fixing it was the most productive habit in the project.' },
      { title: 'One UI, two backends', text: 'The same screens run on Supabase or on sample data in the browser. Demo mode has its own cache and a visible banner so it cannot show live data.' },
    ],
    challenges: [
      { challenge: 'The first database version had real defects', solution: 'The baseline tests failed 15 of 33. One blocker: no user could create an incident, because the numbering trigger was blocked by row-level security on its own counter. The version lock could also be bypassed by omitting a column. All were fixed and kept as regression tests.' },
      { challenge: 'A cached ticket could leak between accounts', solution: 'Browser tests showed the demo query cache was shared, so one account\'s internal work notes could appear for the next sign-in. The cache is now separate per account.' },
      { challenge: 'A NULL role silently skipped a guard', solution: 'In one function a user with no role made the check NULL, and IF NULL does not raise, so an administrator of another organisation could have moved a task. Fixed with an explicit coalesce, and every other guard was re-read for the same pattern.' },
      { challenge: 'Earlier claims about the asset tables were wrong', solution: 'Reading the policies showed any agent could write or delete assets. Writes are now locked, with a guard trigger and assign and return functions.' },
    ],
    results: [
      '372 unit and database tests, and 63 browser scenarios on Chromium, Firefox, and WebKit with an axe-core scan; 204 passed, 0 failed against the production build',
      'Schema of 37 tables, 59 row-level security policies, 45 triggers, and 12 migrations',
      'SQL and TypeScript SLA results match on shared cases for Singapore, Manila, London, New York, Sydney, and DST gaps and overlaps',
    ],
    limits: [
      'No real users or traffic; all data is fictional and nothing here estimates business impact.',
      'Database tests run on PGlite with stubbed auth and storage, not on Supabase itself, and no screen-reader session has been done.',
      'In-app notifications only, no email; the phone layout scrolls the incident table sideways; the live Supabase smoke checks cannot currently be rerun because that dev project was deleted.',
    ],
    gallery: [
      { src: '/images/projects/resolve.webp', alt: 'Resolve service desk dashboard', caption: 'Dashboard' },
      { src: '/images/projects/resolve-board.webp', alt: 'Resolve Kanban board with lifecycle rules', caption: 'Kanban board' },
      { src: '/images/projects/resolve-ticket.webp', alt: 'Resolve ticket page', caption: 'Ticket page' },
      { src: '/images/projects/resolve-mobile.webp', alt: 'Resolve on a phone', caption: 'Mobile layout', portrait: true },
    ],
  },

  waypointr: {
    architecture: {
      text: 'There is no server. The data is generated at build time and the whole planner runs in the browser.',
      caption: 'WayPointr. Counts are from the Dec 2, 2026 snapshot.',
      steps: [
        { label: 'Source data', items: [{ name: 'OpenStreetMap exports', note: 'ODbL 1.0; the current snapshot was generated Dec 2, 2026' }] },
        { label: 'Build step', items: [{ name: 'Data pipeline', note: 'turns the exports into static JSON: 154 routes, 2,727 stops, 186 places, 4,011 landmarks' }] },
        { label: 'In the browser', items: [
          { name: 'Planner modules', note: 'graph, priority queue, schedule and fare models, covered by unit tests (the whole suite is 119 tests in 14 files)' },
          { name: 'Map and panels', note: 'MapLibre GL map, route browser, trip planner and terminals; a bottom sheet on phones' },
        ] },
        { label: 'Shipped as', items: [
          { name: 'Installable PWA', note: 'service worker, and hash routing so it runs on GitHub Pages' },
          { name: 'GitHub Actions', note: 'typecheck, tests and production build on every push' },
        ] },
      ],
    },
    glance: { data: 'OpenStreetMap snapshot generated Dec 2, 2026' },
    overview:
      'Getting around Cebu by jeepney, bus, or ferry usually means asking people which route to take. WayPointr puts the routes on one map and plans a trip between two places, including transfers and ferry legs between Cebu and Bohol.',
    goals: [
      'Browse every route on a map without an account or a backend',
      'Plan a trip from point A to point B across jeepney, modern jeepney, bus, provincial bus, and ferry',
      'Be honest about uncertainty: estimates are labelled "est." and unverified fares are marked',
      'Work on a phone and keep working with a poor connection',
    ],
    contributions: {
      designed: ['Layout of the map, route browser, trip planner, and terminals views, with a bottom sheet on mobile', 'Light and dark themes checked by a contrast audit script'],
      developed: [
        'Trip planner: graph, heap, schedule, and fare modules, covered by unit tests',
        'Map and route layers with MapLibre GL',
        'Data pipeline that turns OpenStreetMap exports into static JSON the app loads',
        'Installable PWA with a service worker; hash routing so it runs on GitHub Pages',
        'GitHub Actions workflow that runs typecheck, tests, and build',
      ],
      others: ['Solo project: all 12 commits are mine (Nov 28 – Dec 3, 2026)'],
    },
    process: [
      { title: 'Data first', text: 'Route and stop data comes from OpenStreetMap and is generated into static files, so the app needs no server. The current snapshot has 154 routes, 2,727 stops, 186 places, and 4,011 landmarks (generated Dec 2, 2026, ODbL 1.0).' },
      { title: 'Planner as pure modules', text: 'The planner is split into a graph, a priority queue, a schedule model, and a fare model, so each piece can be tested without a browser.' },
      { title: 'Ship with checks', text: 'CI runs the typecheck, the test suite, and the production build on every push. A separate script audits colour contrast.' },
    ],
    challenges: [
      { challenge: 'Fares are not fully known for every mode', solution: 'Jeepney and bus fares use the LTFRB matrix effective Sep 28, 2026. Ferry and city-bus fares are marked unverified in the interface, and a "Report a correction" link is on the page.' },
      { challenge: 'Travel times are estimates, not timetables', solution: 'Every time the planner produces is labelled "est." so it is never read as a schedule.' },
      { challenge: 'A small control panel on a phone', solution: 'On mobile the map takes the full screen and the controls sit in a draggable bottom sheet with four tabs: Routes, Plan, Terminals, Saved.' },
    ],
    results: [
      '119 unit tests across 14 test files pass; the typecheck is clean; the contrast audit reports 0 failures (run Dec 13, 2026)',
      'Lighthouse on the live site (mobile, simulated throttling, 6 runs on Dec 13, 2026): Performance 94–98, LCP 1.1–1.4 s, layout shift at or below 0.011',
      'Live demo plans real trips, for example SM City Cebu to Tubigon Transport Terminal with three options and a ferry leg',
    ],
    limits: ['Lighthouse scores are lab results on a throttled, simulated phone; real devices and networks will vary. The map library is about 300 kB gzipped and loads after the route list so the panel appears first.'],
    gallery: [
      { src: '/images/projects/waypointr.webp', alt: 'WayPointr map of Cebu transit routes with the route list sidebar', caption: 'Route browser' },
      { src: '/images/projects/waypointr-plan.webp', alt: 'WayPointr trip plan from SM City Cebu to Tubigon Transport Terminal showing three options and the ferry leg on the map', caption: 'Trip planner' },
      { src: '/images/projects/waypointr-mobile.webp', alt: 'WayPointr on a phone: map above, a bottom sheet with the trip planner form below', caption: 'Mobile layout', portrait: true },
    ],
  },

  freq: {
    glance: { data: 'Live site uses Jamendo Creative Commons tracks; screenshots here use the built-in offline demo catalog' },
    overview:
      'Freq is a web music player that pairs a browsable catalog with lyrics that follow the song word by word. It only streams audio its sources allow (Creative Commons tracks from Jamendo), and every lyric view says where the lyrics came from and how well they are synced.',
    goals: [
      'Play full-length tracks in the browser with search, queue, crossfade, and a full-screen player',
      'Show lyrics in sync, and say in words whether the timing is word-synced, line-synced, or not synced',
      'Keep every API key on the server and never rip or scrape audio',
      'Install as a PWA and run the API and database on one Cloudflare Pages project',
    ],
    contributions: {
      designed: ['Layout of the home, search, library, queue, and full-screen player, with a focus mode and an immersive lyrics view'],
      developed: [
        'Lyrics engine: LRC, Enhanced LRC, and TTML parsers, a word-timing estimator for line-only sources, and a playback clock the lyrics follow',
        'Hono API on a Cloudflare Pages Function with D1, a provider layer (Jamendo, MusicBrainz, LRCLIB, optional Musixmatch), and cached lookups',
        'Spotify sign-in with PKCE; refresh tokens are stored AES-GCM encrypted and sessions are hashed bearer tokens',
        'Library: likes, saved albums, drag-to-reorder playlists, and history',
        'Service worker for the app shell, and local-file playback with the user\'s own lyric files',
      ],
      others: ['Solo project: all 28 commits are mine (Dec 18, 2026)'],
    },
    process: [
      { title: 'Lyrics as one normalized shape', text: 'Every source is parsed into the same structure of lines and words with a sync-quality label, so the lyrics view does not care where they came from. Line-only timing gets estimated word timings, and is labelled as estimated.' },
      { title: 'Keys stay on the server', text: 'The browser only calls /api. Provider calls, secrets, and the lyrics fallback chain (cache, LRCLIB, then Musixmatch if keyed) run in the Pages Function.' },
      { title: 'Measure, then fix', text: 'An animated blur backdrop was measured at about 11 fps against 60 fps without it under software compositing, so it was replaced with gradient blobs stepped at about 4 Hz.' },
    ],
    challenges: [
      { challenge: 'Lyric timing differs by source', solution: 'Parsers cover word-timed TTML, Enhanced LRC, LRC, and plain text. The panel states the sync quality and the source, and lets the listener nudge timing in 0.1 s steps.' },
      { challenge: 'Cloudflare D1 has no transactions and Workers Free has a 10 ms CPU limit', solution: 'Multi-step writes are ordered so a partial failure is harmless. Email passwords were dropped for Spotify sign-in because a safe password hash costs more CPU than the limit allows.' },
      { challenge: 'Spotify\'s developer tier is restricted', solution: 'Spotify results are never put in the shared cache, the 403 and 429 cases are surfaced with their likely causes, and Spotify stays off if its settings are invalid.' },
    ],
    results: [
      '124 unit and API tests across 12 files pass (run Dec 18, 2026)',
      'Per the project QA report: Chromium end-to-end 78 of 78 and WebKit 75 of 75, with no axe violations on the screens the suite visits; Firefox 74 of 75, with the one failure passing 3 of 3 when repeated alone',
    ],
    limits: [
      'Not verified against live services: Spotify login and playback, Musixmatch. Spotify playback needs Premium, and only allow-listed users can sign in while the Spotify app is in Development Mode.',
      'Lighthouse performance on the live site was 64–78 on mobile for catalog pages (stage 5 build), below the 90 target. The cause was slow third-party cover images; later fixes were not re-measured.',
      'Screenshots use the offline demo catalog, not real artists.',
    ],
    gallery: [
      { src: '/images/projects/freq.webp', alt: 'Freq home screen with the lyrics panel open beside a demo track list and the player bar', caption: 'Home with word-synced lyrics (demo catalog)' },
      { src: '/images/projects/freq-player.webp', alt: 'Freq full-screen player with artwork, seek bar, and controls on a purple backdrop', caption: 'Full-screen player (demo catalog)' },
    ],
  },

  marginalia: {
    glance: { data: 'No accounts or database; rooms live in server memory' },
    overview:
      'Marginalia is a draw-and-guess game for 2 to 12 friends. The host shares an invite link, one player draws one of three offered words, and the others guess in the chat. The server owns the game: the word, the timer, the turns and the scores.',
    goals: [
      'Get friends into a private room from one link, with no sign-up',
      'Keep the secret word off the screens of players who are still guessing',
      'Keep every canvas showing the same drawing',
      'Survive a refresh or a bad signal without losing a seat or a score',
    ],
    contributions: {
      designed: ['School-notebook look for the home, lobby, game and results screens, with phone layouts for portrait and landscape'],
      developed: [
        'Node.js, Express and Socket.IO server that runs rooms, turns, hints and scoring',
        'Canvas with brush, eraser, fill, 12 colors, 4 sizes, undo and clear, synced live',
        'Guess checking that reports close guesses privately and hides messages that give the word away',
        'Input validation, rate limits per connection and per IP address, and security headers',
      ],
      others: ['Solo project, built with Claude Code as an AI coding assistant: all 8 commits are mine and co-authored by Claude (Dec 22, 2026)'],
    },
    process: [
      { title: 'Phased build', text: 'Rooms and lobby, canvas sync, turns with words and a timer, guessing and scoring, reconnects and mobile, then polish and deployment.' },
      { title: 'One drawing model on both sides', text: 'The server and the browsers run the same stroke-history code on the same events, so their canvases stay identical.' },
      { title: 'Server decides', text: 'Each player gets their own view of the room, so the word is only sent to those allowed to see it.' },
    ],
    challenges: [
      { challenge: 'A refused drawing event leaves one canvas out of step', solution: 'The server sends that player the real history and refuses more drawing until the browser confirms it has it.' },
      { challenge: 'A guess or chat message can leak the word', solution: 'Messages that contain the word or nearly spell it are not relayed, and players who already guessed talk only among themselves.' },
      { challenge: 'Phones drop the connection', solution: 'A dropped player is skipped after 10 seconds and keeps their seat and score for 60.' },
    ],
    results: ['31 unit and server tests pass (run Dec 23, 2026)'],
    limits: [
      'Hosted on a free plan that sleeps after 15 minutes without traffic, so the first visit can take about a minute.',
      'Rooms are kept in the memory of a single server, so a restart or new release ends games in progress.',
      'Drawing needs a mouse, pen or touch screen; the rest of the game works from the keyboard.',
    ],
    gallery: [
      { src: '/images/projects/marginalia.webp', alt: 'Marginalia from a guesser: a drawing of a house, a blank five-letter word and wrong guesses in the chat', caption: 'Guessing' },
      { src: '/images/projects/marginalia-drawing.webp', alt: 'Marginalia from the drawer: the word house, the canvas, tools and colors', caption: 'Drawing' },
    ],
  },

  chronos: {
    glance: { data: 'No accounts or server; progress is saved in the browser' },
    overview:
      'Chronos is a browser game that teaches Git. You type commands into a terminal to repair broken timelines, watch the commits and branches on a map, and get hints from a robot called Pip. The repository is simulated, so nothing on your computer is touched.',
    goals: [
      'Practice Git by typing the commands, not by picking answers',
      'Show what each command does to commits, branches and files',
      'Accept any route that reaches the goal, judged by the result and not by the messages',
    ],
    contributions: {
      developed: [
        'Git simulation in plain JavaScript: staging, commits, branches, merge and conflicts, rebase, revert, stash, reflog, and a simulated remote',
        'Eight missions and a sandbox, with three levels of hints, stars, badges, move targets and timed challenges',
        'Terminal with Tab completion, a timeline map, a file panel, undo, and saved unfinished missions',
      ],
      others: ['Solo project, built with Claude Code as an AI coding assistant (commits dated Dec 23, 2026)'],
    },
    process: [
      { title: 'Engine apart from the screen', text: 'The simulation has one entry point that takes a repository and a command line and returns a new repository, without changing the old one.' },
      { title: 'Missions as data', text: 'Each mission is a setup, a list of goals and hints. Tests check that no mission starts already won and that following its exact-command hints wins it.' },
    ],
    challenges: [
      { challenge: 'Players should be able to take a mistake back', solution: 'The whole repository, remote included, is one plain object, so undo is a list of earlier copies.' },
      { challenge: 'A goal could be faked with look-alike files', solution: 'Missions about recovering or merging a commit look for that exact commit.' },
    ],
    results: ['92 engine and level tests pass (run Dec 23, 2026)'],
    limits: [
      'It is a simulation of Git, not Git itself: one flat folder, and one command at a time with no pipes.',
      'Not included: cherry-pick, tags, config, and reverting merge commits. Rebase has no -i or --onto.',
      'Undo and reset are game features; they also reverse a push, which real Git cannot do that easily.',
    ],
    gallery: [
      { src: '/images/projects/chronos.webp', alt: 'Chronos sandbox: a timeline map with a merged branch, the terminal with Git output, and the file panel', caption: 'Sandbox after a merge' },
      { src: '/images/projects/chronos-menu.webp', alt: 'Chronos mission list with the first mission unlocked and the rest locked', caption: 'Missions' },
    ],
  },

  'japlearn-2': {
    overview:
      'Japlearn 2.0 is the second iteration of a Japanese learning platform, built for the IT411 Capstone 2 course by a team of five. I was the Project Manager.',
    contributions: {
      managed: [
        'Project management plan (SPMP): scope, milestones, roles, and communication plan',
        'Risk register with probability and impact scoring, kept in a shared Google Sheet; I am the owner of the three listed risks',
        'Budget',
        'Weekly team meeting and weekly adviser consultation',
        'Re-baselined the plan after the MVP validation results',
      ],
      others: ['The other four members covered front end, back end, UI/UX, documentation, and QA/testing, per the SPMP role table'],
    },
    process: [
      { title: 'Planning to MVP', text: 'Group planning began in February 2026; the SPMP records formal project initiation on Apr 28, and MVP development and deployment by May 29.' },
      { title: 'MVP validation', text: 'Sep 23 – Oct 4, 2026 with 29 students and one instructor. Conversational response scored 73% against a 75% target, so it became the main refactoring priority.' },
      { title: 'Re-plan', text: 'Findings were due Oct 12; the refactor and the updated SRS, SDD, and SPMP followed by Oct 17.' },
      { title: 'Final validation', text: 'Planned for Nov 9–20, run Nov 13 – Dec 4, 2026 with 32 students and one instructor. Final defense was scheduled for Dec 11–12.' },
    ],
    challenges: [
      { challenge: 'Conversational accuracy below target at the MVP stage (risk R1)', solution: 'The team shifted requirements and design toward a proficiency-based conversational progression, then re-validated.' },
      { challenge: 'Validation participant availability (risk R2) and the deadline (risk R3)', solution: 'Final validation was planned for Nov 9–20 and ran Nov 13 – Dec 4. Documentation, implementation, and testing ran in parallel to hold the defense date.' },
    ],
    limits: ['I did not write the production code. My contribution is planning, risk, budget, and coordination. Team documents are linked on this page; teammate names are left out on purpose.'],
  },

  klase: {
    overview:
      'Klase is a learning management system with three roles (student, instructor, administrator) built for an Information Management 2 course. I worked on the interface and on the app itself.',
    goals: [
      'Cover the original five requirements: authentication, course management, enrollment, assignment submission, and discussion forums',
      'Give each role its own dashboard',
      'Match the interface to the "Redesign" frames in the Figma file',
    ],
    contributions: {
      designed: ['The UI/UX in Figma: the original design and the "Redesign" frames that the current app follows (the repo README points to them)'],
      others: ['Team project with two classmates; the repository has contributions from all three'],
    },
    process: [
      { title: 'Plan', text: 'Functional requirements document, a Gantt chart with an owner per task, and an entity relationship diagram in Figma, all kept with the repo.' },
      { title: 'Build', text: 'Django 5.1 with Bootstrap and custom CSS, PostgreSQL in production. The scope grew from five requirements to quizzes, flashcards, a planner, study groups, messaging, support tickets, and an administration area.' },
      { title: 'Design parity QA', text: 'A pass that compared the live pages with the Figma frames for copy, button alignment, and error pages.' },
    ],
    results: [
      'Button alignment checked on 45 pages at 1440, 768, and 390 px: no misaligned groups in the shared button component',
      'All 7 error pages checked at 1440 and 390 px: no overflow',
      'Test suite of 275 tests passed at the time of that QA pull request',
    ],
    limits: ['A few Figma designs have no matching screen yet; the known gaps are listed in the pull requests.'],
  },

  readkomi: {
    overview:
      'ReadKomi is an ad-free reader for manga, manhwa, and manhua that uses the public MangaDex API. It is an unofficial, non-commercial client.',
    goals: [
      'Fast browsing and a comfortable reader on desktop and mobile',
      'Follow MangaDex usage rules instead of hammering the API',
      'Keep a library and history on the device without accounts',
    ],
    contributions: {
      designed: ['Browse, series, and reader screens with filters, light/dark theme, and three reader modes'],
      developed: [
        'Server-side proxy routes so the browser never calls MangaDex directly',
        'Token-bucket rate limit of about 5 requests per second and a 35-per-minute limit on at-home lookups',
        'Per-request Content-Security-Policy with a script nonce, plus security headers',
        'Library and reading history in localStorage',
        'Mature content hidden by default and a blocklist for takedown requests',
      ],
      others: ['Solo project: all 8 commits are mine (Nov 19 – Dec 9, 2026)'],
    },
    challenges: [
      { challenge: 'Using a third-party API responsibly', solution: 'Rate limiting, route-specific caching, a descriptive User-Agent, and reporting results to MangaDex@Home.' },
      { challenge: 'A proxy that could fetch arbitrary URLs', solution: 'IDs and parameters are validated, and the page proxy only fetches from MangaDex@Home hosts.' },
    ],
    results: ['20 unit tests in 5 files pass (validation, proxy headers, URL builder, rate limiter, theme)'],
    gallery: [
      { src: '/images/projects/readkomi-browse.webp', alt: 'ReadKomi browse page with filters on the left and a grid of manga covers', caption: 'Browse' },
      { src: '/images/projects/readkomi-series.webp', alt: 'ReadKomi series page with cover, synopsis, tags, and chapter list', caption: 'Series page' },
    ],
  },

  lore: {
    architecture: {
      text: 'Everything happens on the device. One shared renderer draws the slides, so the viewer and every export look the same.',
      caption: 'Lore. Nothing is uploaded.',
      steps: [
        { label: 'Your files', items: [{ name: 'Exports you already own', note: 'Spotify, Discord, GitHub, Netflix, ChatGPT, YouTube, Letterboxd, Strava, or any CSV or spreadsheet' }] },
        { label: 'In the browser', items: [{ name: 'Web-worker parsers', note: 'eight platforms, plus a column mapper for any CSV or spreadsheet' }] },
        { label: 'On the device', items: [{ name: 'IndexedDB', note: 'only normalized records (time, platform, a name, a count); message text is never kept' }] },
        { label: 'Analytics', items: [{ name: 'Deterministic engine', note: 'rule-based, with seeded generators, so the same data always gives the same slides' }] },
        { label: 'Rendering', items: [{ name: 'One shared slide renderer', note: 'drives the viewer and the PNG, video and PDF exports in 9:16, 1:1, 4:5 and 16:9' }] },
        { label: 'Accounts and sharing', off: true, items: [{ name: 'Supabase accounts, sync and share links', note: 'built and tested, but never run against a live project' }] },
      ],
    },
    glance: { data: 'Synthetic demo data; private beta, no real users yet' },
    overview:
      'Lore turns the data exports you already own into a Wrapped-style, swipeable recap, entirely in your browser. Year-in-review recaps exist only where a company chooses to build one, and they ask you to trust that company with more data. Lore asks whether the recap can be made where the data already is, with nothing sent anywhere. It is a private beta with no real users yet, and every figure here comes from synthetic demo data.',
    goals: [
      'Keep every file on the device: parse in the browser, store in IndexedDB, upload nothing',
      'Never add up numbers that are not comparable (minutes, messages and films stay in their own units)',
      'Make labels such as "Night Owl" descriptions of data, with the rule and the numbers visible',
      'Export the same recap as PNG, video, or PDF in several aspect ratios',
    ],
    contributions: {
      designed: [
        'Recap slides in the story format: one idea per slide, a colour and motif per platform',
        'Import studio with a step-by-step flow, a preview before anything is saved, and diagnostics for duplicates and skipped rows',
        'Export Studio with live preview, and native layouts for 9:16, 1:1, 4:5 and 16:9',
      ],
      developed: [
        'Web-worker parsers for Spotify, Discord, GitHub, Netflix, ChatGPT, YouTube, Letterboxd and Strava, plus a column mapper for any CSV or spreadsheet',
        'Deterministic analytics engine: Life Lore (a chaptered cross-platform story), Timeline, Lore vs. Lore (refuses unfair comparisons), Lore Identity, and Loreprint (seeded generative art)',
        'One shared slide renderer used by the viewer and by the PNG, video, and PDF exports',
        'Optional Supabase accounts, sync, and share links, built and tested but switched off in beta and production builds',
        'Next.js, React, TypeScript, and Tailwind front end, deployed on Vercel',
      ],
      others: ['Solo project, built with Claude Code as an AI coding assistant'],
    },
    process: [
      { title: 'Privacy sets the design', text: 'Each visual question went through one rule: if a design needs data we would rather not keep, change the design. Only normalized records (time, platform, a name, a count) are stored, and message text is never kept.' },
      { title: 'Deterministic by design', text: 'Analytics are rule-based and recaps use seeded generators, so the same data always gives the same slides. That made screenshot and visual-regression tests possible, with motion frozen in test mode.' },
      { title: 'Claims backed by checks', text: 'The status, limits, and release gates are written down in the repository. The first version of the help text said ChatGPT conversation titles are never stored. A storage and network check with marker strings showed they are, locally, and the text was corrected.' },
    ],
    challenges: [
      { challenge: 'Large imports failed silently', solution: 'Imports above about 120,000 records overflowed the call stack because of Math.min(...array). Benchmarking from 10,000 to 1,000,000 records found it. A loop-based extent function fixed it, with a regression test on a 1M-record fixture.' },
      { challenge: 'ZIP bombs', solution: 'A first pre-check trusted the sizes a ZIP declares, which an attacker controls. Entries are now inflated as a stream and aborted at the real size, tested with a 30 MB entry forged to claim 1 KB.' },
      { challenge: 'One 9:16 card looked wrong in other ratios', solution: 'Square, 4:5, and wide exports have their own compositions that share one renderer. A geometry test renders every slide at four ratios and fails on text outside the frame or overlapping.' },
      { challenge: 'Video export differs per browser', solution: 'The container is chosen from what the browser can really record, the recorded length is checked with a warning, and browsers without MediaRecorder get an honest "unavailable" message.' },
    ],
    results: [
      '233 unit tests pass (17 skipped), covering parsers, analytics, security, hostile inputs, and database row-level security on PGlite',
      'Parse-to-preview timing on an Apple M1 with synthetic data: 100k records in 0.27 s, 1M in 2.5 s (about 370 MB main-thread peak)',
      'Playwright end-to-end tests across Chromium, Firefox, WebKit, and a mobile viewport, with automated accessibility scans',
    ],
    limits: [
      'Only the ChatGPT importer has been checked against a real export; the other seven are fixture-tested and labelled Experimental',
      'Accounts, sync, and share links have never run against a live Supabase project, so they are off',
      'No testing on physical devices yet; video and PDF export are experimental and depend on the browser',
    ],
    gallery: [
      { src: '/images/projects/lore-import.webp', alt: 'Lore import studio showing a Spotify file detected with a preview of records, duplicates, and date range', caption: 'Import studio' },
      { src: '/images/projects/lore-dashboard.webp', alt: 'Lore dashboard with demo data', caption: 'Dashboard' },
      { src: '/images/projects/lore-compare.webp', alt: 'Lore vs. Lore comparison of two periods', caption: 'Lore vs. Lore' },
      { src: '/images/projects/lore-studio.webp', alt: 'Lore Export Studio with a 9:16 preview, aspect ratio and resolution options, and slide list', caption: 'Export Studio' },
    ],
  },

  memora: {
    architecture: {
      text: 'AI is a helper, not an author: it drafts, and nothing is saved until the user approves the preview.',
      caption: 'Memora.',
      steps: [
        { label: 'Input', items: [
          { name: 'Notes', note: 'Markdown editor with autosave' },
          { name: 'Uploaded files', note: 'PDF, Word, PowerPoint, Markdown, text, images, ZIP; checked by content, up to 4 MB' },
        ] },
        { label: 'AI generation', items: [
          { name: 'Gemini, then its cheaper model, then Claude', note: 'refusals and safety blocks are never retried on another provider; per-user limits and a usage log' },
          { name: 'Capped requests', note: '60,000 characters each; longer files are processed by page range, never silently cut' },
        ] },
        { label: 'Preview', items: [{ name: 'Drafted flashcards', note: 'saved only after the user approves them' }] },
        { label: 'Storage', items: [{ name: 'Prisma and SQLite', note: 'notes, decks and cards, with private, unlisted or public sharing' }] },
        { label: 'Review', items: [{ name: 'Spaced repetition', note: 'an SM-2 variant with four confidence ratings' }] },
      ],
    },
    overview:
      'Memora is a study workspace: write notes, turn notes or uploaded files into drafted flashcards, and review them with spaced repetition.',
    goals: [
      'Keep the AI as a helper: its output is always a preview that I approve before anything is saved',
      'Calm, readable interface for long study sessions',
      'Share notes and decks without making anything public by accident',
    ],
    contributions: {
      designed: ['Design system built around an index-card identity, documented in the repo', 'Study, review, dashboard, and community screens'],
      developed: [
        'Notes editor with Markdown and autosave; decks and cards; study modes',
        'Spaced repetition: an SM-2 variant with four confidence ratings',
        'AI generation with Google Gemini and an automatic Claude fallback, with per-user limits and a usage log',
        'Uploads (PDF, Word, PowerPoint, Markdown, text, images, ZIP) checked by content, up to 4 MB',
        'Private, unlisted, and public sharing, explore, ratings, reports, and moderation tools',
      ],
      others: ['Solo project: 72 commits, Dec 3 – Dec 10, 2026'],
    },
    challenges: [
      { challenge: 'AI providers fail or refuse', solution: 'Requests go to Gemini first, then its cheaper model, then Claude. Refusals and safety blocks are never retried on another provider.' },
      { challenge: 'Long documents', solution: 'Each request is capped at 60,000 characters and longer files are processed by page range, never silently truncated.' },
    ],
    results: ['271 tests across 26 files pass (5 live-AI tests are skipped without API keys)', 'A written audit and a design-system guide live in the repository'],
  },

  mentalease: {
    overview:
      'MentalEase is a mental wellness web app: a daily mood log, mood history, a reflective journal, and a community feed. It was built by a team of five for a course project.',
    contributions: {
      managed: [
        'Scrum Master for the team of five (two developers, a Product Owner, a Business Analyst, and me)',
        'Ran five two-week sprints (Sep 22 – Nov 30, 2025) and prepared the sprint planning, review and retrospective reports',
      ],
      others: ['Developers built the Django and Supabase application'],
    },
    process: [
      { title: 'Sprint 1 (Sep 22 – Oct 5)', text: 'Repository and hosting setup, student sign-up and login, campus hotlines and wellness links.' },
      { title: 'Sprint 2 (Oct 6 – 19)', text: 'Mood logging with history and charts, and journaling.' },
      { title: 'Sprint 3 (Oct 20 – Nov 2)', text: 'Anonymous posting and a community feed with reactions and comments.' },
      { title: 'Sprint 4 (Nov 3 – 16)', text: 'Admin dashboard with post moderation, action logging and a resource manager.' },
      { title: 'Sprint 5 (Nov 17 – 30)', text: 'Live resource updates, search and filters, anonymous posting edge cases and password recovery.' },
    ],
    limits: [
      'The live demo needs sign-in: it opens on a login page, so you need to sign up to see the app.',
    ],
  },
};
