# Phase 3 · Templates — needs the Figma connection

## 1. Their own library
- `get_metadata` on the emails file's pages; email frames are ~600-700 px wide and taller than 1200 px.
- Keep approved/sent frames (sections or names like Approved, Sent, ✅, dates). Skip WIP, superseded, components, and anything on a "safe to delete" page.
- For each, read the top-level layer names and write the module stack with codes from `modules.md`, plus `hero` (one line) and `fits` (when to use it). Screenshot only when names don't tell you.
- Output `templates.json` (one object per email: id, nodeId, name, kind, category, mods, hero, fits, status) and `TEMPLATES.md` (a table + coverage map).

## 2. Coverage map
Types: welcome, cart, browse, post-purchase, winback (flows); launch, sale, product-focus, educational, letter, newsletter, restock, gift, reviews, holiday (campaigns). The catalog has no winback layouts yet: say so when winback is a gap. Mark each `covered` (2+ approved), `thin` (1), `gap` (0). Ask which types this brand will actually send; drop the rest.

## 3. Fill from the catalog
```bash
python3 scripts/match_templates.py brands/<slug>/INTAKE.json --top 3
```
Reads `data/catalog.json` (249 layouts) and the brand's traits from INTAKE.json (`traits.industry`, `traits.products` 1|few|many, `traits.photo_led` true|false, `traits.text_led`). Scores each layout for each thin/gap type: category match, `fits` keywords, module overlap with the brand's own stacks (familiar rows rebuild cleanly), catalog score. Prints a shortlist with why.

The human picks. A pick is a **layout**: rebuild it from the brand's own approved rows and tokens. Never copy a catalog source's pixels, photos or copy.

## 4. Record
INTAKE.json `templates.picks`: `{type, catalog_id, layout, by, at}`.
