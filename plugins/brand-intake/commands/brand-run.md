---
description: From a brand's URL to a Figma file with an AI photo shoot, 5 on-brand emails built on those photos, 10 static ads and a design dossier
argument-hint: <brand url> [figma team or file for the output]
---

Run the whole Brand Intake pipeline for $ARGUMENTS, in this order, with the human checkpoints. Use the agents in this plugin (intake, photographer, designer, ad-maker, presenter) or do each step yourself with its skill. The order matters: **photos first, then emails.** Emails built on flat store packshots are the thing this pipeline exists to beat.

1. **Intake** (`brand-intake` phases 1-2): brand, voice, products, packshots → Brand Card.
   Checkpoint: the person goes through the Brand Card (right / wrong / missing). Designs can be shown before it is 100%, never sent.
2. **Photo shoot** (`photo-shoot`): for each shot idea, find a reference ad on Pinterest or the Meta Ad Library (composition only), then make the scene in Pomelli with the brand's real packshot, 4 takes per idea.
   Needs the person's signed-in browser (Claude in Chrome). If no browser tool is connected, stop and ask; never fake this step with an image model that redraws the pack.
   Checkpoint: yes before any download.
   Gate: `studio/shoots/` has kept shots and `shoots/SHOTS.md` lists them. Only if the person says to skip the shoot, go on with store packshots and say so in the report.
3. **Design** (`lead-design`): 5 references from Pinterest, Email Love or another public library, each **noticeably better than the brand's own emails and site** on a named point, written as moves → series plan → 5 hero ideas.
   Checkpoint: the person picks or swaps the hero ideas. Then build the 5 emails **on the shoot's photos** (store packshots only for small product cards) and render them.
4. **Ads** (`static-ads`): 10 layouts from the shoot, copy from the site.
5. **Dossier** (`brand-dossier`): strategy.json → deck, emails, photos & ads, design dossier.
   Checkpoint: which Figma team the new file goes in. Capture, split into 4 pages, check by screenshot.

Finish with: the Figma link, one line per page, the yellow list for the brand, and what is not verified (say plainly if the shoot or any reference search was skipped). Never invent offers, codes, reviews or prices; never edit the brand's own Figma file; never send anything to subscribers.
