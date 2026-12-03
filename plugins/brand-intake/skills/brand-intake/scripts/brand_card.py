#!/usr/bin/env python3
"""INTAKE.json → BRAND-CARD.html, the page the human signs in phase 2.

Usage: python3 brand_card.py brands/<slug> [--out BRAND-CARD.html]
Python 3, no dependencies. Shows each field with its source and its proof state.
"""
import argparse, html, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from intake_status import status  # noqa: E402

E = html.escape
STATE = {"confirmed": ("✓", "#1f8a4c"), "wrong": ("✗", "#b42318"), "missing": ("?", "#8a5b00"), "n/a": ("–", "#7f8a84")}


def val(p, k):
    v = p.get(k, {}).get("value")
    return ", ".join(v) if isinstance(v, list) else (v or "")


def src(p, k):
    return p.get(k, {}).get("source") or "no source yet"


def badge(proof, k):
    st = proof.get(k, {}).get("state")
    sym, col = STATE.get(st, ("·", "#b9c0bb"))
    who = proof.get(k, {}).get("by")
    t = f' title="{E(who)} · {E(proof[k].get("at", ""))}"' if who else ""
    return f'<span class="b" style="--c:{col}"{t}>{sym}</span>'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--out")
    a = ap.parse_args()
    d = json.load(open(os.path.join(a.folder, "INTAKE.json")))
    p, pr, s = d.get("phase1", {}), d.get("proof", {}), status(d)
    sw = "".join(
        f'<div class="sw"><i style="background:{E(val(p,k) or "#fff")}"></i><b>{E(k.split(".")[1])}</b><code>{E(val(p,k) or "missing")}</code><small>{E(src(p,k))}</small>{badge(pr,k)}</div>'
        for k in ("palette.primary", "palette.secondary", "palette.background", "palette.text"))
    rows = "".join(
        f'<tr><th>{E(k)}</th><td>{E(val(p,k)) or "<em>missing</em>"}</td><td><small>{E(src(p,k))}</small></td><td>{badge(pr,k)}</td></tr>'
        for k in p if not k.startswith("palette"))
    sm = d.get("samples", {})
    samples = "".join(f'<li><b>{E(k)}</b> {E(sm.get(k) or "not written yet")}</li>' for k in ("subject", "headline", "cta"))
    notus = "".join(f"<li>{E(x)}</li>" for x in sm.get("not_us", []))
    disp, body = E(val(p, "type.display") or "Georgia"), E(val(p, "type.body") or "system-ui")
    btn = E(val(p, "button.colour") or "#111")
    radius = "999px" if "pill" in val(p, "button.shape").lower() else ("0" if "square" in val(p, "button.shape").lower() else "8px")
    out = a.out or os.path.join(a.folder, "BRAND-CARD.html")
    open(out, "w").write(f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(d.get('brand',''))} · Brand Card</title>
<style>
:root{{--ink:#121110;--mute:#7f8a84;--line:#e4e0d6;--paper:#f6f4ee}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,sans-serif}}
.w{{max-width:980px;margin:0 auto;padding:40px 16px 80px}}
h1{{font:400 clamp(40px,7vw,72px)/1 {disp},Georgia,serif;margin:0 0 6px;letter-spacing:-.02em}}
.score{{display:inline-flex;gap:10px;align-items:center;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);font-weight:600}}
.bar{{height:8px;border-radius:9px;background:#e9e6dd;overflow:hidden;margin:14px 0 30px}}.bar i{{display:block;height:100%;width:{s['understood']}%;background:linear-gradient(90deg,#1fa45a,#7ad99f)}}
h2{{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin:34px 0 12px}}
.pal{{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}}
.sw{{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px;position:relative}}.sw i{{display:block;height:70px;border-radius:9px;border:1px solid rgba(0,0,0,.06);margin-bottom:8px}}
.sw b{{display:block}}.sw code{{font-size:13px}}.sw small,td small{{display:block;color:var(--mute);font-size:11.5px}}
.b{{position:absolute;top:10px;right:10px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;font-size:13px;font-weight:700}}
td .b{{position:static}}
.spec{{background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px}}.spec .d{{font:400 44px/1.05 {disp},Georgia,serif}}.spec .t{{font-family:{body},system-ui;color:#444;margin-top:8px}}
.btn{{display:inline-block;margin-top:16px;padding:12px 22px;background:{btn};color:#fff;border-radius:{radius};font-weight:600}}
table{{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}}th,td{{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}}th{{font-weight:600;white-space:nowrap}}
ul{{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 16px 16px 34px;margin:0}}li{{margin:6px 0}}
.no li{{text-decoration:line-through;color:#b42318}}
@media(max-width:600px){{table,tbody,tr,td,th{{display:block}}tr{{border-bottom:1px solid var(--line)}}td,th{{border:0;padding:4px 12px}}}}
</style></head><body><div class="w">
<h1>{E(d.get('brand',''))}</h1>
<span class="score">Understood {s['understood']}% · {'READY' if s['ready'] else 'not ready'}</span>
<div class="bar"><i></i></div>
<h2>Palette</h2><div class="pal">{sw}</div>
<h2>Type and button</h2><div class="spec"><div class="d">The quick brown fox</div><div class="t">Body copy in {body}. Fallback in inboxes: {E(val(p,'type.email_fallback') or 'missing')}.</div><span class="btn">{E((val(p,'voice.cta_verbs').split(',')[0] or 'Shop now'))}</span></div>
<h2>Everything else</h2><table>{rows}</table>
<h2>Would you send these?</h2><ul>{samples}</ul>
<h2>Not us</h2><ul class="no">{notus or '<li>not written yet</li>'}</ul>
</div></body></html>""")
    print("wrote", out)


if __name__ == "__main__":
    main()
