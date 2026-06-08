// The stylesheet shared by the live canvas and the exported HTML.
//
// Keeping a single source of truth guarantees the downloaded HTML/CSS renders
// exactly like what the user designed on the canvas. It is injected into the
// app via a <style> tag and shipped verbatim inside the export.

export const BASE_CSS = `/* App Builder export — base styles */
* { box-sizing: border-box; }
.ab-root {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #1f2937;
  line-height: 1.5;
}

/* Text */
.ab-text { margin: 0; }

/* Form fields */
.ab-field { display: flex; flex-direction: column; gap: 6px; }
.ab-field-label { font-size: 13px; font-weight: 600; color: #374151; }
.ab-input,
.ab-textarea,
.ab-select {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  background: #fff;
  color: #1f2937;
}
.ab-input:focus,
.ab-textarea:focus,
.ab-select:focus { outline: 2px solid #6366f1; outline-offset: 1px; }
.ab-textarea { resize: vertical; }

/* Buttons */
.ab-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  font-family: inherit;
}
.ab-button--primary { background: #4f46e5; color: #fff; }
.ab-button--secondary { background: #eef2ff; color: #4f46e5; border-color: #c7d2fe; }
.ab-button--ghost { background: transparent; color: #4f46e5; }

.ab-dropdown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 6px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  background: #fff;
  color: #1f2937;
  cursor: pointer;
  font-family: inherit;
}

.ab-checkbox { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; }
.ab-checkbox input { width: 16px; height: 16px; }

/* Layout */
.ab-container { border: 1px solid #e5e7eb; }
.ab-row { display: flex; flex-direction: row; }
.ab-column { display: flex; flex-direction: column; }
.ab-row > *, .ab-column > * { min-width: 0; }

/* UI Shell */
.ab-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 20px;
  background: #111827;
  color: #fff;
}
.ab-navbar-brand { font-weight: 700; font-size: 18px; }
.ab-navbar-links { display: flex; gap: 18px; }
.ab-navbar-links a { color: #e5e7eb; text-decoration: none; font-size: 14px; }
.ab-navbar-links a:hover { color: #fff; }

.ab-sidebar {
  width: 220px;
  background: #1f2937;
  color: #e5e7eb;
  padding: 16px;
  min-height: 240px;
}
.ab-sidebar-title { font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: .05em; color: #9ca3af; margin-bottom: 12px; }
.ab-sidebar-menu { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.ab-sidebar-menu li { padding: 8px 10px; border-radius: 6px; font-size: 14px; cursor: pointer; }
.ab-sidebar-menu li:hover { background: rgba(255,255,255,.08); }

.ab-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #4f46e5;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  flex: none;
}

.ab-navitem { color: inherit; text-decoration: none; padding: 8px 10px; border-radius: 6px; font-size: 14px; }
.ab-navitem:hover { background: rgba(0,0,0,.05); }
`;
