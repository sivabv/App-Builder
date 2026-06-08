export default function Toolbar({ onExport, onClear, count }) {
  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <span className="toolbar-logo">◧</span>
        <span>App Builder</span>
      </div>
      <div className="toolbar-meta">{count} block{count === 1 ? '' : 's'} on canvas</div>
      <div className="toolbar-actions">
        <button className="btn btn-ghost" onClick={onClear} disabled={count === 0}>
          Clear
        </button>
        <button className="btn btn-primary" onClick={onExport} disabled={count === 0}>
          Export HTML / CSS
        </button>
      </div>
    </header>
  );
}
