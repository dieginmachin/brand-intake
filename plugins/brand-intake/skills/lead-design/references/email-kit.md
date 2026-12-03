# Email kit · copy-ready modules

All modules are 600 px wide, built for a headless render and a Figma capture (not for sending as-is: an ESP build comes after the brand signs). Brand values live in CSS variables; set them once per brand.

```css
:root{
  --d:'Montserrat',Arial,sans-serif;   /* display, 900, uppercase */
  --b:'Montserrat',Arial,sans-serif;   /* body */
  --cta:#00B8D4;      /* the brand's button colour */
  --accent:#FF2E63;   /* main flavour colour */
  --accent-deep:#B3123E; /* a dark shade of it, for sticker shadows */
  --ink:#111; --foot:#1E1E1E;
  --ph:#FFE45C;       /* yellow placeholder */
}
*{box-sizing:border-box;margin:0;padding:0}
mark.ph{background:var(--ph);color:#000;padding:0 5px;border-radius:4px}
.em{width:600px;overflow:hidden}
.s{position:relative;width:600px;overflow:hidden}
.s>.bg,.s>.ov{position:absolute;left:0;top:0;display:block;z-index:1}.s>.ov{z-index:3}
.ct{position:relative;z-index:4;text-align:center}
.abs{position:absolute}
.H{font-family:var(--d);font-weight:900;text-transform:uppercase;line-height:.88;letter-spacing:-1px}
```

## Section with a soft fade

```html
<!-- top colour = previous section's bottom colour -->
<div class="s" style="height:560px;background:linear-gradient(180deg,#E2304A,#FFE9EF)">
  <svg class="bg" width="600" height="560"><!-- 3-4 brand shapes in the gutters only (x<110 or x>490), opacity .55 --></svg>
  <div class="ct"> … </div>
</div>
```

## Hero: type inside the photo

```html
<!-- L / R = the photo's own left and right edge colours; bands above (170) and below (90) -->
<div class="s hero" style="height:860px;background:linear-gradient(90deg,L,R)">
  <img class="ph-img" src="img/pack.jpg" style="left:0;top:170px;width:600px;height:600px">
  <div class="fade" style="height:200px;background:linear-gradient(180deg,transparent,FIRST_BODY_COLOUR)"></div>
  <div class="ct" style="height:860px">
    <img class="logo" src="img/logo-white.png" style="height:46px;margin-top:22px">
    <div class="H abs" style="left:26px;top:96px;font-size:30px;color:#fff">WELCOME TO YOUR</div>
    <div class="H abs out" style="left:18px;top:126px;font-size:118px;letter-spacing:-5px">NEW</div>
    <div class="H abs" style="left:18px;top:650px;font-size:104px;letter-spacing:-5px;color:#fff;text-shadow:6px 6px 0 var(--accent-deep)">FAVOURITE</div>
    <div class="sticker abs" style="right:34px;top:470px;transform:rotate(10deg)">PRODUCT<br>NAME</div>
  </div>
</div>
```
```css
.ph-img{position:absolute;display:block;object-fit:cover;z-index:2;
 -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 70px,#000 calc(100% - 70px),transparent 100%);
 mask-image:linear-gradient(180deg,transparent 0,#000 70px,#000 calc(100% - 70px),transparent 100%)}
.fade{position:absolute;left:0;right:0;bottom:0;z-index:2}
.out{color:transparent;-webkit-text-stroke:3px #fff}          /* empty in Figma: add the stroke after capture */
.sticker{width:120px;height:120px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 19px/1 var(--d);background:#FFD000;color:#000}
```
Other hero ideas on the same frame:
```html
<!-- product line in highlight bars + price stamp -->
<div class="stack abs" style="left:24px;bottom:120px"><span style="background:#fff">SWEET,</span><br><span style="background:#7CD639">SPICY</span><br><span style="background:#000;color:#fff">AND ADDICTIVE.</span></div>
<div class="price abs" style="right:30px;top:120px">$ 0.00<small>PRICE FROM THE SITE</small></div>
<!-- one phrase repeated and fading, the pack rises from the last line -->
<div class="H rep" style="opacity:.25">BUILD YOUR BUNDLE</div><div class="H rep" style="opacity:.5">BUILD YOUR BUNDLE</div><div class="H rep">BUILD YOUR BUNDLE</div>
<!-- giant quote mark + tagline + review card pinned to the pack -->
<div class="H abs" style="left:24px;top:40px;font-size:220px;color:#fff">“</div>
<div class="rvpin abs" style="right:30px;top:520px;transform:rotate(-4deg)">★★★★★ <mark class="ph">Real review, word for word</mark><b>VERIFIED CUSTOMER</b></div>
```
```css
.stack span{display:inline-block;font:900 48px/1 var(--d);padding:8px 14px 4px;margin-bottom:8px;letter-spacing:-1.5px;text-transform:uppercase}
.price{background:#FFD000;color:#000;font:900 34px/1 var(--d);padding:16px 18px 12px;border-radius:18px;transform:rotate(6deg)}
.price small{display:block;font:800 12px var(--d);letter-spacing:1.5px;margin-top:4px}
.rep{white-space:nowrap;font-size:50px;color:#fff;letter-spacing:-3px;line-height:.86}
.rvpin{background:#fff;border-radius:16px;padding:12px 14px;font:700 13px var(--b);max-width:220px;box-shadow:0 12px 26px rgba(0,0,0,.2)}
```

