import { CATEGORIES, blocksByCategory } from '../builder/blocks.js';
import { DRAG_MIME } from '../builder/constants.js';

export default function Palette({ onAdd }) {
  const onDragStart = (e, type) => {
    e.dataTransfer.setData(DRAG_MIME, type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside className="palette">
      <div className="palette-header">Blocks</div>
      {CATEGORIES.map((category) => (
        <section className="palette-section" key={category}>
          <h3 className="palette-section-title">{category}</h3>
          <div className="palette-items">
            {blocksByCategory(category).map((block) => (
              <button
                key={block.type}
                className="palette-item"
                draggable
                onDragStart={(e) => onDragStart(e, block.type)}
                onClick={() => onAdd(block.type)}
                title={`Drag onto the canvas or click to add ${block.label}`}
              >
                <span className="palette-item-label">{block.label}</span>
                <span className="palette-item-add">+</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <p className="palette-hint">Drag a block onto the canvas, or click to append it.</p>
    </aside>
  );
}
