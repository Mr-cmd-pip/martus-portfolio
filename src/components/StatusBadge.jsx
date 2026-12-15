export default function StatusBadge({ children }) {
  return (
    <p className="t-label-sm inline-flex items-center self-start border border-control px-3 py-2">
      {children}
    </p>
  );
}
