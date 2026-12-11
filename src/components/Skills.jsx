import { siteData } from '../data/portfolio';

/** Skills set like a timetable: category on the left, what's in it on the right. */
export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Skills</p>
              <h2 id="skills-heading" className="font-display text-4xl text-ink sm:text-5xl">
            Skills &amp; Practices
          </h2>
          <p className="mt-4 text-muted">
            My toolkit includes languages, frameworks, databases, and workflows, along with AI-assisted
            development tools I use.
          </p>
        </div>

        <dl className="mt-12 border-t border-line">
          {siteData.skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <dt className="font-display text-xl text-ink">{group.category}</dt>
              <dd>
                <ul role="list" className="flex flex-wrap gap-x-6 gap-y-1 text-ink-soft">
                  {group.items.map((item) => (
                    <li key={typeof item === 'string' ? item : item.name}>
                      {typeof item === 'string' ? item : item.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
