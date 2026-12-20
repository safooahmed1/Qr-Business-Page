# Workstreams

## 1. Workstream Registry
| Workstream ID | Parent Feature | Objective | Task IDs | Allowed Paths | Forbidden Paths | Depends On | Parallel With | Branch | Merge Target | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| WS-TF-01 | F-001 | Build Modern Premium static shell and animation hooks | TF-001,TF-002,TF-003,TF-004,TF-005,TF-006 | `index.html`, `assets/css/style.css`, `assets/images/logo.png` | `assets/js/*`, `data/*`, `README.md`, `.gitignore`, `tests/smoke-manual.md` | None | None | `feature/F-001-template-foundation` | `main` | merged |
| WS-DCR-01 | F-002 | Implement JSON-driven rendering and safe link handling | DCR-001,DCR-002,DCR-003,DCR-004,DCR-005,DCR-006 | `assets/js/main.js`, `assets/js/render.js`, `data/business.json`, `data/links.json`, `index.html` (script hook only when required) | `assets/css/style.css`, `README.md`, `.gitignore`, `tests/smoke-manual.md` | WS-TF-01 (CTR-TF-001,CTR-TF-002) | None | `feature/F-002-dynamic-content-rendering` | `main` | in-progress |
| WS-DR-01 | F-003 | Prepare repo docs and deployment readiness | DR-001,DR-002,DR-003 | `README.md`, `.gitignore`, `tests/smoke-manual.md` | `index.html`, `assets/css/*`, `assets/js/*`, `data/*` | WS-TF-01, WS-DCR-01 | None | `feature/F-003-deployment-readiness` | `main` | planned |

## 2. Contract Freeze Points
| Contract | Owner | Freeze Point | Consumers |
|---|---|---|---|
| CTR-TF-001/002 | F-001 | after TF-005 | F-002 |
| CTR-DCR-001/002 | F-002 | after DCR-002 | F-003 |

## 3. Ownership Conflict Check
- No writable path is shared by parallel workstreams.
- `index.html` is owned by F-001; F-002 may only touch script hook line if required and must record it (sequential dependency avoids conflict).

## 4. Developer Assignment Notes
- Single-developer sequential execution recommended due small static scope and shared HTML entry.
- If split, only sequential handoff by feature branch is allowed.
