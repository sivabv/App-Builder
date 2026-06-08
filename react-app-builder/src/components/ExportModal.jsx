import { useMemo, useState } from 'react';
import { exportBodyHtml, exportCss, exportDocument } from '../builder/exporter.js';

const TABS = [
  { key: 'html', label: 'HTML' },
  { key: 'css', label: 'CSS' },
  { key: 'document', label: 'Full HTML file' },
];

export default function ExportModal({ tree, onClose }) {
  const [tab, setTab] = useState('html');
  const [copied, setCopied] = useState(false);

  const outputs = useMemo(
    () => ({
      html: exportBodyHtml(tree),
      css: exportCss(),
      document: exportDocument(tree),
    }),
    [tree],
  );

  const current = outputs[tab];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current);
    } catch {
      // Fallback for environments without clipboard permissions.
      const ta = document.createElement('textarea');
      ta.value = current;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const filenames = { html: 'layout.html', css: 'styles.css', document: 'index.html' };
    const mime = tab === 'css' ? 'text/css' : 'text/html';
    const blob = new Blob([current], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filenames[tab];
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Export</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="modal-tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`modal-tab${tab === t.key ? ' active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <pre className="modal-code">
          <code>{current}</code>
        </pre>

        <div className="modal-actions">
          <p className="modal-tip">
            Paste the HTML where you want the layout and include the CSS, or download the full HTML
            file to see it exactly as designed.
          </p>
          <div className="modal-buttons">
            <button className="btn btn-ghost" onClick={download}>
              Download
            </button>
            <button className="btn btn-primary" onClick={copy}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