## Sticker headline

```html
<h2 class="stk" style="font-size:40px;color:var(--accent);text-shadow:0 3px 0 var(--accent-deep),0 6px 0 var(--accent-deep),0 10px 14px rgba(0,0,0,.15)">
 <i class="dash l" style="--c:var(--accent)"></i><i class="dash r" style="--c:var(--accent)"></i>5 REASONS TO<br>TRY IT</h2>
```
```css
.stk{position:relative;display:inline-block;font-family:var(--d);font-weight:900;line-height:.95;text-transform:uppercase;margin:0 auto 22px;padding:0 34px}
.dash{position:absolute;top:50%;width:22px;height:5px;border-radius:5px;background:var(--c)}
.dash::before,.dash::after{content:"";position:absolute;width:16px;height:5px;border-radius:5px;background:var(--c)}
.dash.l{left:0;transform:translateY(-50%)}.dash.l::before{top:-14px;left:4px;transform:rotate(25deg)}.dash.l::after{top:14px;left:4px;transform:rotate(-25deg)}
.dash.r{right:0;transform:translateY(-50%)}.dash.r::before{top:-14px;right:4px;transform:rotate(-25deg)}.dash.r::after{top:14px;right:4px;transform:rotate(25deg)}
```

## CTA pill
```html
<a class="pill" style="background:var(--cta);color:#fff">SHOP NOW</a>
```
```css
.pill{display:inline-block;font:900 16px/1 var(--d);letter-spacing:1.5px;text-transform:uppercase;padding:20px 44px;border-radius:999px;text-decoration:none}
```

## Polaroids
```html
<div class="pol"><figure style="transform:rotate(-6deg)"><img src="shoots/a.jpg"><figcaption>PRODUCT A</figcaption></figure>
<figure style="transform:rotate(5deg);margin-top:40px"><img src="shoots/b.jpg"><figcaption>PRODUCT B</figcaption></figure></div>
```
```css
.pol{display:flex;justify-content:center;gap:18px;margin-top:26px}
.pol figure{background:#fff;padding:10px 10px 0;border-radius:6px;box-shadow:0 14px 30px rgba(0,0,0,.18)}
.pol img{width:200px;height:220px;object-fit:cover;display:block;border-radius:3px}
.pol figcaption{font:800 12px/1 var(--d);color:#333;padding:12px 0 14px;text-transform:uppercase;letter-spacing:1px}
```

## Numbered list with dotted dividers
```html
<div class="nl"><div class="it"><span class="n" style="color:var(--accent)">01</span><div><b>Reason one</b><span>One short line from the site.</span></div></div> …</div>
```
```css
.nl{max-width:430px;margin:0 auto;text-align:left}
.nl .it{display:flex;gap:18px;align-items:center;padding:13px 0;border-bottom:2px dotted rgba(0,0,0,.12)}
.nl .it:last-child{border:0}
.nl .n{font:900 46px/1 var(--d);width:64px;flex:none}
.nl b{display:block;font:900 18px/1.1 var(--d);text-transform:uppercase}
.nl span{display:block;font-size:15px;margin-top:3px;opacity:.8}
```

## Zigzag round photos
```html
<div class="zzw"><div class="zz"><img src="shoots/a.jpg" style="border-color:#7CD639"><div><b>STRAIGHT FROM THE BAG</b><span>One line.</span></div></div>
<div class="zz r"><img src="shoots/b.jpg" style="border-color:var(--accent)"><div><b>IN A DRINK</b><span><mark class="ph">Brand recipe</mark></span></div></div></div>
```
```css
.zzw{display:flex;flex-direction:column;gap:22px;max-width:500px;margin:0 auto}
.zz{display:flex;gap:22px;align-items:center;text-align:left}.zz.r{flex-direction:row-reverse;text-align:right}
.zz img{width:200px;height:200px;object-fit:cover;border-radius:50%;border:8px solid;flex:none}
.zz b{display:block;font:900 20px/1.1 var(--d);color:var(--ink)}.zz span{display:block;font-size:15px;color:#333;margin-top:4px}
```

