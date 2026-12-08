# Mathematical Atlas

A local-first study workspace. Course material and notes are not included in this repository.

## Run

Requires Node.js 20 or newer. Run `npm install`, then `npm run dev`, and open the printed local URL. `npm run build` produces static files in `dist/`.

Use 数据与备份 to import the C12 JSON and Markdown files from your own computer. Data is stored in browser localStorage, scoped to the browser and origin; clearing browser data removes it. Export backups regularly and keep them private. Importing a backup replaces current data. A static deployment serves only application code and never uploads imported content.

## Current scope and limitations

- Knowledge cards, relationship lists, proof and exercise indexes, signal recall, Markdown/KaTeX reader, individual scratch canvases, local export and restore.
- The database's relationship semantics are editorial and not formally verified. The relation list is not a proof engine.
- The canvas is a separate note surface, not an anchored annotation overlay; pressure is recorded but not reflected in width. Undo/redo is session-only. Eraser removes whole strokes near its first contact.
- No fixed-page mode, graph layout, joint-condition validation, route search, comparison workbench, proof reordering, four-mode recall, offline service worker, or automated exercise/solution pairing. Imported source Markdown is available in the reader.
- No cloud sync. Browsers can restrict or evict local storage. Test and export backups before relying on it.
