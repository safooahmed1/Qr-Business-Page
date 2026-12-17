# Backlog — Template Foundation

## Task Status Values

`not-started` · `in-progress` · `blocked` · `done`

## Ordered Tasks

| Order | Task ID | Parent/Sub-feature | Workstream | Summary | Requirement IDs | Depends On | Owned Paths | Verification | Status | Branch | Commit Ref | Evidence |
|---:|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | TF-001 | F-001 | WS-TF-01 | إنشاء skeleton المشروع الثابت (`index.html`, مجلدات assets/data/tests) بدون dependencies | REQ-STACK-001,REQ-STACK-007,REQ-STACK-008,REQ-STACK-009,REQ-STACK-010,REQ-DATA-003,REQ-REPO-004,REQ-PRES-008,REQ-PRES-009,REQ-PRES-010,REQ-PRES-011,REQ-ACC-001 | None | `index.html`, `assets/css/.gitkeep` (temp), `assets/js/.gitkeep` (temp), `assets/images/.gitkeep` (temp), `data/.gitkeep` (temp) | file tree + grep for banned deps | `done` | `feature/F-001-template-foundation` | `chore(TF-001): scaffold static project structure` | `find . -maxdepth 3 -type f -not -path './.git/*'` shows required skeleton (`index.html`, `assets/css/.gitkeep`, `assets/js/.gitkeep`, `assets/images/.gitkeep`, `data/.gitkeep`); `rg -n "react|jsx|wowjs|bootstrap" index.html assets` = no matches; no package/framework deps. |
| 2 | TF-002 | F-001 | WS-TF-01 | بناء HTML semantic containers وmetadata hooks (logo/name/tagline/links/status/favicon) بدون روابط hardcoded | REQ-DATA-018,REQ-DATA-021,REQ-PRES-003,REQ-PRES-012,REQ-ACC-006 | TF-001 | `index.html` | source inspection + AC-TF-003/004 checks | `done` | `feature/F-001-template-foundation` | `feat(TF-002): add semantic page shell and containers` | `index.html` has semantic containers (`#brand-logo`, `#business-name`, `#business-tagline`, `#links-container`, `#page-status`) + favicon/stylesheet/module script hooks; `rg` found no hardcoded link URLs/cards; static serve returned HTTP 200. |
| 3 | TF-003 | F-001 | WS-TF-01 | تطبيق Modern Premium base styles وtheme CSS variables | REQ-DES-001,REQ-DES-002,REQ-DES-003,REQ-DES-005,REQ-DES-007,REQ-DES-008,REQ-DATA-022,REQ-PRES-001,REQ-PRES-013,REQ-ACC-002 | TF-002 | `assets/css/style.css`, `index.html` (class hooks only) | local static serve + visual check | `done` | `feature/F-001-template-foundation` | `feat(TF-003): implement modern premium base styles` | `assets/css/style.css` adds theme CSS vars (`--color-primary/bg/text` etc.) + Modern Premium base layout/components; no banned deps (`rg` clean); local serve returned `index.html`+`style.css` HTTP 200. |
| 4 | TF-004 | F-001 | WS-TF-01 | تنفيذ responsive layout للموبايل/الديسكتوب ومنع overflow | REQ-DES-004,REQ-STACK-002,REQ-PRES-013,REQ-ACC-009 | TF-003 | `assets/css/style.css` | viewport checks 360/768/1440 | `done` | `feature/F-001-template-foundation` | `feat(TF-004): add responsive mobile-first layout` | Added responsive rules (`@media 420/768/1200`), `overflow-x:hidden`, `100svh`, tighter mobile spacing; local serve HTTP 200; headless Chrome screenshots captured at 360x800, 390x844, 768x1024, 1440x900 (`/tmp/qr-*.png`) with no horizontal overflow observed. |
| 5 | TF-005 | F-001 | WS-TF-01 | تنفيذ حركة initial-load (logo first then cards stagger) بدون scroll trigger/WOW | REQ-ANIM-001,REQ-ANIM-002,REQ-ANIM-003,REQ-ANIM-004,REQ-ANIM-005,REQ-DES-006,REQ-DES-007,REQ-ACC-010 | TF-004 | `assets/css/style.css`, `index.html` (animation hooks only) | manual load observation | `done` | `feature/F-001-template-foundation` | `feat(TF-005): add initial-load reveal animations` | Added `.is-ready/.reveal-logo/.reveal-item/.reveal-card` hooks + CSS keyframe stagger (logo 80ms, content after, cards 620ms+ stagger) with `prefers-reduced-motion` fallback; `rg` confirms no WOW/scroll/IntersectionObserver; headless screenshots at virtual-time 100ms/1200ms show reveal progression. |
| 6 | TF-006 | F-001 | WS-TF-01 | إضافة/تأكيد أصل `logo.png` وربطه كـ favicon/صورة افتراضية مع fallback | REQ-PRES-003,REQ-DATA-003 | TF-002 | `assets/images/logo.png`, `index.html` | browser load + favicon check | `done` | `feature/F-001-template-foundation` | `feat(TF-006): add default logo asset and favicon wiring` | Added default `assets/images/logo.png` (256x256 PNG, replaceable placeholder asset); `index.html` already wired favicon+`#brand-logo` with alt fallback (TF-002). Static serve: HTML 200, logo 200 `image/png` (4683 bytes); headless screenshot `/tmp/qr-tf006.png` shows logo rendered. |

## Blockers

| Task ID | Blocker | Owner/Decision Needed | Next Action |
|---|---|---|---|
| None. | — | — | — |

## Completion Summary

- **Completed:** 6/6
- **Next ready task:** `None`
- **Feature status:** `merge-ready`
