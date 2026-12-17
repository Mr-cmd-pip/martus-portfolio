/** Top-to-bottom flow for "Technical architecture". Each step is a labelled row of boxes; a step with `off: true` is drawn dashed
 *  (built but switched off). It is a real ordered list, so a screen reader reads it as steps; the arrows are decoration. */
export default function ArchDiagram({ steps, caption }) {
  return (
    <figure className="flex flex-col gap-3">
      <ol className="flex flex-col">
        {steps.map((s, i) => (
          <li key={s.label}>
            {i > 0 && <div aria-hidden="true" className="t-label-sm py-1.5 text-center text-muted sm:pl-40 sm:text-left">↓</div>}
            <div className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
              <p className="t-label-sm pt-2 text-muted">{s.label}{s.off && <span> · switched off</span>}</p>
              <ul className="flex flex-wrap gap-3">
                {s.items.map((x) => (
                  <li key={x.name} className={`min-w-[12rem] flex-1 border px-3 py-2 ${s.off ? 'border-dashed border-control text-muted' : 'border-control'}`}>
                    <p className="t-base font-medium">{x.name}</p>
                    {x.note && <p className="t-label-sm mt-1 text-muted">{x.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="t-label-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
