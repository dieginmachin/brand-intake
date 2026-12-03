---
name: lead-design
description: "Designs a 5-email series (4 welcome + 1 seasonal or campaign send) for a brand that has no approved emails yet, from its website alone: type set inside the product photo in every hero, five different hero ideas, playful soft bodies (listicles, icons, polaroids, reviews, coupon, FAQ, trust row), every row labelled Observed / Inferred / To confirm, then into Figma. Use after brand-intake phase 1, for 'design emails for this brand', 'design for a lead', 'we have no Figma file', 'show them what we would do', or a brand URL with a request to design."
---

# Lead design · 5 emails from a website

Normal email work rebuilds a brand's approved rows. A brand with no library has none, so this skill swaps the source: **brand from the website, layouts from public references, nothing copied.** Output: one HTML board with 5 emails at 600 px, the same board in Figma, and a decision card per email.

```
brand (intake phase 1) → photo shoot (photo-shoot skill) → 5 references as moves → series plan → 5 heroes → bodies → check → Figma
```

## 1 · Brand first (never skip)
Run `brand-intake` phase 1: palette, display + body type with an inbox fallback, button, logo, photo style, voice with quoted evidence, products with names, prices and image URLs (Shopify stores: `<site>/products.json`). Phase 2 (signed Brand Card) is not needed to *show* a design; it is needed before anything is *sent*.
Collect per product: packshot URL, flavour colour (sample the pack or the product page), price, the brand's own line about it. Save packshots to `brands/<slug>/studio/img/`.

**Then the photo shoot, before any design.** Run `photo-shoot` first and check its done list (`studio/shoots/` + `shoots/SHOTS.md`). Heroes and feature rows are built on those shots. Only if the person says to skip the shoot, use the store packshots and write "built on store packshots, shoot skipped" in every decision card.

## 2 · References: 5, named as moves
The bar: every reference must be **noticeably better than the brand's own emails and site** on something you can name (a bolder hero idea, type set into the photo, a warmer rhythm, a smarter offer block). First screenshot the brand's homepage (and any email of theirs you can find) as the baseline. Then search, from public libraries only:
- **Email Love**: `emaillove.com/?s=<category>`. The full email is the thumbnail URL with `_thumbnail` → `_screenshot`.
- **Pinterest**: `https://www.pinterest.com/search/pins/?q=<category>+email+design`, then `<category>+newsletter` and `<category>+email+layout`. Open the pin to get the full image.
- The category leaders' own sites and newsletters you are subscribed to.
Look at 15-20, keep 5. In `refs/REFS.md` write one line per kept reference: source URL, the move, why it beats the baseline, which email and slot it feeds. Drop any that isn't clearly better than the brand.
- Milled blocks bots: don't bypass it. Really Good Emails search 404s.
Save to `brands/<slug>/refs/online/`. For each, write the **move** ("one word repeated and fading as the hero", "a review card pinned onto the pack"), never the look, and which slot it fills. References never appear in the output: only their moves do.

## 3 · Series plan
Default series: **WE-01 Welcome** (story + why + first-order offer) → **WE-02 Hero product** → **WE-03 Bundle / how to buy more** → **WE-04 Reviews** → **one seasonal or campaign send** (the next holiday the brand sells for). Keep each precedent's *order* (hero → story → products → offer → trust), rebuild every row in the brand's tokens.
Rhythm rules: a different hero idea every send; no body module in two sends in a row; never 3 rows of the same structure in a row. Frame rows (logo header, footer) don't count.

