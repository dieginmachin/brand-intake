#!/usr/bin/env python3
"""What's done, what's missing, READY or not.

Usage: python3 intake_status.py brands/<slug>[/INTAKE.json] [--json]
Python 3, no dependencies.
"""
import json, sys, os

REQUIRED = ["palette.primary", "palette.secondary", "palette.background", "palette.text",
            "type.display", "type.body", "type.email_fallback", "button.shape", "button.colour",
            "logo.light", "logo.dark", "photo.style", "voice.greeting", "voice.person", "voice.length",
            "voice.words_yes", "voice.words_no", "voice.cta_verbs", "voice.signoff", "assets.products"]
PROOF = REQUIRED + ["samples"]


def filled(v):
    return v not in (None, "", [], {})


def status(d):
    p1 = d.get("phase1", {})
    p1_missing = [k for k in REQUIRED if not (filled(p1.get(k, {}).get("value")) and filled(p1.get(k, {}).get("source")))]
    proof = d.get("proof", {})
    confirmed = [k for k in PROOF if proof.get(k, {}).get("state") in ("confirmed", "n/a")]
    score = round(100 * len(confirmed) / len(PROOF))
    open_proof = [k for k in PROOF if k not in confirmed]
    t = d.get("templates", {})
    needed = t.get("needed") or []
    cov = t.get("coverage", {})
    picked = {p.get("type") for p in t.get("picks", [])}
    gaps = [n for n in needed if cov.get(n) != "covered" and n not in picked]
    moves = d.get("inspo", {}).get("moves", [])
    moves_open = [m.get("move") for m in moves if m.get("state") not in ("approved", "rejected")]
    figma = d.get("figma", {}).get("state")
    phases = {
        "1 brand": not p1_missing,
        "2 understood": score == 100,
        "3 templates": figma == "connected" and bool(needed) and not gaps,
        "4 inspiration": bool(moves) and not moves_open,
    }
    return {"brand": d.get("brand"), "figma": figma, "phase1_missing": p1_missing, "understood": score,
            "proof_open": open_proof, "template_gaps": gaps, "needed": needed, "moves_open": moves_open,
            "phases": phases, "ready": all(phases.values())}


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    path = sys.argv[1]
    if os.path.isdir(path):
        path = os.path.join(path, "INTAKE.json")
    s = status(json.load(open(path)))
    if "--json" in sys.argv:
        print(json.dumps(s, indent=2)); return
    print(f"{s['brand']} · Figma: {s['figma']}")
    for name, ok in s["phases"].items():
        print(f"  {'✓' if ok else '·'} {name}")
    print(f"  understood: {s['understood']}%")
    if s["phase1_missing"]: print("  phase 1 missing a value or a source:", ", ".join(s["phase1_missing"]))
    if s["proof_open"]: print("  not confirmed yet:", ", ".join(s["proof_open"]))
    if s["figma"] != "connected": print("  phase 3 blocked: connect Figma (see references/figma.md)")
    if not s["needed"]: print("  phase 3: ask which email types they will send (templates.needed)")
    if s["template_gaps"]: print("  template gaps:", ", ".join(s["template_gaps"]))
    if s["moves_open"]: print("  inspiration moves waiting:", "; ".join(map(str, s["moves_open"])))
    print("READY" if s["ready"] else "NOT READY")


if __name__ == "__main__":
    main()
