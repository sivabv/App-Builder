// Turns the design tree into clean, self-contained HTML + CSS.
//
// Uses the exact same block templates as the canvas, so pasting the exported
// markup reproduces the design pixel-for-pixel.

import { blockRootVNode, isSlot } from './blocks.js';
import { BASE_CSS } from './baseCss.js';

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'meta', 'link']);

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const camelToKebab = (k) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

const styleToString = (style) =>
  Object.entries(style)
    .map(([k, v]) => `${camelToKebab(k)}: ${v}`)
    .join('; ');

const pad = (depth) => '  '.repeat(depth);

function vnodeToHtml(vnode, node, depth) {
  if (vnode == null || vnode === false) return '';
  if (typeof vnode === 'string' || typeof vnode === 'number') return escapeHtml(vnode);

  if (isSlot(vnode)) {
    const kids = node.children || [];
    return kids.map((child) => nodeToHtml(child, depth)).join('\n');
  }

  const { tag, class: cls, style, attrs, children } = vnode;
  const parts = [];
  if (cls) parts.push(`class="${escapeAttr(cls)}"`);
  if (style && Object.keys(style).length) parts.push(`style="${escapeAttr(styleToString(style))}"`);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null) continue;
      parts.push(`${k}="${escapeAttr(v)}"`);
    }
  }
  const open = `<${tag}${parts.length ? ' ' + parts.join(' ') : ''}>`;

  if (VOID_TAGS.has(tag)) return `${pad(depth)}${open}`;

  // Render children
  const childList = Array.isArray(children) ? children : children != null ? [children] : [];
  const hasSlot = childList.some(isSlot);
  const onlyText =
    childList.length === 1 && (typeof childList[0] === 'string' || typeof childList[0] === 'number');

  if (childList.length === 0) {
    return `${pad(depth)}${open}</${tag}>`;
  }

  if (onlyText && !hasSlot) {
    return `${pad(depth)}${open}${escapeHtml(childList[0])}</${tag}>`;
  }

  const inner = childList
    .map((c) => {
      if (isSlot(c)) return vnodeToHtml(c, node, depth + 1);
      if (typeof c === 'string' || typeof c === 'number') return `${pad(depth + 1)}${escapeHtml(c)}`;
      return vnodeToHtml(c, node, depth + 1);
    })
    .filter((s) => s !== '')
    .join('\n');

  return `${pad(depth)}${open}\n${inner}\n${pad(depth)}</${tag}>`;
}

function nodeToHtml(node, depth) {
  const root = blockRootVNode(node);
  if (!root) return '';
  return vnodeToHtml(root, node, depth);
}

// Body markup only (no <html> wrapper), indented under .ab-root.
export function exportBodyHtml(tree) {
  const inner = tree.map((node) => nodeToHtml(node, 1)).join('\n');
  return `<div class="ab-root">\n${inner}\n</div>`;
}

export function exportCss() {
  return BASE_CSS.trim();
}

// A complete, standalone HTML document.
export function exportDocument(tree) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>App Builder Export</title>
  <style>
${BASE_CSS.trim()}
  </style>
</head>
<body>
${exportBodyHtml(tree)}
</body>
</html>`;
}
