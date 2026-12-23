---
'eslint-plugin-lit-a11y': patch
---

Fix CVE-2026-133245 (GHSA-wp8c-jm64-5g84) in `parse5` by removing the unused `parse5` and `dom5` dependencies, replacing `parse5-htmlparser2-tree-adapter@6` with `domhandler`, and requiring `eslint-plugin-lit@^2.4.0` (which depends on the patched `parse5@^8.1.1`).
