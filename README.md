# Brand Intake

**Make Claude get the brand before it designs a thing.**

A free, open source Claude skill with four gates. Each gate writes a file you can read, and the next one doesn't open until a human says yes to the last.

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
Then connect the official Figma MCP server and say: *"brand intake for fernhill.com, their emails are in Figma: &lt;link&gt;"*.

**Claude app**: download `brand-intake.zip` from Releases, upload it in Settings › Capabilities › Skills, and turn on the Figma connector. The app can't run `npx`, so run `npx dembrandt <url> --save-output` once and attach the JSON.

## Requirements

- **Figma MCP server (required for gate 3, used in gate 1).** Read only: the skill never edits a brand's file. Without Figma, gates 1 and 2 run from the website and gate 3 tells you it's blocked.
- Node 18+ for `npx dembrandt` (Claude Code), Python 3 for the scripts. No other dependencies.

## The 250 layouts

`plugins/brand-intake/skills/brand-intake/data/catalog.json` holds email layouts read from real, approved client emails, anonymised: module stack, email type, what it fits, industry and a score. **No brand names, copy, images or Figma links.** You rebuild a layout from the brand's own approved rows and tokens.

```
python3 scripts/match_templates.py brands/<slug>/INTAKE.json --top 3
```

## Try it without a brand

`examples/fernhill/` is a made-up brand. `python3 scripts/intake_status.py examples/fernhill` shows a 95% intake with one wrong field; `brand_card.py examples/fernhill` renders its card.

## Licence

MIT. Built by Diego Garza at Hall Of Templates. The next step after an intake is [Email Studio](https://www.halloftemplates.com/studio-founding).
