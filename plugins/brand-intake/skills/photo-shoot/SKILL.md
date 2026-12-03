---
name: photo-shoot
description: "AI product photo shoot that keeps the brand's real packaging: Pomelli (Google Labs) with a reference ad as composition only and the real packshot as the product, 4 variations of ~11 shot ideas, 4:5, ready for emails, ads and social. Use after lead-design or brand-intake, for 'product photos', 'photo shoot', 'better images', 'lifestyle shots of the pack', or when the emails only have flat store packshots."
---

# Photo shoot · real pack, new scenes

Store packshots make flat emails. This step makes ~40 scene photos where **the pack stays exactly as printed** and only the scene changes.

**It runs right after the intake and before `lead-design`:** the emails are designed on these photos, not on store packshots.

## Why Pomelli and not an image model alone
Pomelli (`labs.google.com/pomelli`, a Google account; free while in Labs) takes the real packshot as an input and keeps it. Figma `generate_image` and most text-to-image models redraw the pack: wrong logo, wrong label, invented legal seals. Use those only for backgrounds with no product.

## 1 · Inputs
- The brand's packshots from intake (`brands/<slug>/studio/img/`), one per product you want to shoot, plain background, largest size the store has.
- One reference ad per shot idea, found in step 1b. It is a composition guide only.

## 1b · Find the reference ads (do the search, don't imagine it)
For each shot idea you picked in step 2, search and save one real public image:
- **Pinterest**: `https://www.pinterest.com/search/pins/?q=<category>+product+photography`, then `<category>+<idea>` (e.g. `candy+pack+splash`, `coffee+bag+flat+lay`).
- **Meta Ad Library**: `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&q=<category leader>` for ads that are running now.
- The category leaders' Instagram grids.
Pick the one whose composition beats the brand's current photos most clearly (stronger angle, depth, props, colour). Save it to `brands/<slug>/refs/ads/<idea>.jpg` (a screenshot is fine) and note the URL. No reference found for an idea: drop the idea rather than invent one.

## 2 · Shot ideas (pick ~11, one product each)
1. Pack on a pile of its own product (in a basket, a bowl, a box)
2. A hand pulling product out of the pack
3. A tower of packs with product spilled at the base
4. Ingredients and flavours flying around the pack
5. Product floating around the pack
6. Split screen: pack on one half, a macro of the product on the other
7. Podium + a splash of sauce/drink/powder
8. Flat lay from above with the ingredients
9. Line-up of 3 packs with coloured lights
10. The pack breaking through coloured paper
11. Seasonal scene (the next holiday the brand sells for)

## 3 · In Pomelli
Pomelli needs the person's Google sign-in, so drive it in **their own browser** (Claude in Chrome). If no browser tool is connected, stop and ask them to connect it. Never stand in for Pomelli with Figma `generate_image` or another model: they redraw the pack.
Photoshoot › **Generate or edit images**:
1. Image 1 = the reference ad. Image 2 = the real packshot.
2. Prompt: *"Use image 1 only as the layout and composition reference. The product is image 2: keep the package exactly as it is, same logo, colours, text and shape. Replace the reference's product with it. Do not add any text, logos or labels. 4:5, studio lighting, photorealistic."* Add the scene in one line ("pink basket full of the candy", "watermelon, lime and chile powder flying").
3. Generate 4 variations. Reject any where the pack text changed, the pack is cut off, or extra text appeared.
4. Save the keepers to the Pomelli library.
Never reset or edit the person's Pomelli Business Profile.

## 4 · Download (needs a yes)
Downloads need the person's explicit yes, every time. Results live at `labs.google.com/pomelli_downloads/...` and need their signed-in browser. If the browser blocks several downloads at once, the person allows "multiple downloads" for the site themselves.
Save as `brands/<slug>/studio/shoots/s<idea>-<variation>.jpg` (originals in `shoots/originals/`), and log each set in `shoots/SHOTS.md`: idea, product, reference used, which variations were kept.

## 4b · Done means
`studio/shoots/` holds the kept shots (at least one per idea that ran) and `shoots/SHOTS.md` lists, per idea: product, reference URL, prompt, variations kept and rejected (with why). `lead-design` checks this before it starts.

## 5 · Use them
- `lead-design` (next step): every hero and feature row is built on a shot; store packshots only in small product cards.
- `static-ads`: one shot per ad.
- `brand-dossier`: the photo page shows every set with what it is.

## Never
- Change the pack: the logo, label, legal seals and claims stay as printed.
- Copy the reference's brand, product, text or model.
- Download without the person's yes, or approve a browser prompt for them.
- Use a shot where the pack text is garbled.
