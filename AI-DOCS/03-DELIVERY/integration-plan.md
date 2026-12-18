# Integration Plan

## 1. Integration Principles
- Sequential feature integration into `main`.
- No parallel writes to same files.
- Contract-first: F-001 freezes containers/vars before F-002; F-002 freezes JSON schema before F-003 docs finalize.

## 2. Ordered Merge Plan
| Order | Source | Target | Preconditions | Post-Merge Verification |
|---:|---|---|---|---|
| 1 | `feature/F-001-template-foundation` | `main` | TF-001..TF-006 done; AC-TF all pass | static serve + responsive + animation smoke |
| 2 | `feature/F-002-dynamic-content-rendering` | `main` | F-001 merged; DCR-001..DCR-006 done | JSON edit add/remove + invalid data + link types |
| 3 | `feature/F-003-deployment-readiness` | `main` | F-002 merged; DR-001..DR-003 done | README checklist dry-run; deployment docs review |

## 3. Interface Registry
| Contract ID | Owner | Consumers | Definition Location | Compatibility Rule |
|---|---|---|---|---|
| CTR-TF-001 | F-001 | F-002 | `02-FEATURES/template-foundation/03-technical-contracts.md` | IDs/classes stable |
| CTR-TF-002 | F-001 | F-002 | `02-FEATURES/template-foundation/03-technical-contracts.md` | CSS vars stable |
| CTR-DCR-001 | F-002 | F-003 | `02-FEATURES/dynamic-content-rendering/03-technical-contracts.md` | schema backward-compatible |
| CTR-DCR-002 | F-002 | F-003 | `02-FEATURES/dynamic-content-rendering/03-technical-contracts.md` | supported type enum stable |

## 4. Cross-Feature Scenarios
- Change business name/colors in JSON -> page updates after reload.
- Add/remove link object -> card count updates.
- Invalid/hidden link -> not rendered.
- External link click target has safe attrs.

## 5. Contract Change Process
1. Update owner contract.
2. Update consumer docs/tasks.
3. Re-run validator.
4. Record decision/change log.

## 6. Rollback and Recovery
- Local rollback by git revert of offending task commit (user-approved).
- For deploy issue: revert commit on production branch and let Cloudflare redeploy.

## 7. Release Gate
- All features merge-ready.
- Full smoke checklist passes.
- User explicitly approves any merge/push/deploy action.
