# Backlog — Dynamic Content Rendering

## Task Status Values

`not-started` · `in-progress` · `blocked` · `done`

## Ordered Tasks

| Order | Task ID | Parent/Sub-feature | Workstream | Summary | Requirement IDs | Depends On | Owned Paths | Verification | Status | Branch | Commit Ref | Evidence |
|---:|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DCR-001 | F-002 | WS-DCR-01 | إنشاء وحدات JS (`main.js`, `render.js`) وربط bootstrap بالصفحة | REQ-STACK-003,REQ-STACK-011,REQ-DATA-016,REQ-DATA-023,REQ-ACC-001 | TF-002 | `assets/js/main.js`, `assets/js/render.js`, `index.html` (script tag only) | static serve + console clean | `done` | `feature/F-002-dynamic-content-rendering` | `feat(DCR-001): bootstrap vanilla js modules` | Added ES modules `assets/js/main.js` + `assets/js/render.js` (page element lookup helpers); `index.html` already had module script hook (no edit); `node --input-type=module --check` passed; DOM-stub bootstrap checks passed for `ready` and `loading→DOMContentLoaded` with 0 console errors; static server returned HTTP 200 `text/javascript` for both modules and 200 `text/html`; banned-pattern `rg` clean. Limitation: no browser binary was available, so real-browser console was not captured. |
| 2 | DCR-002 | F-002 | WS-DCR-01 | إنشاء `business.json` و`links.json` demo schema (PRESS STORE demo) | REQ-STACK-004,REQ-DATA-002,REQ-DATA-004,REQ-DATA-005,REQ-DATA-006,REQ-DATA-007,REQ-DATA-008,REQ-DATA-009,REQ-DATA-024,REQ-DES-009,REQ-PRES-002,REQ-PRES-004,REQ-ACC-003 | DCR-001 | `data/business.json`, `data/links.json` | `python3 -m json.tool` | `done` | `feature/F-002-dynamic-content-rendering` | `feat(DCR-002): add business and links json schemas` | Added `data/business.json` (PRESS STORE demo: name, tagline, logo src/alt, theme colors matching F-001 vars) and `data/links.json` (array of 2 valid LinkItems: `website`, `whatsapp` with canonical lowercase types); removed obsolete `data/.gitkeep`; `python3 -m json.tool` passed for both files; Node contract/schema check passed (required fields, unique IDs, canonical types, valid hex colors); static server returned HTTP 200 `application/json` for both; unsafe-pattern `rg` clean. |
| 3 | DCR-003 | F-002 | WS-DCR-01 | تنفيذ render dinámico للبطاقات باستخدام دالة reusable + map | REQ-DATA-001,REQ-DATA-016,REQ-DATA-017,REQ-DATA-019,REQ-DATA-020,REQ-ANIM-006,REQ-ACC-004,REQ-ACC-005,REQ-ACC-006,REQ-ACC-010 | DCR-002,TF-005 | `assets/js/render.js`, `assets/js/main.js` | JSON add/remove demo | `done` | `feature/F-002-dynamic-content-rendering` | `feat(DCR-003): render link cards dynamically from json` | Added `render.js` `createLinkCard`/`renderLinks` (DOM APIs + `map()`, `.link-card.reveal-card` for CSS animation hook, `textContent` only) and `main.js` `fetch("data/links.json")` with loading/empty/error states and status messages; `index.html` unchanged (no hardcoded cards). Evidence: `node --input-type=module --check` passed; DOM-stub render checks `2→3→1→0` passed; static-server integration across temporary JSON edits rendered `2→3→1` cards matching JSON and restored file unchanged; loading→DOMContentLoaded, empty, and fetch-error states passed; unsafe-pattern `rg` clean. Limitation: no browser binary, so verification used Node DOM stub rather than real browser. |
| 4 | DCR-004 | F-002 | WS-DCR-01 | تطبيق business profile (name/logo/theme) على DOM/CSS variables | REQ-DATA-005,REQ-DATA-006,REQ-DATA-007,REQ-PRES-004,REQ-ACC-003 | DCR-002,TF-003 | `assets/js/main.js`, `assets/js/render.js` | edit business.json + reload | `done` | `feature/F-002-dynamic-content-rendering` | `feat(DCR-004): apply business profile to page theme` | Added `applyBusinessProfile` in `render.js` (name/tagline/logo `src`+`alt` via `textContent`/attributes, theme CSS vars `--color-primary`/`--color-bg`/`--color-text` on `documentElement`; CSS.supports color validation with contract fallbacks `#0f766e`/`#f8fafc`/`#0f172a` and safe relative logo path fallback) and `main.js` fetches `business.json` alongside `links.json` with safe error handling. Evidence: syntax check passed; DOM-stub apply/fallback checks passed; static-server integration with temporary valid edit reflected name/tagline/logo/colors; temporary invalid colors+`javascript:` logo fell back safely while page/cards stayed functional; `business.json` restored unchanged; unsafe-pattern `rg` clean. Limitation: no browser binary, verification used Node DOM stub. |
| 5 | DCR-005 | F-002 | WS-DCR-01 | التحقق وإخفاء البيانات الناقصة/المخفية/غير الصالحة ومنع HTML/JS execution | REQ-DATA-026,REQ-DATA-027,REQ-DATA-028,REQ-DATA-029,REQ-DATA-030,REQ-PRES-005,REQ-PRES-007,REQ-ACC-008 | DCR-003 | `assets/js/render.js`, `assets/js/main.js` | invalid fixture/manual checks | `not-started` | `feature/F-002-dynamic-content-rendering` | — | — |
| 6 | DCR-006 | F-002 | WS-DCR-01 | دعم أنواع الروابط الستة وبناء href آمن وattrs صحيحة | REQ-DATA-010,REQ-DATA-011,REQ-DATA-012,REQ-DATA-013,REQ-DATA-014,REQ-DATA-015,REQ-PRES-006,REQ-ACC-007 | DCR-005 | `assets/js/render.js` | click/href/rel inspection | `not-started` | `feature/F-002-dynamic-content-rendering` | — | — |

## Blockers

| Task ID | Blocker | Owner/Decision Needed | Next Action |
|---|---|---|---|
| None. | — | — | — |

## Completion Summary

- **Completed:** 4/6
- **Next ready task:** `DCR-005`
- **Feature status:** `in-progress`
