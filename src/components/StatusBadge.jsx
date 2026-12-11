export default function StatusBadge({ children }) {
  return (
    <p className="t-label-sm inline-flex items-center self-start gap-2 border border-control px-3 py-2">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
      {children}
    </p>
  );
}
