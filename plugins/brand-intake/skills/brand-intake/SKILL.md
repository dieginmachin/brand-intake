---
name: brand-intake
description: "Takes in a brand before anyone designs for it, in four gates: 1 Brand (colours, type, components, voice, words, assets from the website and the brand's Figma), 2 Understanding check (a Brand Card the human signs line by line; nothing moves on below 100%), 3 Templates (the brand's own approved emails read from Figma, gaps filled from a 250-template layout catalog), 4 Inspiration (reference brands turned into named moves mapped onto those templates). Writes brands/<slug>/ with BRAND.md, VOICE.md, ASSETS.md, BRAND-CARD.html, TEMPLATES.md, INSPO.md and INTAKE.json. Use for 'brand intake', 'onboard a new brand', 'new client', 'learn this brand', 'take in this brand', 'which templates fit this brand', 'use these brands as inspiration', or when someone pastes a brand's URL or Figma link and wants to design for it."
---

# Brand Intake

Design goes wrong when the brand was half understood. This skill makes understanding a gate, not a feeling: every fact has a source, every section has a human yes, and the next phase does not start until the last one is signed.

```
1 BRAND  ──▶  2 UNDERSTOOD?  ──▶  3 TEMPLATES  ──▶  4 INSPIRATION  ──▶  ready to design
 website       Brand Card          their Figma        reference brands
 Figma         signed 100%         + 250 catalog      → named moves
 voice/assets                                          on our templates
```

Everything lands in `brands/<slug>/`. Progress lives in `brands/<slug>/INTAKE.json` (shape in `templates/INTAKE.json`); `scripts/intake_status.py` reads it and prints what's missing. Start every session by running it if the folder exists.

## Needs

| | Phase 1 | Phase 2 | Phase 3 | Phase 4 |
|---|---|---|---|---|
| Website URL | yes | | | reference URLs |
| Node 18+ (`npx dembrandt`) | yes (Claude Code); the Claude app can take an attached JSON instead | | | optional |
| **Figma connection** (Figma MCP) | assets, fonts, variables | | **required**: reads the brand's approved emails | for Figma references |
| Python 3 | `brand_md.py` | `brand_card.py` | `match_templates.py` | |

**Figma is required.** Phase 3 reads the brand's real emails, and phase 1 pulls logos, fonts and colour variables from the brand's file. Check the connection first: call the Figma MCP `whoami`. If it fails, say so plainly, run phase 1 from the website only, mark `figma: "missing"` in INTAKE.json, and stop before phase 3. Never guess what is in a Figma file. See `references/figma.md`.

## Phase 1 · Brand (`references/phase-1-brand.md`)

1. Ask for: brand name, website, 1-3 product pages, the brand's Figma file(s) (emails file, brand/asset file), and anything they already have (brand book PDF, past feedback).
2. **Elements**: run dembrandt on the site, then `scripts/brand_md.py` → `BRAND.md` (Rules File on top, extracted style guide below). Website values land under **Proposed**, never Hard.
3. **Figma**: `get_variable_defs` / `search_design_system` on the brand's file for real colour and type tokens; `get_metadata` to find the logo, product shots and icon sets. Record each asset with file key + node id in `ASSETS.md`. Fonts: note which are web fonts and which won't render in inboxes (fallback stack).
4. **Voice and wording** → `VOICE.md`: read the homepage, 2 product pages, the About page and (from Figma) 5 sent emails. Copy **real sentences** as evidence. Fill: how they greet, how they sell, sentence length, person (we/you), words they use, words they never use, emoji, casing, punctuation habits, CTA verbs. Every line cites where it came from.
5. Fill `INTAKE.json` phase 1 with a source on every field. Missing stays `null`, never invented.

## Phase 2 · Understanding check (`references/phase-2-proof.md`)

The gate. Build the Brand Card: `python3 scripts/brand_card.py brands/<slug>` → `BRAND-CARD.html` (palette, type specimen, buttons, logo, voice rules, words yes/no, 3 sample lines written in their voice, 3 "this is NOT us" lines).

