# Backlog — Deployment Readiness

## Task Status Values

`not-started` · `in-progress` · `blocked` · `done`

## Ordered Tasks

| Order | Task ID | Parent/Sub-feature | Workstream | Summary | Requirement IDs | Depends On | Owned Paths | Verification | Status | Branch | Commit Ref | Evidence |
|---:|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DR-001 | F-003 | WS-DR-01 | إضافة `.gitignore` وتنظيف ملفات repo hygiene الأساسية | REQ-STACK-005,REQ-REPO-003,REQ-REPO-004,REQ-REPO-005,REQ-ACC-011 | F-001, F-002 | `.gitignore` | `git status --short` | `not-started` | `feature/F-003-deployment-readiness` | — | — |
| 2 | DR-002 | F-003 | WS-DR-01 | كتابة `tests/smoke-manual.md` لقائمة التحقق الشاملة | REQ-ACC-001,REQ-ACC-002,REQ-ACC-003,REQ-ACC-004,REQ-ACC-005,REQ-ACC-007,REQ-ACC-008,REQ-ACC-009,REQ-ACC-010 | DR-001 | `tests/smoke-manual.md` | doc review + dry-run checklist | `not-started` | `feature/F-003-deployment-readiness` | — | — |
| 3 | DR-003 | F-003 | WS-DR-01 | كتابة `README.md` للتخصيص المحلي والنشر على Cloudflare Pages ونموذج تعدد العملاء | REQ-STACK-006,REQ-REPO-001,REQ-REPO-002,REQ-REPO-006,REQ-REPO-007,REQ-REPO-008,REQ-DEP-001,REQ-DEP-002,REQ-DEP-003,REQ-DEP-004,REQ-DEP-005,REQ-PRES-014,REQ-ACC-012 | DR-002, DCR-002 | `README.md` | doc review against AC-DR-001/003/004 | `not-started` | `feature/F-003-deployment-readiness` | — | — |

## Blockers

| Task ID | Blocker | Owner/Decision Needed | Next Action |
|---|---|---|---|
| None. | — | — | — |

## Completion Summary

- **Completed:** 0/3
- **Next ready task:** `DR-001` (after F-001 and F-002 complete)
- **Feature status:** `planned`