## 4 · Heroes: type inside the photo, a different idea each
Every hero puts the headline **inside** the product photo, not above it:
1. Packshots usually sit on a left→right gradient. Sample the photo's left and right edge colours.
2. Paint the hero background with that same horizontal gradient, taller than the photo (a band above, a band below).
3. Mask the photo's top and bottom 70 px to transparent, so it melts into the bands.
4. Set the headline half on the band, half over the image, crossing the pack edge.
5. Fade the hero's last band into the first body colour (a gradient div, 160-200 px), so there is no seam.
Pick five different ideas, for example: a word above + a word inside the photo ("NEW" / "ADDICTION"); the brand's product line in 3 highlight bars + a price stamp; one phrase repeated and fading with the pack rising from the last line; giant quote marks + the brand's tagline + a review card pinned to the pack; a seasonal word over the photo + a gift tag. Snippets: `references/email-kit.md`.
Outline-only type (`-webkit-text-stroke`) looks great but arrives in Figma empty: fix it there (see step 7) or use a filled word.

## 5 · Bodies: playful and soft
Below the hero, calm down. Like the brand's site, not like a poster.
- **Sticker headlines**: face in the layer colour, a deep shade of it as a stacked text-shadow, small burst dashes either side.
- **No black borders, no hard offset shadows** on cards (they read as AI). Soft shadows, rounded cards, flat flavour-colour product cards with a circle behind the pack.
- **One CTA pill** in the brand's CTA colour, all caps, round.
- **Natural rows**, one idea each: polaroids with captions, numbered list with dotted dividers, zigzag round photos, icon rows (one icon system), soft review cards with photo + verified check, dashed coupon ticket, spice/intensity ladder, product mini-cards, a feature with an arched photo, FAQ answered in the brand's humour, gift guide by person, countdown card, trust row (shipping, secure payment, returns), wave into a dark footer.
- **Background shapes** in the brand's own language (gummies for candy, beans for coffee, the pack's pattern), few (3-4 per section), soft (opacity ~.55), **only in the gutters** so text stays readable.
- Sections fade colour to colour: each section's top colour = the previous section's bottom colour. A hard break only where the content changes on purpose (footer).
- The brand's own words beat ours: real quotes in heroes, sticker headlines and the trust row.

## 6 · Labels and placeholders
Every row gets one label in the decision card:
- **Observed** (*Del sitio*): taken as-is from the site: logo, product names, prices, quotes.
- **Inferred** (*Inferido*): built from site evidence + a reference move.
- **To confirm** (*Por confirmar*): content the brand hasn't given. On the design it is a yellow `<mark class="ph">`: welcome offer, code, reviews and rating, shipping times and cost, spice level, missing prices, address, deadline dates.
Reviews are empty yellow slots until the brand sends real ones. The verdict for a lead design is at best **Unverified**: good to show, not to send.

## 7 · Build, check, Figma
1. One Python (or any) generator writes `studio/emails.html`: a dark board, 5 columns, each email 600 px wide, hero and feature photos from `shoots/` (store packshots from `img/` only for product cards).
2. Check headless before anyone sees it: `"<chrome>" --headless=new --hide-scrollbars --window-size=3400,7000 --force-device-scale-factor=1 --screenshot=board.png file://…/emails.html`. Look for clipped text, overflowing lists, seams between sections.
3. **Figma**: `create_new_file` in the team the person names (never the brand's own file). A page with thousands of SVG shapes times out in `generate_figma_design`, so render each section's background SVG to a 2x PNG (raster trick in `references/email-kit.md`) and keep text and buttons live. Serve the folder locally, add the capture script, open `…/emails-figma.html?r=1#figmacapture=<id>&figmaendpoint=<…>&figmadelay=3000`, poll until done. A new capture must reload the page (`?r=2`); changing only the hash does nothing.
4. After capture: outline text arrives with no fill and no stroke. Find TEXT nodes with empty fills and set a stroke (`use_figma`: `strokes=[white]`, `strokeWeight=3`).
Then hand the board to `static-ads` and `brand-dossier`.

## Never
- Invent an offer, a code, reviews, ratings or results.
- Copy a reference's copy, images or brand. Moves only.
- Name another client or show their work on anything a brand sees.
- Edit the brand's Figma file. Builds go to a new file.
- Hard black borders and offset shadows on body cards.
