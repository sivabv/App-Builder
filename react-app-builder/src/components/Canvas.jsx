import { renderNode } from '../builder/render.jsx';

export default function Canvas({ tree, selectedId, onSelect, onDropBlock }) {
  const ctx = { selectedId, onSelect, onDrop: (e, parentId) => handleDrop(e, parentId) };

  function handleDrop(e, parentId) {
    e.preventDefault();
    e.stopPropagation();
    onDropBlock(e, parentId);
  }

  const onRootDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  return (
    <main className="canvas-wrap" onClick={() => onSelect(null)}>
      <div
        className={`canvas ab-root${tree.length === 0 ? ' is-empty' : ''}`}
        onDragOver={onRootDragOver}
        onDrop={(e) => handleDrop(e, null)}
      >
        {tree.length === 0 ? (
          <div className="canvas-placeholder">
            <p className="canvas-placeholder-title">Your canvas is empty</p>
            <p>Drag blocks from the left, or click one to add it here.</p>
          </div>
        ) : (
          tree.map((node) => renderNode(node, ctx))
        )}
      </div>
    </main>
  );
}