## Icon row (one icon system: round colour tile, white stroke)
```html
<div class="irow"><div><span class="sic" style="background:#7CD639"><svg viewBox="0 0 40 40" width="32" height="32" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21l7 7 15-16"/></svg></span><b>FACT</b><span>from the pack</span></div> …</div>
```
```css
.sic{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex:none;width:58px;height:58px}
.irow{display:flex;justify-content:center;gap:26px;margin:20px auto 0;max-width:480px}
.irow>div{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--ink)}
.irow b{font:900 14px/1.1 var(--d)}.irow span{font-size:13px;opacity:.8}
```

## Soft review card (placeholder until the brand sends real reviews)
```html
<div class="srv"><img src="shoots/a.jpg"><div><div class="st">★★★★★</div>
<p><mark class="ph">Real customer review, word for word</mark></p><b>✓ <mark class="ph">Name</mark> · verified buyer</b></div></div>
```
```css
.srv{display:flex;gap:16px;align-items:center;border-radius:22px;padding:14px;background:#fff;box-shadow:0 12px 30px rgba(0,0,0,.10);text-align:left;color:var(--ink);max-width:470px;margin:0 auto 18px}
.srv.flip{flex-direction:row-reverse}
.srv img{width:130px;height:130px;object-fit:cover;border-radius:16px;flex:none}
.srv .st{color:#FFB800;letter-spacing:2px}.srv p{font-size:15px;line-height:1.4;font-weight:600}
.srv b{display:flex;gap:6px;margin-top:8px;font:700 12px var(--b);color:#555}
```

## Coupon ticket
```html
<div class="cp"><span>YOUR FIRST ORDER</span><b><mark class="ph">10% OFF</mark></b><span>with code <mark class="ph">CODE</mark></span></div>
```
```css
.cp{display:inline-flex;flex-direction:column;gap:6px;border:3px dashed var(--accent);border-radius:22px;padding:22px 46px;color:var(--ink);font:800 14px var(--d);letter-spacing:2px;background:rgba(255,255,255,.6)}
.cp b{font-size:52px;letter-spacing:-1px}
```

## Product mini-cards (flat flavour colour, circle behind the pack)
```html
<div class="scrow"><div class="sc" style="background:#C5812C"><i style="background:#E43022"></i><img src="img/p1.jpg"><b>PRODUCT</b><span><mark class="ph">$ price</mark></span></div> …</div>
```
```css
.scrow{display:flex;gap:14px;justify-content:center;padding:0 40px}
.sc{position:relative;flex:1;border-radius:22px;overflow:hidden;padding:16px 10px;color:#fff;text-align:center}
.sc i{position:absolute;left:50%;top:22px;width:120px;height:120px;border-radius:50%;transform:translateX(-50%);opacity:.9}
.sc img{position:relative;width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px}
.sc b{display:block;font:900 13px/1.15 var(--d);margin-top:10px;text-transform:uppercase}.sc span{display:block;font-size:12px;margin-top:4px}
```

## FAQ in the brand's humour
```css
.faq{max-width:440px;margin:0 auto;text-align:left}
.faq>div{padding:16px 0;border-bottom:2px solid rgba(0,0,0,.08)}
.faq b{display:flex;justify-content:space-between;font:900 16px var(--d);text-transform:uppercase}
.faq span{display:block;font-size:14px;margin-top:6px}
```

## Trust row + wave into the footer
```html
<div class="wv" style="background:LAST_SECTION_COLOUR"><svg width="600" height="60" viewBox="0 0 600 60" preserveAspectRatio="none">
<path d="M0 27 C120 3 220 54 330 30 S520 6 600 24 L600 60 L0 60Z" fill="#1E1E1E"/></svg></div>
<div class="s" style="background:var(--foot);padding:30px"><div class="trust">
 <div>🚚<span>Free shipping from <mark class="ph">$ amount</mark></span></div><div>✓<span>Secure payment</span></div><div>♡<span>Returns (the brand's own line)</span></div></div></div>
```
```css
.wv{width:600px;line-height:0}.wv svg{display:block}
.trust{display:flex;justify-content:center;gap:20px;color:#fff}
.trust>div{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;font:700 12px/1.35 var(--b);max-width:150px}
```

## Raster backgrounds for the Figma capture
Section SVGs full of shapes make `generate_figma_design` time out. Keep text live, rasterise only the decoration:
1. In the generator, every background SVG goes through one function. With `--raster`, it stores the SVG and returns `<img class="bg" src="bgs/b01.png" width=… height=…>`.
2. Write each SVG to `bgs/b01.html` with `<meta charset="utf-8">` (without it, quote marks turn into garbage) and a transparent body.
3. Render each at 2x: `"<chrome>" --headless=new --default-background-color=00000000 --hide-scrollbars --force-device-scale-factor=2 --window-size=<w>,<h> --screenshot=bgs/b01.png bgs/b01.html`.
4. Capture `emails-figma.html`, which now has light PNG layers and live text.
