import Reveal from './Reveal';

/** Swiss section: mono index label, big heading, hairline rule. Children sit on the 12-column grid. */
export default function Section({ id, title, aside, actions, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 md:py-20">
      <Reveal className="page">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line pb-4 md:mb-10">
          <div className="flex items-baseline gap-4">
            <h2 id={`${id}-title`} className="t-h1">{title}</h2>
            {aside && <p className="t-label hidden text-muted sm:block">{aside}</p>}
          </div>
          {actions}
        </header>
        {children}
      </Reveal>
    </section>
  );
}
