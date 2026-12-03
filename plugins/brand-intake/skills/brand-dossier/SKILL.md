---
name: brand-dossier
description: "Packages a lead-design run for the brand to see: a 1920x1080 deck (cover, brand, process, references as moves, the series, one slide per email, photos, ads, what we need from you), the emails at real size, the photo shoot + ads, and a design dossier where every row shows its source, all built from one strategy.json and captured into a 4-page Figma file. Use after lead-design (and photo-shoot / static-ads), for 'make it presentable', 'deck for the brand', 'dossier', 'Figma file to present', or 'show how it was designed'."
---

# Brand dossier · present it like a studio

The emails are the work; this is how the brand sees it. One file to show, and every claim in it has a source.

## 1 · Gather
From the run folder (`brands/<slug>/studio/`): the 5 email renders (`emails/e1.jpg`… 2x screenshots of each email), packshots, reference screenshots, photo-shoot sets, rendered ads, and the decision cards (rows + labels).

## 2 · Write strategy.json
Shape: `examples/strategy.example.json`. `lang` is `en` or `es` (labels switch). Fill:
- `brand`: name, the brand's own line, a 2-line summary of what you understood, palette `[hex, name]`, 2-3 real quotes, type note, 4 packshots.
- `process`: 5 steps (brand, references, order and rhythm, design, review).
- `references`: screenshot + the **move** in one line. Public references only.
- `rules`: the 4 rules the series kept.
- `emails`: code, name, product, image, subject, preview, goal, hero idea, reference move, photos used, and `rows` as `[text, "o" | "i" | "p"]` (Observed / Inferred / To confirm).
- `photos`: sets with product, what the shot is, images. `ads`: image + why.
- `pending`: every yellow item, as a checklist the brand can answer.
`[[text]]` anywhere becomes a yellow placeholder.

## 3 · Build and look
```
python3 scripts/build_dossier.py brands/<slug>/studio/strategy.json --out brands/<slug>/studio/dossier
```
Writes `deck.html`, `emails.html`, `photos.html`, `dossier.html`, plus `capture-*.html` copies with the Figma capture script. Screenshot each headless and read it: nothing overflowing a slide, no empty images, the client sees only what the client may see (no internal notes, no other brands' work, no client names).

## 4 · Figma file
1. `create_new_file` "<Brand> · Email proposal (<month year>)" in the team the person names. `create_session` with the new key.
2. Serve the dossier folder locally (`python3 -m http.server 8177` from the run folder so relative image paths resolve).
3. One `generate_figma_design` capture per page: `open "http://localhost:8177/…/capture-deck.html?r=1#figmacapture=<id>&figmaendpoint=<encoded endpoint>&figmadelay=4000"`, then poll with the capture id until `completed`. **Run big pages one at a time**: deck and emails stall when captured in parallel. If a capture sits at `pending` for 10 polls, look at the browser tab (a toolbar shows "Sending to Figma"), then generate a new id and reopen.
4. Captures land as frames on one page. With `use_figma` (load the figma-use skill first): delete stale frames, create pages and move one frame into each: **01 · Presentation**, **02 · Emails**, **03 · Photos & ads**, **04 · Design dossier**; name the frames; move each to (0, 0).
5. Fix what the capture drops: outline text (`-webkit-text-stroke`) arrives with no fill and no stroke. Find TEXT nodes with empty fills and give them the stroke from the source (e.g. white, 3 px).
6. `get_screenshot` each page and check it before sharing the link.

## 5 · Hand off
Send the Figma link with one line per page and the pending list. Nothing gets sent to subscribers until the brand answers the yellow items and signs the Brand Card.

## Never
- Show another client's name or work, internal notes, or an un-anonymised reference brand's assets as if they were ideas for this brand.
- Present a yellow item as confirmed.
- Share or publish the file without the person's yes.
