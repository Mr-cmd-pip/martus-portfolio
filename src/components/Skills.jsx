import { siteData } from '../data/portfolio';

/** Skills as an inventory: one slot per category, each item a labelled square. */
export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <h2 id="skills-heading" className="font-display text-3xl text-ink sm:text-4xl">
          Skills &amp; Practices
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          My toolkit includes languages, frameworks, databases, and workflows, along with AI-assisted
          development tools I use.
        </p>

        <dl className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteData.skills.map((group) => (
            <div key={group.category} className="slot">
              <dt className="slot-title">{group.category}</dt>
              <dd className="p-3">
                <ul role="list" className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const name = typeof item === 'string' ? item : item.name;
                    return (
                      <li key={name} className="chip">
                        {name}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
