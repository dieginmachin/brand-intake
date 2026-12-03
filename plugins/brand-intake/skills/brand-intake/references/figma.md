# Figma: what each phase calls

The Figma MCP server (official) must be connected. Check with `whoami`. Call `create_session` with the file key before other file tools and reuse the session id.

| Phase | Call | For |
|---|---|---|
| 1 | `get_variable_defs` | colour and type tokens |
| 1 | `search_design_system` | logo, buttons, icons in libraries |
| 1 | `get_metadata` + `get_design_context` | text of 5 sent emails for VOICE.md |
| 3 | `get_metadata` | list email frames and their top-level rows |
| 3 | `get_screenshot` | only when layer names don't say what a row is |
| 4 | `get_screenshot` | Figma references |

Read only. Never call write tools on the brand's files during intake.

## Without Figma
Phase 1 runs from the website (no tokens from Figma, no email text: VOICE.md uses site copy only and says so). Phase 2 runs. Phase 3 stops: set `figma: "missing"` and tell the person what is blocked. Phase 3 can run on screenshots of approved emails as a fallback, with every stack marked `from screenshot`.
