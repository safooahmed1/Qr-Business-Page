# Branch Plan

## 1. Repository Policy
| Setting | Value | Source |
|---|---|---|
| Repository URL | `git@github.com:safooahmed1/Qr-Business-Page.git` | PRD §5 |
| Default branch | `main` (A-001) | Assumption A-001 |
| Remote sync | `manual` | Default (PRD silent) |
| Pull request required | `yes` when remote workflow used | Default |
| Merge strategy | `merge` | Default |
| Deployment on merge | Cloudflare Pages auto-deploy on approved push to production branch (after repo connect) | PRD §6 |

## 2. Branch Registry
| Branch | Type | Parent/Created From | Owner Workstream | Task IDs | Merge Target | Merge Prerequisites | Status |
|---|---|---|---|---|---|---|---|
| `main` | default | None | Maintainer | None | None | N/A | active |
| `feature/F-001-template-foundation` | feature | `main` | WS-TF-01 | TF-001..TF-006 | `main` | all F-001 tasks done + feature verification | merged |
| `feature/F-002-dynamic-content-rendering` | feature | `main` after F-001 merge | WS-DCR-01 | DCR-001..DCR-006 | `main` | F-001 merged, all F-002 tasks done + verification | merged |
| `feature/F-003-deployment-readiness` | feature | `main` after F-002 merge | WS-DR-01 | DR-001..DR-003 | `main` | F-002 merged, all F-003 tasks done + verification | merge-ready |

## 3. Task-to-Branch Map
| Task ID | Workstream | Branch | Planned Commit Subject |
|---|---|---|---|
| TF-001 | WS-TF-01 | `feature/F-001-template-foundation` | `chore(TF-001): scaffold static project structure` |
| TF-002 | WS-TF-01 | `feature/F-001-template-foundation` | `feat(TF-002): add semantic page shell and containers` |
| TF-003 | WS-TF-01 | `feature/F-001-template-foundation` | `feat(TF-003): implement modern premium base styles` |
| TF-004 | WS-TF-01 | `feature/F-001-template-foundation` | `feat(TF-004): add responsive mobile-first layout` |
| TF-005 | WS-TF-01 | `feature/F-001-template-foundation` | `feat(TF-005): add initial-load reveal animations` |
| TF-006 | WS-TF-01 | `feature/F-001-template-foundation` | `feat(TF-006): wire logo asset and favicon` |
| DCR-001 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-001): bootstrap vanilla js modules` |
| DCR-002 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-002): add business and links json schemas` |
| DCR-003 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-003): render link cards dynamically from json` |
| DCR-004 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-004): apply business profile and theme from json` |
| DCR-005 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-005): validate and sanitize link data` |
| DCR-006 | WS-DCR-01 | `feature/F-002-dynamic-content-rendering` | `feat(DCR-006): support all link types with safe urls` |
| DR-001 | WS-DR-01 | `feature/F-003-deployment-readiness` | `chore(DR-001): add gitignore and repo hygiene` |
| DR-002 | WS-DR-01 | `feature/F-003-deployment-readiness` | `docs(DR-002): add manual smoke checklist` |
| DR-003 | WS-DR-01 | `feature/F-003-deployment-readiness` | `docs(DR-003): add readme and cloudflare deployment guide` |

## 4. Merge Order
1. `feature/F-001-template-foundation` -> `main`
2. `feature/F-002-dynamic-content-rendering` -> `main`
3. `feature/F-003-deployment-readiness` -> `main`

## 5. Remote Actions Policy
- No remote push/pull/fetch/PR/repo creation without explicit user instruction.
- Even though repo URL is known, treat remote writes as manual.
- Cloudflare connection is performed by user in Cloudflare UI unless explicitly requested otherwise.

## 6. Conflict Rules
- Keep feature branches short-lived and sequential.
- If `index.html` conflict occurs, F-001 owner resolves structural conflicts; F-002 only script-hook lines.
- Stop on unexpected conflicts outside owned scope.
