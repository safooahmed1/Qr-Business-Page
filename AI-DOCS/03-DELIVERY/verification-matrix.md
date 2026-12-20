# Verification Matrix

## 1. Task Verification
| Task ID | Requirement IDs | Acceptance Criteria | Focused Checks | Broader Checks | Manual Evidence | Required for Done |
|---|---|---|---|---|---|---|
| TF-001 | REQ-STACK-001,REQ-STACK-007..010,REQ-REPO-004 | AC-TF-001 | `find . -maxdepth 3 -type f \| sort` | none | tree screenshot/output | Yes |
| TF-002 | REQ-DATA-018,REQ-DATA-021,REQ-PRES-003,REQ-PRES-012 | AC-TF-003,AC-TF-004 | source inspection for no hardcoded cards | serve page | DOM snapshot | Yes |
| TF-003 | REQ-DES-001..003,REQ-DES-005,REQ-DES-008,REQ-PRES-001 | AC-TF-002 | static serve visual check | responsive check | screenshot | Yes |
| TF-004 | REQ-DES-004,REQ-ACC-009 | AC-TF-002 | viewport 360/768/1440 | none | screenshots | Yes |
| TF-005 | REQ-ANIM-001..005,REQ-ACC-010 | AC-TF-005 | reload observation | reduced-motion visual check | screen recording note | Yes |
| TF-006 | REQ-PRES-003 | AC-TF-004 | favicon/logo load | none | screenshot | Yes |
| DCR-001 | REQ-STACK-003,REQ-STACK-011,REQ-DATA-016,REQ-DATA-023,REQ-ACC-001 | AC-DCR-001 (partial; full data load follows DCR-002..004) | `node --input-type=module --check`; DOM-stub bootstrap (0 console errors) | static serve HTTP 200; banned-pattern `rg` | command output (no browser binary available for real-browser console) | Yes |
| DCR-002 | REQ-DATA-004..009,REQ-DES-009 | AC-DCR-001,AC-DCR-002 | `python3 -m json.tool data/business.json && python3 -m json.tool data/links.json` | Node schema contract check; static serve JSON HTTP 200 | command output (2 demo links, valid schema) | Yes |
| DCR-003 | REQ-DATA-001,REQ-DATA-016,REQ-DATA-017,REQ-DATA-019,REQ-DATA-020,REQ-ANIM-006,REQ-ACC-004..006,REQ-ACC-010 | AC-DCR-002 (render portion; validation follows DCR-005) | DOM-stub `renderLinks` 2→3→1→0; static server JSON add/remove 2→3→1 | loading/empty/fetch-error state checks; unsafe-pattern `rg` | command output (Node DOM stub; no browser binary) | Yes |
| DCR-004 | REQ-DATA-005..007,REQ-PRES-004,REQ-ACC-003 | AC-DCR-001 | edit business.json + reload; invalid color/logo fallback | DOM/CSS var assertions; static server integration | command output (Node DOM stub; no browser binary) | Yes |
| DCR-005 | REQ-DATA-026..030,REQ-PRES-005,REQ-PRES-007,REQ-ACC-008,REQ-STACK-011 | AC-DCR-004 | invalid fixture mixed + all-invalid; `normalizeLink` unit checks | `rg` for unsafe patterns; static server integration | command output (Node DOM stub; no browser binary) | Yes |
| DCR-006 | REQ-DATA-010..015,REQ-PRES-006,REQ-ACC-007 | AC-DCR-003,AC-DCR-005 | `buildSafeHref`/`normalizeLink`/`createLinkCard` unit checks for all 6 types; href/target/rel/class inspection | static-server original (2 cards) + six-type fixture (6 cards safe attrs) + mixed/all-invalid regression; F-001 containers/hook + HTTP 200 page/assets/JSON | DOM-stub href/target/rel assertions (Node DOM stub; no browser binary for real click/screenshot) | Yes |
| DR-001 | REQ-REPO-003,REQ-REPO-005 | AC-DR-001 | `git status --short`; `git ls-files -i -c --exclude-standard`; `git check-ignore` on source/data paths | none | `git status --short` shows `.gitignore` as only new task file (pre-existing untracked `QR-Business-PRD.md` untouched); no tracked files ignored; source/data paths not ignored | Yes |
| DR-002 | REQ-ACC-001..010 | AC-DR-002 | checklist doc review; dry-run JSON validity, banned/unsafe `rg`, static server HTTP 200 | none | `tests/smoke-manual.md` covers all required areas; dry-run commands passed; full browser manual run deferred to feature gate | Yes |
| DR-003 | REQ-DEP-001..005,REQ-REPO-008,REQ-ACC-012 | AC-DR-001,AC-DR-003,AC-DR-004 | README review against AC-DR-001/003/004; JSON validity; static serve smoke | deploy checklist review / smoke-manual link | `README.md` documents local preview, JSON schemas, Git hygiene/no secrets, Cloudflare static setup (repo connect, `main` branch A-001, no build command, output `/`), deploy flow, per-client URL model, printing out of scope; commands/link verified | Yes |

## 2. Feature Verification
| Feature | Full Suite | Integration Scenarios | Build Required | Merge-Ready Evidence |
|---|---|---|---|---|
| F-001 | all TF checks + responsive/animation smoke | F-002 container readiness | No (static) | screenshots + command outputs |
| F-002 | all DCR checks + JSON edit/invalid scenarios | F-001+F-002 render integration | No (static) | merged to `main` at `2b739a8`: DCR-001..006 verified; post-merge DOM/href/console evidence via Node DOM stub (no browser binary) |
| F-003 | all DR checks + full smoke checklist | end-to-end local preview | No (static) | merged to `main` at `bb7cbbb`: DR-001..DR-003 done; README/checklist/gitignore evidence; dry-run JSON valid, greps clean, static serve HTTP 200; browser manual + Cloudflare deploy are user-executed external checks |

## 3. Project and Release Verification
- Full smoke manual from `tests/smoke-manual.md`.
- Confirm no banned dependencies/frameworks.
- Confirm Cloudflare Pages config documented; actual deployment evidence captured when user executes deployment.

## 4. Unavailable Checks and Required Blockers
| Check | Status | Reason | Blocker |
|---|---|---|---|
| Real Cloudflare production deployment | blocked until user action | requires Cloudflare account/repo connection by user | External user action |
| Remote push/PR validation | blocked until user action | remote sync manual | Explicit user instruction |
