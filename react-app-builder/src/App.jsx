import { useMemo, useState } from 'react';
import Toolbar from './components/Toolbar.jsx';
import Palette from './components/Palette.jsx';
import Canvas from './components/Canvas.jsx';
import PropertiesPanel from './components/PropertiesPanel.jsx';
import ExportModal from './components/ExportModal.jsx';
import { BASE_CSS } from './builder/baseCss.js';
import { DRAG_MIME } from './builder/constants.js';
import {
  createNode,
  findNode,
  insertNode,
  isContainer,
  moveSibling,
  removeNode,
  updateProps,
} from './builder/model.js';
import './App.css';

export default function App() {
  const [tree, setTree] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showExport, setShowExport] = useState(false);

  const selectedNode = useMemo(() => (selectedId ? findNode(tree, selectedId) : null), [tree, selectedId]);

  const addBlock = (type, parentId = null) => {
    const node = createNode(type);
    setTree((prev) => {
      // When appending via click, drop into the selected container if there is one.
      let target = parentId;
      if (target === null && selectedNode && isContainer(selectedNode)) target = selectedNode.id;
      return insertNode(prev, target, node);
    });
    setSelectedId(node.id);
  };

  const handleDropBlock = (e, parentId) => {
    const type = e.dataTransfer.getData(DRAG_MIME);
    if (!type) return;
    addBlock(type, parentId);
  };

  const changeProps = (id, patch) => setTree((prev) => updateProps(prev, id, patch));

  const deleteNode = (id) => {
    setTree((prev) => removeNode(prev, id));
    setSelectedId((cur) => (cur === id ? null : cur));
  };

  const move = (id, dir) => setTree((prev) => moveSibling(prev, id, dir));

  const clearAll = () => {
    setTree([]);
    setSelectedId(null);
  };

  return (
    <div className="app">
      {/* Shared stylesheet so the canvas renders identically to the export. */}
      <style>{BASE_CSS}</style>

      <Toolbar onExport={() => setShowExport(true)} onClear={clearAll} count={tree.length} />

      <div className="workspace">
        <Palette onAdd={(type) => addBlock(type)} />
        <Canvas
          tree={tree}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDropBlock={handleDropBlock}
        />
        <PropertiesPanel node={selectedNode} onChange={changeProps} onDelete={deleteNode} onMove={move} />
      </div>

      {showExport && <ExportModal tree={tree} onClose={() => setShowExport(false)} />}
    </div>
  );
}
