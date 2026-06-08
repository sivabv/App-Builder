// Interprets block vnode templates into React elements for the live canvas.
//
// The DOM produced here matches the exported HTML exactly (same tags, classes
// and inline styles). Selection/drop affordances are added only via handlers
// and an `ab-node`/`ab-selected` class, which the exporter never emits.

import { createElement } from 'react';
import { BLOCKS, blockRootVNode, isSlot } from './blocks.js';
import { isContainer } from './model.js';

export function renderNode(node, ctx) {
  const root = blockRootVNode(node);
  if (!root) return null;
  return vnodeToReact(root, node, ctx, true, node.id);
}

function vnodeToReact(vnode, node, ctx, isRoot, key) {
  if (vnode == null || vnode === false) return null;
  if (typeof vnode === 'string' || typeof vnode === 'number') return vnode;

  if (isSlot(vnode)) {
    const kids = node.children || [];
    if (kids.length === 0) {
      return createElement(
        'div',
        { className: 'ab-empty', key: 'ab-empty' },
        `Drop blocks into "${BLOCKS[node.type].label}"`,
      );
    }
    return kids.map((child) => renderNode(child, ctx));
  }

  const { tag, class: cls, style, attrs, children } = vnode;
  const props = { key };
  if (attrs) Object.assign(props, attrs);
  if (style) props.style = { ...style };

  let className = cls || '';

  if (isRoot) {
    className = `${className} ab-node${ctx.selectedId === node.id ? ' ab-selected' : ''}`.trim();
    props['data-node-id'] = node.id;
    props.onClick = (e) => {
      e.stopPropagation();
      ctx.onSelect(node.id);
    };
    if (isContainer(node)) {
      props.className = `${className} ab-droppable`;
      props.onDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.currentTarget.classList.add('ab-dragover');
      };
      props.onDragLeave = (e) => e.currentTarget.classList.remove('ab-dragover');
      props.onDrop = (e) => {
        e.currentTarget.classList.remove('ab-dragover');
        ctx.onDrop(e, node.id);
      };
    }
  }
  if (!props.className && className) props.className = className;

  // Canvas previews are not interactive; clicks should select the node.
  if (tag === 'input' || tag === 'textarea') props.readOnly = true;
  if (tag === 'select') props.disabled = true;

  const childEls = Array.isArray(children)
    ? children.map((c, i) => vnodeToReact(c, node, ctx, false, `${key}.${i}`))
    : children != null
      ? vnodeToReact(children, node, ctx, false, `${key}.0`)
      : null;

  return createElement(tag, props, childEls);
}
