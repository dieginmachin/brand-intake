# Phase 1 · Brand

Goal: every element, word and asset the brand uses, each with a source.

## Ask first
1. Brand name and website.
2. 1-3 product pages (buttons, prices and product photos show best there).
3. Figma: the emails file (approved sends) and the brand/asset file if separate. Links or file keys.
4. Anything else: brand book PDF, past client feedback, "never do" lists, fonts they pay for.
5. Dark mode or mobile-only look worth a second pass?

## Elements (website)
```bash
mkdir -p brands/<slug>/extract && cd brands/<slug>/extract
npx --yes dembrandt <url> [<product-url> ...] --save-output --design-md --screenshot screenshot.png
python3 ../../../scripts/brand_md.py output/<domain>/<file>.json --brand "<Brand>" --out ../BRAND.md
```
Flags worth knowing: `--mobile`, `--dark-mode`, `--slow`, `--crawl 5`, `--wcag`. No browser: `npx playwright install chromium`. Claude app (no npx): ask the person to run it and attach the JSON.

## Elements (Figma) — needs the Figma connection
- `get_variable_defs` on a frame that uses the brand colours → real colour/type tokens. Prefer these over website values when they disagree, and note the disagreement.
- `search_design_system` for logo, buttons, icons, badges.
- Record in ASSETS.md: `name · fileKey · nodeId · what it is · formats needed`.

## Voice and wording (VOICE.md)
Read: homepage, 2 product pages, About, and 5 sent emails from Figma (text layers via `get_metadata` / `get_design_context`).
Fill every line with a quoted example and where it came from:

| Field | Example of a filled line |
|---|---|
| Greeting | "Hey friend," (welcome email, Figma 12:44) |
| Person | we → you, never "I" |
| Sentence length | short, 6-12 words; one long line per email at most |
| Casing | Sentence case headlines; CTAs in caps |
| Words they use | cozy, ritual, small batch (homepage, PDP) |
| Words they never use | cheap, hurry, limited time (none found in 5 emails + site) |
| CTA verbs | Shop, Find yours, Try it |
| Emoji | none in subject lines, one in preheader |
| Numbers | "30% off" not "thirty percent" |
| Sign-off | "The Fernhill team" |

## Assets (ASSETS.md)
Logo (light/dark, SVG/PNG), product packshots, lifestyle photos, icons, patterns, fonts with licence notes. Each with a source. Missing ones are listed under **Missing**, never replaced with stock.

## Required fields (for phase 2 scoring)
palette.primary, palette.secondary, palette.background, palette.text, type.display, type.body, type.email_fallback, button.shape, button.colour, logo.light, logo.dark, photo.style, voice.greeting, voice.person, voice.length, voice.words_yes, voice.words_no, voice.cta_verbs, voice.signoff, assets.products
