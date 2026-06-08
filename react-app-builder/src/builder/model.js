// Immutable tree model for the design canvas.

import { BLOCKS } from './blocks.js';

let counter = 0;
const uid = (type) => `${type}_${Date.now().toString(36)}_${(counter++).toString(36)}`;

export const createNode = (type) => {
  const def = BLOCKS[type];
  if (!def) throw new Error(`Unknown block type: ${type}`);
  return {
    id: uid(type),
    type,
    props: { ...def.defaultProps },
    children: def.container ? [] : undefined,
  };
};

export const isContainer = (node) => BLOCKS[node.type]?.container === true;

// Recursively find a node by id.
export const findNode = (nodes, id) => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

// Insert `newNode` as a child of `parentId` (or at root when parentId is null).
export const insertNode = (nodes, parentId, newNode, index = -1) => {
  if (parentId === null) {
    const next = [...nodes];
    if (index < 0) next.push(newNode);
    else next.splice(index, 0, newNode);
    return next;
  }
  return nodes.map((node) => {
    if (node.id === parentId && node.children) {
      const children = [...node.children];
      if (index < 0) children.push(newNode);
      else children.splice(index, 0, newNode);
      return { ...node, children };
    }
    if (node.children) {
      return { ...node, children: insertNode(node.children, parentId, newNode, index) };
    }
    return node;
  });
};

export const removeNode = (nodes, id) =>
  nodes
    .filter((node) => node.id !== id)
    .map((node) => (node.children ? { ...node, children: removeNode(node.children, id) } : node));

export const updateProps = (nodes, id, patch) =>
  nodes.map((node) => {
    if (node.id === id) return { ...node, props: { ...node.props, ...patch } };
    if (node.children) return { ...node, children: updateProps(node.children, id, patch) };
    return node;
  });

// Move a node up or down among its siblings. `dir` is -1 (up) or +1 (down).
export const moveSibling = (nodes, id, dir) => {
  const idx = nodes.findIndex((n) => n.id === id);
  if (idx !== -1) {
    const target = idx + dir;
    if (target < 0 || target >= nodes.length) return nodes;
    const next = [...nodes];
    [next[idx], next[target]] = [next[target], next[idx]];
    return next;
  }
  return nodes.map((node) =>
    node.children ? { ...node, children: moveSibling(node.children, id, dir) } : node,
  );
};
