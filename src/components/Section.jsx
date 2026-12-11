import Reveal from './Reveal';

/** Swiss section: mono index label, big heading, hairline rule. Children sit on the 12-column grid. */
export default function Section({ id, num, title, aside, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
      <Reveal className="page">
        <header className="mb-12 flex items-end justify-between gap-6 border-b border-line pb-4 md:mb-16">
          <div className="flex flex-col gap-4">
            <p className="t-label text-muted">{num}</p>
            <h2 id={`${id}-title`} className="t-h1">{title}</h2>
          </div>
          {aside && <p className="t-label hidden text-muted sm:block">{aside}</p>}
        </header>
        {children}
      </Reveal>
    </section>
  );
}
