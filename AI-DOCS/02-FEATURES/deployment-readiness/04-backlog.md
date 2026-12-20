# Backlog — Deployment Readiness

## Task Status Values

`not-started` · `in-progress` · `blocked` · `done`

## Ordered Tasks

| Order | Task ID | Parent/Sub-feature | Workstream | Summary | Requirement IDs | Depends On | Owned Paths | Verification | Status | Branch | Commit Ref | Evidence |
|---:|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DR-001 | F-003 | WS-DR-01 | إضافة `.gitignore` وتنظيف ملفات repo hygiene الأساسية | REQ-STACK-005,REQ-REPO-003,REQ-REPO-004,REQ-REPO-005,REQ-ACC-011 | F-001, F-002 | `.gitignore` | `git status --short` | `done` | `feature/F-003-deployment-readiness` | `chore(DR-001): add gitignore and repo hygiene` | Added `.gitignore` (OS/editor/log/temp/env/tooling noise only); `git status --short` shows `.gitignore` as the only new task file (plus pre-existing untracked `QR-Business-PRD.md` left untouched); `git ls-files -i -c --exclude-standard` empty (no tracked source files ignored); `git check-ignore` exited 1 (none of `index.html`, `assets/*`, `data/*`, `README.md` ignored). |
| 2 | DR-002 | F-003 | WS-DR-01 | كتابة `tests/smoke-manual.md` لقائمة التحقق الشاملة | REQ-ACC-001,REQ-ACC-002,REQ-ACC-003,REQ-ACC-004,REQ-ACC-005,REQ-ACC-006,REQ-ACC-007,REQ-ACC-008,REQ-ACC-009,REQ-ACC-010 | DR-001 | `tests/smoke-manual.md` | doc review + dry-run checklist | `done` | `feature/F-003-deployment-readiness` | `docs(DR-002): add manual smoke checklist` | Added `tests/smoke-manual.md` covering local static server, JSON validity/security greps, business profile edit/fallback, links add/remove, invalid/missing/hidden safety, six link types + safe attrs, responsive viewports, initial-load animation/reduced motion, accessibility, repo hygiene, post-deploy smoke, troubleshooting, and result log. Dry-run evidence: JSON validity passed; banned-deps `rg` no matches; unsafe-pattern `rg` in `assets/js` no matches; local static server returned HTTP 200 for `/`, both JSON files, CSS, JS, and logo. Limitation: full manual browser checklist run (real click/screenshot) deferred to feature verification gate. |
| 3 | DR-003 | F-003 | WS-DR-01 | كتابة `README.md` للتخصيص المحلي والنشر على Cloudflare Pages ونموذج تعدد العملاء | REQ-STACK-006,REQ-REPO-001,REQ-REPO-002,REQ-REPO-006,REQ-REPO-007,REQ-REPO-008,REQ-DEP-001,REQ-DEP-002,REQ-DEP-003,REQ-DEP-004,REQ-DEP-005,REQ-PRES-014,REQ-ACC-012 | DR-002, DCR-002 | `README.md` | doc review against AC-DR-001/003/004 | `done` | `feature/F-003-deployment-readiness` | `docs(DR-003): add readme and cloudflare deployment guide` | Added `README.md` covering project overview/structure, local static preview, BusinessProfile and LinkItem schemas/examples (matching CTR-DCR-001/002) with six supported link types and validation/security notes, logo replacement, Git hygiene/no-secrets, Cloudflare Pages static setup (repo connect, production branch `main` per A-001, preset None, no build command, output `/`, per-client independent URL model, printing out of scope), troubleshooting, smoke reference, and constraints/non-goals. Evidence: README reviewed against AC-DR-001/AC-DR-003/AC-DR-004; `tests/smoke-manual.md` link exists; JSON validity passed; static server HTTP 200 for `/`, JSON, CSS, JS, logo; `.gitignore`/repo status clean (only README new + pre-existing untracked PRD). |

## Blockers

| Task ID | Blocker | Owner/Decision Needed | Next Action |
|---|---|---|---|
| None. | — | — | — |

## Completion Summary

- **Completed:** 3/3
- **Next ready task:** None
- **Feature status:** `merge-ready`