Walk the human through it **one section at a time** and ask: "Right, wrong, or missing?" Record each answer with who and when in INTAKE.json `proof`. Fix wrong ones at the source (re-extract, re-read), not by editing the card.

- The score is `confirmed required fields / required fields` (list in `references/phase-2-proof.md`). Below 100%, phase 3 does not start.
- The sample lines are the real test: if the human would not send them, voice is not understood yet. Rewrite from more evidence, ask again.
- Approved Proposed rules move into Hard or Soft in BRAND.md, each with who and when.

## Phase 3 · Templates (`references/phase-3-templates.md`)

1. **Their own first.** From the brand's Figma emails file, list every email frame (`get_metadata`), keep approved/sent ones, and digest each into a module stack (`HERO-PHOTO-TITLE › PRODUCT-GRID-2x2 › REVIEW-CARD › FOOTER`) with what it fits. Write `templates.json` + `TEMPLATES.md`.
2. **Coverage map.** Lay their library over the email types they will need (welcome, cart, browse, post-purchase, winback, launch, sale, educational, letter, newsletter, restock, gift, reviews). Each type is `covered` (their own approved layout), `thin` (one layout), or `gap`.
3. **Fill gaps from the catalog.** `python3 scripts/match_templates.py brands/<slug>/INTAKE.json --top 3` ranks the 250 layouts in `data/catalog.json` for each thin/gap type, weighted by the brand's traits (product count, photo-led vs text-led, industry). Show the shortlist; the human picks. Picks are layouts to rebuild in the brand's own approved rows and tokens, never copied pixels.
4. Record picks in INTAKE.json `templates` with who and when.

## Phase 4 · Inspiration (`references/phase-4-inspiration.md`)

1. Ask for 3-5 references: brand websites, emails (screenshots or Figma links), or "brands like X".
2. For each, name the **move**, not the look: "a full-bleed product on a colour field with the price as a sticker", "a founder note set like a letter with a handwritten sign-off". One move per line, with where it was seen.
3. Map each move onto a template slot from phase 3: `move → template type → which row it replaces or adds → which brand tokens it uses`. A move that breaks a Hard rule is listed as rejected, with the rule.
4. Write `INSPO.md`. The human approves each mapping. Then the intake is `ready`.

## Done means

`intake_status.py` prints `READY` only when: phase 1 has every required field sourced, phase 2 is at 100% with a named approver, phase 3 has every needed type covered or picked, phase 4 has approved mappings. Hand off with the folder and one line per phase.

## Rules

- Every value has a source (URL, Figma node, file, or a person + date). No source, no value.
- Proposed is not Hard. Nothing becomes a rule without a human yes, with who and when.
- Never edit the brand's Figma files. Read only. Builds go to a page or file the human names.
- The catalog holds layouts, not client work. Never put a brand's name, copy or images into the catalog or any public file.
- Don't run it on brands the person has no reason to study.

## Files

| Path | What |
|---|---|
| `references/phase-1-brand.md` … `phase-4-inspiration.md` | each phase in detail, with the questions to ask |
| `references/figma.md` | which Figma MCP calls each phase uses, and what to do without Figma |
| `references/modules.md` | the module codes used in stacks and the catalog |
| `scripts/brand_md.py` | dembrandt JSON → BRAND.md (no dependencies) |
| `scripts/brand_card.py` | INTAKE.json + BRAND.md + VOICE.md → BRAND-CARD.html |
| `scripts/match_templates.py` | ranks catalog layouts for the brand's gaps |
| `scripts/intake_status.py` | what's done, what's missing, READY or not |
| `templates/` | BRAND.md, VOICE.md, ASSETS.md, INTAKE.json skeletons |
| `data/catalog.json` | 250 email layouts (module stacks, category, fits, score), anonymised |
| `data/fernhill.dembrandt.json` | a made-up extraction for the sample brand Fernhill, for a dry run |
