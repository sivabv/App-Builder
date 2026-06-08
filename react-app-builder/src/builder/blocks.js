// Block library for the App Builder.
//
// Each block is described once as a lightweight "vnode" template. Two
// interpreters consume the same template:
//   - render.jsx  -> turns it into React for the live canvas
//   - exporter.js -> turns it into a clean HTML string for download/copy
//
// A `SLOT` marker inside a template is where a container's child nodes are
// inserted. This keeps the canvas and the exported HTML perfectly in sync.

export const CATEGORIES = ['Components', 'Layout', 'UI Shell'];

// vnode helpers -------------------------------------------------------------
export const SLOT = { __slot: true };

export const h = (tag, opts = {}, children = null) => ({
  tag,
  class: opts.class,
  style: opts.style,
  attrs: opts.attrs,
  children,
});

export const isSlot = (n) => n && typeof n === 'object' && n.__slot === true;

// Build a CSS style object from a node's editable props. Anything the user
// changes in the properties panel ends up here and is emitted both on the
// canvas and in the exported HTML, so the result is pixel-identical.
const styleFrom = (props, keys) => {
  const out = {};
  for (const k of keys) {
    if (props[k] !== undefined && props[k] !== '' && props[k] !== null) {
      out[k] = props[k];
    }
  }
  return out;
};

// Field definitions reused across several blocks.
const TEXT = (key, label) => ({ key, label, type: 'text' });
const NUMBER = (key, label) => ({ key, label, type: 'number' });
const COLOR = (key, label) => ({ key, label, type: 'color' });
const SELECT = (key, label, options) => ({ key, label, type: 'select', options });

const boxFields = [
  TEXT('padding', 'Padding'),
  COLOR('background', 'Background'),
  TEXT('borderRadius', 'Corner radius'),
];

// Universal style controls shown for every block under a "Style" section in
// the properties panel. Any value the user sets here is merged onto the
// block's root element (see blockRootVNode) and emitted in the export, so it
// works for resizing/restyling any field. Values accept any valid CSS unit
// (e.g. "240px", "50%", "2rem").
export const STYLE_FIELDS = [
  TEXT('width', 'Width'),
  TEXT('height', 'Height'),
  TEXT('margin', 'Margin'),
  TEXT('padding', 'Padding'),
  COLOR('background', 'Background'),
  COLOR('color', 'Text color'),
  TEXT('fontSize', 'Font size'),
  SELECT('textAlign', 'Text align', ['left', 'center', 'right', 'justify']),
  TEXT('borderRadius', 'Corner radius'),
  TEXT('border', 'Border'),
];

const COMMON_STYLE_KEYS = STYLE_FIELDS.map((f) => f.key);

