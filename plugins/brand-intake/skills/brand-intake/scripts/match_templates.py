#!/usr/bin/env python3
"""Rank catalog layouts for the brand's thin or missing email types.

Usage: python3 match_templates.py brands/<slug>/INTAKE.json [--catalog data/catalog.json] [--top 3] [--type sale] [--json]
Reads traits, templates.needed, templates.coverage and templates.own from INTAKE.json.
Python 3, no dependencies. Prints a shortlist with the reasons for each score.
"""
import argparse, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
WORDS = {
    "products": {"1": ["single", "one product", "hero product", "focus"], "few": ["bundle", "duo", "few", "pair"],
                 "many": ["grid", "catalog", "range", "collection", "many"]},
    "photo_led": ["photo", "lifestyle", "image", "visual", "packshot"],
    "text_led": ["letter", "story", "educational", "tips", "founder", "note"],
}


def mods_of(stack):
    return {re.split(r"[\s(×x]", m.strip())[0].upper() for m in stack if m.strip()}


def score(t, typ, traits, own_mods):
    s, why = 0.0, []
    if t.get("category") == typ:
        s += 5; why.append("same type")
    elif typ in (t.get("fits") or "").lower():
        s += 3; why.append("fits mentions " + typ)
    else:
        return 0, []
    fits = (t.get("fits", "") + " " + t.get("hero", "")).lower()
    p = traits.get("products")
    if p in WORDS["products"] and any(w in fits for w in WORDS["products"][p]):
        s += 1.5; why.append(f"suits {p} product(s)")
    if traits.get("photo_led") and any(w in fits for w in WORDS["photo_led"]):
        s += 1; why.append("photo-led")
    if traits.get("text_led") and any(w in fits for w in WORDS["text_led"]):
        s += 1; why.append("text-led")
    if traits.get("industry") and traits["industry"] == t.get("industry"):
        s += 0.5; why.append("same industry")
    m = mods_of(t.get("mods", []))
    if own_mods and m:
        ov = len(m & own_mods) / len(m)
        s += 2 * ov; why.append(f"{round(ov*100)}% rows the brand already has")
    s += (t.get("score") or 3) * 0.4
    return round(s, 2), why


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("intake")
    ap.add_argument("--catalog", default=os.path.join(HERE, "..", "data", "catalog.json"))
    ap.add_argument("--top", type=int, default=3)
    ap.add_argument("--type", action="append")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    d = json.load(open(a.intake))
    cat = json.load(open(a.catalog))
    t = d.get("templates", {})
    cov = t.get("coverage", {})
    types = a.type or [n for n in (t.get("needed") or []) if cov.get(n) != "covered"]
    own = set()
    for e in t.get("own", []):
        own |= mods_of(e.get("mods", []))
    out = {}
    for typ in types:
        ranked = sorted(((score(x, typ, d.get("traits", {}), own), x) for x in cat), key=lambda r: -r[0][0])
        seen, rows = set(), []
        for (sc, why), x in ranked:
            lay = x.get("layout") or " › ".join(x.get("mods", []))
            if sc <= 0 or lay in seen:
                continue
            seen.add(lay)
            rows.append({"id": x["id"], "score": sc, "why": why, "layout": lay, "fits": x.get("fits")})
            if len(rows) == a.top:
                break
        out[typ] = rows
    if a.json:
        print(json.dumps(out, indent=2)); return
    for typ, rows in out.items():
        print(f"\n{typ.upper()}  ({cov.get(typ, 'gap')})")
        if not rows: print("  nothing in the catalog for this type")
        for r in rows:
            print(f"  {r['id']}  {r['score']:>5}  {r['layout']}")
            print(f"         fits: {r['fits']}  ·  why: {', '.join(r['why'])}")


if __name__ == "__main__":
    main()
