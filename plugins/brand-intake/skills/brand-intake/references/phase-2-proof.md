# Phase 2 · Understanding check

The gate between "we read the brand" and "we design for the brand".

## Build the card
`python3 scripts/brand_card.py brands/<slug>` → `brands/<slug>/BRAND-CARD.html`. One page: palette swatches with hex and source, type specimen, button, logo, voice table, words yes/no, 3 sample lines in the brand's voice, 3 lines that are NOT the brand.

## Walk it, one section at a time
For each section ask: "Right, wrong, or missing?" Record in INTAKE.json:
```json
"proof": { "palette": {"state":"confirmed","by":"Ana (client)","at":"2026-12-03"} }
```
States: `confirmed`, `wrong` (fix at the source, re-ask), `missing` (go find it, re-ask), `n/a` (only with a reason).

## Score
`confirmed required / required`. Required = the list at the end of phase-1-brand.md plus `samples` (the 3 sample lines). Below 100%: phase 3 does not start. `intake_status.py` prints the score and what's open.

## The sample-line test
Write 3 lines the brand would send (a subject line, a hero headline, a CTA) using only VOICE.md. Ask: "Would you send these as they are?" A no means voice is not understood: read more emails, rewrite, ask again. Also show 3 lines that break the voice and ask if they would be rejected; a "those are fine too" means the words_no list is wrong.

## Rules into the Rules File
Each Proposed rule the human approves moves into Hard (blocks export) or Soft (warns) in BRAND.md with who and when. Rejected ones are deleted, not kept as maybes.
