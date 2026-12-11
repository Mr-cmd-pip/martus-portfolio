/** A desktop window: decorative title bar (file name) around a section. */
export default function Window({ title, children }) {
  return (
    <div className="win">
      <div className="win-bar" aria-hidden="true">
        <span>{title}</span>
        <span className="win-ctrl">
          <i />
          <i />
          <i />
        </span>
      </div>
      {children}
    </div>
  );
}
