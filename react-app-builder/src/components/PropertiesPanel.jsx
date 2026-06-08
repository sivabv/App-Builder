import { BLOCKS, extraStyleFields } from '../builder/blocks.js';

function Field({ node, field, onChange }) {
  const value = node.props[field.key] ?? '';
  if (field.type === 'select') {
    return (
      <label className="prop-field">
        <span className="prop-label">{field.label}</span>
        <select value={value} onChange={(e) => onChange(node.id, { [field.key]: e.target.value })}>
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (field.type === 'color') {
    return (
      <label className="prop-field">
        <span className="prop-label">{field.label}</span>
        <span className="prop-color">
          <input
            type="color"
            value={value || '#ffffff'}
            onChange={(e) => onChange(node.id, { [field.key]: e.target.value })}
          />
          <input
            type="text"
            placeholder="e.g. #4f46e5"
            value={value}
            onChange={(e) => onChange(node.id, { [field.key]: e.target.value })}
          />
        </span>
      </label>
    );
  }
  return (
    <label className="prop-field">
      <span className="prop-label">{field.label}</span>
      <input
        type={field.type === 'number' ? 'number' : 'text'}
        value={value}
        onChange={(e) =>
          onChange(node.id, {
            [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value,
          })
        }
      />
    </label>
  );
}

export default function PropertiesPanel({ node, onChange, onDelete, onMove }) {
  if (!node) {
    return (
      <aside className="properties">
        <div className="properties-header">Properties</div>
        <p className="properties-empty">Select a block on the canvas to edit its properties.</p>
      </aside>
    );
  }

  const def = BLOCKS[node.type];
  const styleFields = extraStyleFields(node.type);

  return (
    <aside className="properties">
      <div className="properties-header">{def.label}</div>

      <div className="properties-fields">
        {def.fields.map((field) => (
          <Field key={field.key} node={node} field={field} onChange={onChange} />
        ))}
      </div>

      <div className="properties-subhead">Style</div>
      <div className="properties-fields">
        {styleFields.map((field) => (
          <Field key={field.key} node={node} field={field} onChange={onChange} />
        ))}
      </div>

      <div className="properties-actions">
        <button onClick={() => onMove(node.id, -1)}>Move up</button>
        <button onClick={() => onMove(node.id, 1)}>Move down</button>
        <button className="danger" onClick={() => onDelete(node.id)}>
          Delete
        </button>
      </div>
    </aside>
  );
}
