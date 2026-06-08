# App Builder

A drag-and-drop layout builder for designers and developers. Drag blocks onto a
canvas, arrange a layout, tweak properties, then **export clean HTML + CSS** that
renders exactly like what you designed — paste it into any page or app and it
just works.

Built with **React 19** + **Vite**.

## Features

- **Block palette** organised into three sections:
  - **Components** — Text, Input, Text Area, Select, Dropdown, Button, Checkbox
  - **Layout** — Container, Row, Column (drop other blocks inside these)
  - **UI Shell** — Top Navbar, Left Menu, Avatar, Nav Item
- **Drag onto the canvas** (or click a block to append it). Layout blocks act as
  drop targets so you can nest blocks inside rows / columns / containers.
- **Properties panel** to edit each block (text, placeholder, options, colors,
  spacing, alignment, etc.), reorder with move up / down, or delete.
- **Export** the design as:
  - an **HTML** snippet to paste into an existing page,
  - the matching **CSS** stylesheet,
  - or a complete standalone **HTML file**.
  - Copy to clipboard or download as a file.

The canvas and the export share a single stylesheet (`src/builder/baseCss.js`),
so the downloaded output is pixel-identical to what you see while designing.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build
npm run lint     # eslint
npm run preview  # preview the production build
```

## How it works

The design is a tree of nodes (`src/builder/model.js`). Each block type is
described once as a small "vnode" template (`src/builder/blocks.js`). Two
interpreters consume the same templates:

- `src/builder/render.jsx` renders the tree to React for the live canvas, adding
  selection/drop affordances.
- `src/builder/exporter.js` renders the tree to a clean HTML string.

Because both paths use the same templates and the same CSS, the canvas preview
and the exported HTML stay in sync.

## Project structure

```
src/
  builder/
    blocks.js      # block library (definitions + vnode templates)
    baseCss.js     # shared stylesheet (canvas + export)
    model.js       # immutable design-tree operations
    render.jsx     # tree -> React (canvas)
    exporter.js    # tree -> HTML/CSS (export)
    constants.js   # drag-and-drop MIME type
  components/
    Toolbar.jsx
    Palette.jsx
    Canvas.jsx
    PropertiesPanel.jsx
    ExportModal.jsx
  App.jsx
```
