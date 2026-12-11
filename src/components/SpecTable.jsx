/**
 * Row table on the 12-column grid. Columns: [{ key, label, span, strong }] with span out of 12.
 * Semantics come from ARIA roles so the layout can collapse to stacked rows on mobile.
 */
const SPANS = { 1: 'md:col-span-1', 2: 'md:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7', 8: 'md:col-span-8' };

export default function SpecTable({ label, columns, rows }) {
  return (
    <div role="table" aria-label={label}>
      <div role="rowgroup" className="hidden md:block">
        <div role="row" className="grid-12 border-b border-line pb-2">
          {columns.map((c) => (
            <div key={c.key} role="columnheader" className={`t-label-sm text-muted ${SPANS[c.span]}`}>{c.label}</div>
          ))}
        </div>
      </div>
      <div role="rowgroup">
        {rows.map((r, i) => (
          <div key={i} role="row" className="grid-12 gap-y-1 border-b border-line py-5">
            {columns.map((c) => (
              <div key={c.key} role="cell" className={`col-span-4 sm:col-span-12 ${SPANS[c.span]} ${c.strong ? 't-h3' : 't-base text-muted'}`}>
                <span className="t-label-sm mb-1 block text-muted md:hidden">{c.label}</span>
                {c.render ? c.render(r) : r[c.key] ?? '—'}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
