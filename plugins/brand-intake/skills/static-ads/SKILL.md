---
name: static-ads
description: "Makes 10 static ads (4:5, 1080x1350) from the photo-shoot images, one layout idea each (sticker headline, quote band, highlight bars + price stamp, big claim + CTA, checklist offer, split-screen words, question hook, review card, seasonal + deadline, line-up), with copy taken from the brand's own site. Use after photo-shoot, for 'static ads', 'ad ideas', 'Meta ads from these photos', or 'turn the shoot into ads'."
---

# Static ads · 10 layouts, the brand's own words

One ad = one photo-shoot image + one layout + a line the brand already wrote. Anything not on the site is a yellow placeholder.

## 1 · Pick 10
For each layout, choose the shot whose composition leaves room for it (empty sky for a sticker headline, a clear half for split-screen, a calm area for a review card).

| Layout | What it is | Copy source |
|---|---|---|
| `sticker` | One big sticker headline on top, CTA pill below | a line from About or the homepage |
| `band` | Tilted black band with the product description | product page, word for word |
| `bars` | 3 stacked colour bars + price stamp | product line + real price |
| `claim` | Big claim + CTA | homepage hero line |
| `checklist` | White card with 3 ticks + CTA | the bundle / offer mechanics |
| `split` | Photo split in two, one phrase per half | short pair you can defend |
| `question` | A question hook | a question the brand asks on its site |
| `review` | Review card on the photo | a real review (placeholder until sent) |
| `seasonal` | Eyebrow + seasonal headline + deadline | seasonal product name, date to confirm |
| `lineup` | Range title over 3 packs | collection title |

## 2 · Write ads.json
Shape: `examples/ads.example.json`. Brand tokens (`cta`, `accent`, `accent_deep`, `font`, `logo` path or empty for a text mark), then one entry per ad: `layout`, `shot`, `lines`, `cta`, optional `tag`, `price`, `eyebrow`, `color`/`deep` (sticker layer and its dark shade), `why` (one line for the board). `[[text]]` becomes a yellow placeholder; `<br>` breaks a line.

## 3 · Build and render
```
python3 scripts/build_ads.py brands/<slug>/studio/ads.json --out brands/<slug>/studio/ads
for f in brands/<slug>/studio/ads/one-*.html; do
  "<chrome>" --headless=new --hide-scrollbars --window-size=1080,1350 --virtual-time-budget=5000 \
    --screenshot="${f%.html}.png" "file://$PWD/$f"; done
```
(`<chrome>` on macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.) `ads.html` is the board of all 10 with the reason under each.

## 4 · Check
Read each PNG: headline not over the pack's logo, no text on faces or hands, CTA readable, placeholders still yellow. Swap the shot before shrinking the type.

## Never
- Invent a claim, price, discount, review or deadline.
- Put text over the pack's legal seals or label.
- Use another brand's slogan or a reference ad's copy.
