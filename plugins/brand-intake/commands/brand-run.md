---
description: From a brand's URL to a Figma file with 5 on-brand emails, an AI photo shoot, 10 static ads and a design dossier
argument-hint: <brand url> [figma team or file for the output]
---

Run the whole Brand Intake pipeline for $ARGUMENTS, in this order, with the human checkpoints. Use the agents in this plugin (intake, designer, photographer, ad-maker, presenter) or do each step yourself with its skill.

1. **Intake** (`brand-intake` phases 1-2): brand, voice, products, packshots → Brand Card.
   Checkpoint: the person goes through the Brand Card (right / wrong / missing). Designs can be shown before it is 100%, never sent.
2. **Design** (`lead-design`): 5 references as moves, the series plan, 5 hero ideas.
   Checkpoint: the person picks or swaps the hero ideas. Then build the 5 emails and render them.
3. **Photo shoot** (`photo-shoot`): shot list, Pomelli with the real packs.
   Checkpoint: yes before any download. Swap the shots into the emails.
4. **Ads** (`static-ads`): 10 layouts from the shoot, copy from the site.
5. **Dossier** (`brand-dossier`): strategy.json → deck, emails, photos & ads, design dossier.
   Checkpoint: which Figma team the new file goes in. Capture, split into 4 pages, check by screenshot.

Finish with: the Figma link, one line per page, the yellow list for the brand, and what is not verified. Never invent offers, codes, reviews or prices; never edit the brand's own Figma file; never send anything to subscribers.
