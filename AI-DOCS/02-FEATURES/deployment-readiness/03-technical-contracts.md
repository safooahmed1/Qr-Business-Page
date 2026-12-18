# Technical Contracts — Deployment Readiness

## 1. Ownership

**Owns**
- Routes/screens: None
- Source paths: `README.md`, `.gitignore`, `tests/smoke-manual.md`
- API endpoints: None
- Entities/write authority: None
- Jobs/events: None
- Configuration: deployment documentation/config notes

**Must Not Touch**
- `index.html` — owned by F-001
- `assets/css/style.css` — owned by F-001
- `assets/js/main.js`, `assets/js/render.js` — owned by F-002
- `data/business.json`, `data/links.json` — owned by F-002

**Exposes**
| Contract ID | Type | Name | Consumers | Canonical Section |
|---|---|---|---|---|
| CTR-DR-001 | doc contract | README customization/deploy guide | maintainers | §2 |
| CTR-DR-002 | verification contract | smoke-manual checklist | all features | §2 |

**Consumes**
| Contract ID | Owner Feature | Used By | Required Version/Behavior |
|---|---|---|---|
| CTR-DCR-001 | F-002 | README schema examples | current schema |
| CTR-DCR-002 | F-002 | README link type examples | current types |

## 2. Source Tree Contract

| Planned Path/File | Responsibility | Created By Task | Must Not Contain |
|---|---|---|---|
| `README.md` | project purpose, local run, JSON customization, deploy | DR-003 | secrets |
| `.gitignore` | ignore OS/editor/temp noise | DR-001 | ignores source files |
| `tests/smoke-manual.md` | manual verification checklist | DR-002 | fake evidence |

## 3. API Contracts

### None.
| Field | Value |
|---|---|
| Method and path | N/A |
| Authentication | N/A |
| Permission | N/A |
| Idempotency | N/A |

Request:
```json
{}
```

Success response:
```json
{}
```

| Error Code | HTTP/Transport Status | Condition | Client Behavior |
|---|---:|---|---|

## 4. Data Contracts

### None.
| Field | Type | Required | Default | Constraints | Index/Relationship |
|---|---|---|---|---|---|

Lifecycle: N/A
Concurrency/transaction rule: N/A

## 5. Events and Background Jobs
| Contract ID | Event/Job | Producer | Consumers | Payload | Retry/Ordering/Deduplication |
|---|---|---|---|---|---|
| None. | N/A | N/A | N/A | N/A | N/A |

## 6. Shared UI Contracts
| Contract ID | Component | Props/Input | States | Consumers | Accessibility |
|---|---|---|---|---|---|
| None. | N/A | N/A | N/A | N/A | N/A |

## 7. Permissions and Security
- No secrets committed.
- Repo URL documented as provided by PRD.

## 8. External Integrations
- Cloudflare Pages: static hosting connected to GitHub repo.
- GitHub: source repo.

## 9. Configuration and Secrets
- No secrets.
- Cloudflare config documented (project name/branch/build settings) without credentials.

## 10. Error, Retry, and Recovery Behavior
- Troubleshooting: JSON not loading on file:// -> run local static server.
- Deploy failure: check branch/build output settings.

## 11. Performance and Limits
- No build step by default.

## 12. Contract Change Rule
If JSON schema changes in F-002, README examples must be updated in same change.

## 13. Assumptions and TODOs
> **ASSUMPTION A-001:** production branch is `main`.
