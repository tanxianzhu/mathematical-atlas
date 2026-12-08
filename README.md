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

## Relationship Atlas update

The atlas renders imported node formulae, conditions and sources alongside eight editorial relationship categories. Curated topic views select existing relations; they are not independently verified proofs. Multi-input records are grouped behind an AND marker. Formula-block ink is saved in the existing browser backup under `atlasInk`. Each occurrence is anchored by relation, side and original node ID. Switching layout and display modes retains the mark on that occurrence; this is not semantic anchoring within reflowed text, cross-card drawing, or a shared annotation across every occurrence of a node.

The topic views are curated collections of relation rows, not complete connected fixed-position maps. The imported database does not provide separate proposition-block identifiers or verified LaTeX for its prose labels, so the app shows those labels as supplied prose. It does not infer or invent symbolic expressions. Export produces an HTML snapshot with embedded styles and fonts; the snapshot contains private imported material and annotations. Keep it private.

## Build a private standalone HTML

After `npm run build`, run `node scripts/build-private-html.mjs <directory-containing-C12-files> <output.html>`. This embeds the private JSON, Markdown documents, KaTeX, and font assets in a single HTML file. Never commit or publish that generated file without reviewing its contents. Notes remain in browser storage rather than being written back into the HTML itself; browser storage behavior on `file:` URLs varies. The existing backup function remains available for protecting notes.
