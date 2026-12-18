# Technical Contracts — Template Foundation

## 1. Ownership

**Owns**
- Routes/screens: `/index.html` (single page)
- Source paths: `index.html`, `assets/css/style.css`, `assets/images/logo.png`
- API endpoints: None
- Entities/write authority: None (visual tokens only)
- Jobs/events: None
- Configuration: CSS theme variables contract

**Must Not Touch**
- `data/business.json` — owned by F-002
- `data/links.json` — owned by F-002
- `assets/js/main.js` — owned by F-002
- `assets/js/render.js` — owned by F-002

**Exposes**
| Contract ID | Type | Name | Consumers | Canonical Section |
|---|---|---|---|---|
| CTR-TF-001 | UI container | DOM render containers | F-002 | §2 |
| CTR-TF-002 | UI styling | Theme CSS variables & animation classes | F-002 | §2 |

**Consumes**
| Contract ID | Owner Feature | Used By | Required Version/Behavior |
|---|---|---|---|
| None. | N/A | N/A | N/A |

## 2. Source Tree Contract

| Planned Path/File | Responsibility | Created By Task | Must Not Contain |
|---|---|---|---|
| `index.html` | Page shell, containers, metadata, favicon link | TF-001,TF-002 | hardcoded link cards, client JSON data |
| `assets/css/style.css` | Modern Premium styles, responsive, animations | TF-003,TF-004,TF-005 | JS logic |
| `assets/images/logo.png` | default logo/favicon asset | TF-006 | None |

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
| CTR-TF-001 | `#app` containers | `#brand-logo`, `#business-name`, `#business-tagline`, `#links-container`, `#page-status` | loading, ready, empty, error | F-002 | semantic landmarks, alt text, keyboard focusable links |
| CTR-TF-002 | Theme/animation hooks | CSS vars: `--color-primary`, `--color-bg`, `--color-text`; classes: `.reveal-logo`, `.reveal-card`, `.is-ready` | initial-load animated, reduced-motion fallback | F-002 | respect readable contrast; avoid motion-only meaning |

## 7. Permissions and Security
- No auth. Public page.
- External links rendered later by F-002 must preserve security attrs.

## 8. External Integrations
- None.

## 9. Configuration and Secrets
- No secrets.
- Theme values are injected at runtime by F-002 via CSS variables.

## 10. Error, Retry, and Recovery Behavior
- If JS fails, base HTML remains visible.
- Missing logo falls back to alt text/placeholder style.

## 11. Performance and Limits
- No heavy images/effects.
- Animations use transform/opacity only.
- Single page, minimal DOM.

## 12. Contract Change Rule
Any change to container IDs/class names/CSS variables requires updating F-002 contract consumers in same approved change.

## 13. Assumptions and TODOs
> **ASSUMPTION A-002:** system font stack default.
