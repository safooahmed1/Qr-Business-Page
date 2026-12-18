# Technical Contracts — Dynamic Content Rendering

## 1. Ownership

**Owns**
- Routes/screens: None (uses F-001 page)
- Source paths: `assets/js/main.js`, `assets/js/render.js`, `data/business.json`, `data/links.json`
- API endpoints: None (local JSON fetch only)
- Entities/write authority: `BusinessProfile`, `LinkItem`
- Jobs/events: None
- Configuration: JSON schemas and link type normalization rules

**Must Not Touch**
- `assets/css/style.css` — owned by F-001 (except reading class/var contract)
- `index.html` structure beyond agreed container IDs — owned by F-001
- `README.md`, `.gitignore` — owned by F-003

**Exposes**
| Contract ID | Type | Name | Consumers | Canonical Section |
|---|---|---|---|---|
| CTR-DCR-001 | data schema | BusinessProfile JSON schema | F-003, maintainers | §4 |
| CTR-DCR-002 | data schema | LinkItem JSON schema + supported types | F-003, maintainers | §4 |
| CTR-DCR-003 | JS module | render/validation helper API | F-002 tasks only | §6 |

**Consumes**
| Contract ID | Owner Feature | Used By | Required Version/Behavior |
|---|---|---|---|
| CTR-TF-001 | F-001 | main/render DOM mounting | stable container IDs |
| CTR-TF-002 | F-001 | theme/animation application | stable CSS vars/classes |

## 2. Source Tree Contract

| Planned Path/File | Responsibility | Created By Task | Must Not Contain |
|---|---|---|---|
| `assets/js/main.js` | bootstrap, fetch JSON, apply business data, mount links | DCR-001,DCR-004 | duplicated validation logic |
| `assets/js/render.js` | validate/normalize/render helpers | DCR-003,DCR-005,DCR-006 | direct boot side effects |
| `data/business.json` | client business config | DCR-002 | executable code |
| `data/links.json` | links array | DCR-002 | executable code |

## 3. API Contracts

### None.
| Field | Value |
|---|---|
| Method and path | N/A (local static fetch) |
| Authentication | None |
| Permission | Public |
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

### BusinessProfile (`owner: F-002`)
| Field | Type | Required | Default | Constraints | Index/Relationship |
|---|---|---|---|---|---|
| name | string | yes | none | trimmed non-empty | N/A |
| tagline | string | no | `""` | plain text | N/A |
| logo.src | string | yes | `assets/images/logo.png` | relative path | N/A |
| logo.alt | string | no | business name | plain text | N/A |
| theme.primaryColor | string | yes | `#0f766e` fallback | valid CSS color | N/A |
| theme.backgroundColor | string | yes | `#f8fafc` fallback | valid CSS color | N/A |
| theme.textColor | string | yes | `#0f172a` fallback | valid CSS color | N/A |

Lifecycle: read-only at runtime.
Concurrency/transaction rule: N/A.

### LinkItem (`owner: F-002`)
| Field | Type | Required | Default | Constraints | Index/Relationship |
|---|---|---|---|---|---|
| id | string | yes | none | unique | N/A |
| type | string | yes | none | supported enum | N/A |
| title | string | yes | none | non-empty | N/A |
| url | string | conditional | `""` | required for web/social/map/instapay | N/A |
| value | string | conditional | `""` | required for phone when url absent | N/A |
| visible | boolean | no | true | boolean | N/A |
| icon | string | no | type default | safe key/path | N/A |
| order | number | no | array order | integer | N/A |

Lifecycle: read-only at runtime.
Concurrency/transaction rule: N/A.

## 5. Events and Background Jobs
| Contract ID | Event/Job | Producer | Consumers | Payload | Retry/Ordering/Deduplication |
|---|---|---|---|---|---|
| None. | N/A | N/A | N/A | N/A | N/A |

## 6. Shared UI Contracts
| Contract ID | Component | Props/Input | States | Consumers | Accessibility |
|---|---|---|---|---|---|
| CTR-DCR-003 | `renderLinks(items, container)` | validated LinkItem[] | rendered/empty | main.js | uses `<a>` with visible label |
| CTR-DCR-003 | `normalizeLink(item)` | raw item | valid/invalid | main.js | N/A |
| CTR-DCR-003 | `applyBusinessProfile(profile)` | BusinessProfile | applied/fallback | main.js | updates alt/text safely |

## 7. Permissions and Security
- Reject unsafe schemes (`javascript:`, `data:` for navigation).
- External `http/https` links: `target="_blank" rel="noopener noreferrer"`.
- Use `textContent`; never innerHTML for JSON values.

## 8. External Integrations
- External link targets only; no API calls.

## 9. Configuration and Secrets
- No secrets.
- Demo data may use PRESS STORE values only as sample content.

## 10. Error, Retry, and Recovery Behavior
- Fetch failure: show status message and keep page shell.
- Invalid item: skip and continue.
- Invalid color: fallback default.

## 11. Performance and Limits
- Small JSON files; single fetch on load.
- Render once per load.

## 12. Contract Change Rule
Any schema/type change requires updating F-003 README examples and smoke checks in same approved change.

## 13. Assumptions and TODOs
- None.
