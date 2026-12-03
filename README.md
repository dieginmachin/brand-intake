# Brand Intake

**Make Claude get the brand before it designs a thing. Then let it design.**

A free, open source Claude plugin. Give it a brand's URL; you get back a Figma file with:

1. **A Brand Card** the brand signs line by line (colours, type, voice, products, assets, every value with its source)
2. **An AI photo shoot** that keeps the real packaging (Pomelli, ~11 scene ideas × 4 variations, each composed from a real reference ad found on Pinterest or the Meta Ad Library)
3. **5 on-brand emails built on those photos** (4 welcome + 1 seasonal), laid out from public references (Email Love, Pinterest) that are noticeably better than the brand's own, type set inside the photo in every hero, every row labelled Observed / Inferred / To confirm
4. **10 static ads** (4:5) from the shoot, with the brand's own lines
5. **A design dossier**: deck, emails at real size, photos & ads, and how every row was made, split into 4 Figma pages

```
/brand-run https://brand.com
```

Order: intake → photo shoot → references + emails on the shoot → ads → Figma dossier. Photos come first, so the emails are never built on flat store packshots.

| Skill | Agent | Writes |
|---|---|---|
| `brand-intake` | intake | `BRAND.md`, `VOICE.md`, `ASSETS.md`, `BRAND-CARD.html`, `INTAKE.json` |
| `photo-shoot` | photographer | `refs/ads/`, `studio/shoots/` + `SHOTS.md` |
| `lead-design` | designer | `refs/REFS.md`, `studio/emails.html` + a decision card per email |
| `static-ads` | ad-maker | `studio/ads/` (`scripts/build_ads.py ads.json`) |
| `brand-dossier` | presenter | `studio/dossier/` (`scripts/build_dossier.py strategy.json`) + the Figma file |

Nothing is invented: offers, codes, reviews, shipping and missing prices stay as yellow placeholders until the brand answers them. Nothing is sent to anyone.

## What it produced

First full run: a Mexican chile-candy brand (anonymised here), from its website only. 5 emails, 36 photo-shoot images in 11 scene ideas, 10 static ads and a 4-page Figma file, in one afternoon. Every hero put the type inside the photo; reviews, offer and shipping stayed yellow for the brand to fill.

## The four intake gates

Each gate writes a file you can read, and the next one doesn't open until a human says yes to the last.

| Gate | What happens | Writes |
|---|---|---|
| **1 · Brand** | Website extraction (dembrandt) + the brand's Figma for real tokens, logos, fonts. 5 sent emails read for voice. Every value keeps its source. | `BRAND.md`, `VOICE.md`, `ASSETS.md` |
| **2 · Understood?** | A Brand Card you walk section by section: right, wrong or missing. Three sample lines in their voice are the real test. Below 100%, gate 3 stays shut. | `BRAND-CARD.html`, `INTAKE.json` |
| **3 · Templates** | The brand's approved emails read from Figma into module stacks, a coverage map across 13 email types, and the top catalog layouts for every gap. | `templates.json`, `TEMPLATES.md` |
| **4 · Inspiration** | 3 to 5 reference brands turned into named moves, each mapped to a template row in this brand's tokens, or rejected by a Hard rule. | `INSPO.md` |

`intake_status.py` prints `READY` only when all four are signed.

## Install

**Claude Code**
```
/plugin marketplace add dieginmachin/brand-intake
/plugin install brand-intake@brand-intake
```
Then connect the official Figma MCP server and run `/brand-run fernhill.com`, or one step at a time: *"brand intake for fernhill.com, their emails are in Figma: &lt;link&gt;"*.

**Claude app**: download the skill zips from Releases (`brand-intake.zip`, `lead-design.zip`, `photo-shoot.zip`, `static-ads.zip`, `brand-dossier.zip`), upload each in Settings › Capabilities › Skills, and turn on the Figma connector. The app can't run `npx`, so run `npx dembrandt <url> --save-output` once and attach the JSON.

## Requirements

- **Figma MCP server (required for gate 3, used in gate 1).** Read only: the skill never edits a brand's file. Without Figma, gates 1 and 2 run from the website and gate 3 tells you it's blocked.
- Node 18+ for `npx dembrandt` (Claude Code), Python 3 for the scripts, Chrome for headless renders. No other dependencies.
- A Google account for Pomelli (labs.google.com/pomelli) for the photo shoot. You approve every download.

## The 249 layouts

`plugins/brand-intake/skills/brand-intake/data/catalog.json` holds email layouts read from real, approved client emails, anonymised: module stack, email type, what it fits, industry and a score. **No brand names, copy, images or Figma links.** You rebuild a layout from the brand's own approved rows and tokens.

```
python3 scripts/match_templates.py brands/<slug>/INTAKE.json --top 3
```

## Try it without a brand

`examples/fernhill/` is a made-up brand. `python3 scripts/intake_status.py examples/fernhill` shows a 95% intake with one wrong field; `brand_card.py examples/fernhill` renders its card.
`static-ads/examples/ads.example.json` and `brand-dossier/examples/strategy.example.json` show the shape of the ads and the dossier for the same made-up brand.

## Licence

MIT. Built by Diego Garza at Hall Of Templates. The next step after an intake is [Email Studio](https://www.halloftemplates.com/studio-founding).