// --------------------------------------------------------------------------
// Block definitions
// --------------------------------------------------------------------------
export const BLOCKS = {
  // ---------------------------- Components --------------------------------
  text: {
    label: 'Text',
    category: 'Components',
    container: false,
    defaultProps: { text: 'Edit this text', fontSize: '16px', color: '#1f2937', fontWeight: '400' },
    fields: [
      TEXT('text', 'Text'),
      TEXT('fontSize', 'Font size'),
      SELECT('fontWeight', 'Weight', ['400', '500', '600', '700']),
      COLOR('color', 'Color'),
    ],
    template: (p) =>
      h('p', { class: 'ab-text', style: styleFrom(p, ['fontSize', 'color', 'fontWeight']) }, [p.text]),
  },

  input: {
    label: 'Input',
    category: 'Components',
    container: false,
    defaultProps: { label: 'Label', placeholder: 'Enter text', inputType: 'text' },
    fields: [
      TEXT('label', 'Label'),
      TEXT('placeholder', 'Placeholder'),
      SELECT('inputType', 'Type', ['text', 'email', 'password', 'number', 'date']),
    ],
    template: (p) =>
      h('label', { class: 'ab-field' }, [
        h('span', { class: 'ab-field-label' }, [p.label]),
        h('input', { class: 'ab-input', attrs: { type: p.inputType, placeholder: p.placeholder } }),
      ]),
  },

  textarea: {
    label: 'Text Area',
    category: 'Components',
    container: false,
    defaultProps: { label: 'Message', placeholder: 'Type here...', rows: 4 },
    fields: [TEXT('label', 'Label'), TEXT('placeholder', 'Placeholder'), NUMBER('rows', 'Rows')],
    template: (p) =>
      h('label', { class: 'ab-field' }, [
        h('span', { class: 'ab-field-label' }, [p.label]),
        h('textarea', { class: 'ab-textarea', attrs: { placeholder: p.placeholder, rows: p.rows } }),
      ]),
  },

  select: {
    label: 'Select',
    category: 'Components',
    container: false,
    defaultProps: { label: 'Choose one', options: 'Option 1, Option 2, Option 3' },
    fields: [TEXT('label', 'Label'), TEXT('options', 'Options (comma separated)')],
    template: (p) =>
      h('label', { class: 'ab-field' }, [
        h('span', { class: 'ab-field-label' }, [p.label]),
        h(
          'select',
          { class: 'ab-select' },
          String(p.options || '')
            .split(',')
            .map((o) => h('option', {}, [o.trim()])),
        ),
      ]),
  },

  dropdown: {
    label: 'Dropdown',
    category: 'Components',
    container: false,
    defaultProps: { text: 'Dropdown' },
    fields: [TEXT('text', 'Button text')],
    template: (p) => h('button', { class: 'ab-dropdown', attrs: { type: 'button' } }, [`${p.text} \u25BE`]),
  },

  button: {
    label: 'Button',
    category: 'Components',
    container: false,
    defaultProps: { text: 'Button', variant: 'primary' },
    fields: [TEXT('text', 'Text'), SELECT('variant', 'Variant', ['primary', 'secondary', 'ghost'])],
    template: (p) =>
      h('button', { class: `ab-button ab-button--${p.variant}`, attrs: { type: 'button' } }, [p.text]),
  },

  checkbox: {
    label: 'Checkbox',
    category: 'Components',
    container: false,
    defaultProps: { label: 'Check me' },
    fields: [TEXT('label', 'Label')],
    template: (p) =>
      h('label', { class: 'ab-checkbox' }, [
        h('input', { attrs: { type: 'checkbox' } }),
        h('span', {}, [p.label]),
      ]),
  },

  // ------------------------------ Layout ----------------------------------
  container: {
    label: 'Container',
    category: 'Layout',
    container: true,
    defaultProps: { padding: '16px', background: '#ffffff', borderRadius: '8px' },
    fields: boxFields,
    template: (p) => h('div', { class: 'ab-container', style: styleFrom(p, ['padding', 'background', 'borderRadius']) }, [SLOT]),
  },

  row: {
    label: 'Row',
    category: 'Layout',
    container: true,
    defaultProps: { gap: '12px', padding: '8px', justifyContent: 'flex-start', alignItems: 'stretch' },
    fields: [
      TEXT('gap', 'Gap'),
      TEXT('padding', 'Padding'),
      SELECT('justifyContent', 'Justify', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around']),
      SELECT('alignItems', 'Align', ['stretch', 'flex-start', 'center', 'flex-end']),
    ],
    template: (p) =>
      h('div', { class: 'ab-row', style: styleFrom(p, ['gap', 'padding', 'justifyContent', 'alignItems']) }, [SLOT]),
  },

  column: {
    label: 'Column',
    category: 'Layout',
    container: true,
    defaultProps: { gap: '12px', padding: '8px', alignItems: 'stretch' },
    fields: [
      TEXT('gap', 'Gap'),
      TEXT('padding', 'Padding'),
      SELECT('alignItems', 'Align', ['stretch', 'flex-start', 'center', 'flex-end']),
    ],
    template: (p) => h('div', { class: 'ab-column', style: styleFrom(p, ['gap', 'padding', 'alignItems']) }, [SLOT]),
  },

  // ----------------------------- UI Shell ---------------------------------
  navbar: {
    label: 'Top Navbar',
    category: 'UI Shell',
    container: false,
    defaultProps: { brand: 'MyApp', links: 'Home, Products, About', initials: 'SK' },
    fields: [TEXT('brand', 'Brand'), TEXT('links', 'Links (comma separated)'), TEXT('initials', 'Avatar initials')],
    template: (p) =>
      h('header', { class: 'ab-navbar' }, [
        h('div', { class: 'ab-navbar-brand' }, [p.brand]),
        h(
          'nav',
          { class: 'ab-navbar-links' },
          String(p.links || '')
            .split(',')
            .map((l) => h('a', { attrs: { href: '#' } }, [l.trim()])),
        ),
        h('div', { class: 'ab-avatar' }, [p.initials]),
      ]),
  },

  sidebar: {
    label: 'Left Menu',
    category: 'UI Shell',
    container: false,
    defaultProps: { title: 'Menu', items: 'Dashboard, Reports, Settings, Profile' },
    fields: [TEXT('title', 'Title'), TEXT('items', 'Items (comma separated)')],
    template: (p) =>
      h('aside', { class: 'ab-sidebar' }, [
        h('div', { class: 'ab-sidebar-title' }, [p.title]),
        h(
          'ul',
          { class: 'ab-sidebar-menu' },
          String(p.items || '')
            .split(',')
            .map((i) => h('li', {}, [i.trim()])),
        ),
      ]),
  },

  avatar: {
    label: 'Avatar',
    category: 'UI Shell',
    container: false,
    defaultProps: { initials: 'SK', background: '#4f46e5' },
    fields: [TEXT('initials', 'Initials'), COLOR('background', 'Background')],
    template: (p) => h('div', { class: 'ab-avatar', style: styleFrom(p, ['background']) }, [p.initials]),
  },

  navItem: {
    label: 'Nav Item',
    category: 'UI Shell',
    container: false,
    defaultProps: { text: 'Menu item' },
    fields: [TEXT('text', 'Text')],
    template: (p) => h('a', { class: 'ab-navitem', attrs: { href: '#' } }, [p.text]),
  },
};

export const blocksByCategory = (category) =>
  Object.entries(BLOCKS)
    .filter(([, def]) => def.category === category)
    .map(([type, def]) => ({ type, ...def }));

// Root vnode for a node, with the universal Style props merged onto it. Both
// the canvas renderer and the HTML exporter use this so previews and exports
// stay identical.
export function blockRootVNode(node) {
  const def = BLOCKS[node.type];
  if (!def) return null;
  const root = def.template(node.props);
  if (root && typeof root === 'object') {
    const common = styleFrom(node.props, COMMON_STYLE_KEYS);
    if (Object.keys(common).length) {
      root.style = { ...(root.style || {}), ...common };
    }
  }
  return root;
}

// Style fields not already covered by a block's own fields, so the panel never
// shows a control twice.
export function extraStyleFields(type) {
  const own = new Set((BLOCKS[type]?.fields || []).map((f) => f.key));
  return STYLE_FIELDS.filter((f) => !own.has(f.key));
}
