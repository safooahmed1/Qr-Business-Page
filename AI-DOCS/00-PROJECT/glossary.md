# Glossary and Domain Model

## 1. Terms
| Term | Definition | Source/Owner |
|---|---|---|
| QR Business Page | Static landing page opened from QR code showing business identity and links | PRD §1-3 / Project |
| Modern Premium | Approved visual template direction from V1.2 | PRD §2, §7 / F-001 |
| Link Card | Clickable UI element generated from one `links.json` item | PRD §3.4 / F-002 |
| Business Config | Client-specific data in `business.json` | PRD §3.2 / F-002 |
| Link Item | One object in `links.json` array | PRD §3.3 / F-002 |
| Safe URL | URL/value validated against allowed scheme/format before rendering/use | PRD §3.6, §7 / F-002 |

## 2. Canonical Entities

### BusinessProfile (`owner: F-002`)
| Field | Type | Required | Constraints | Notes |
|---|---|---|---|---|
| name | string | yes | non-empty, trimmed | Display name |
| logo | object | yes | contains `src`, optional `alt` | `src` resolves to asset path |
| logo.src | string | yes | relative path (e.g. `assets/images/logo.png`) | used in page and favicon |
| logo.alt | string | no | non-empty if present | fallback to business name |
| theme | object | yes | contains color tokens | applied via CSS variables |
| theme.primaryColor | string | yes | valid CSS color | main accent |
| theme.backgroundColor | string | yes | valid CSS color | page background |
| theme.textColor | string | yes | valid CSS color | main text |
| tagline | string | no | short text | optional subtitle |

Relationships: none.
Lifecycle: loaded at page startup; static file per deployed client.

### LinkItem (`owner: F-002`)
| Field | Type | Required | Constraints | Notes |
|---|---|---|---|---|
| id | string | yes | unique, kebab-case recommended | stable key |
| type | string | yes | one of `website`,`whatsapp`,`instagram`,`instapay`,`google_maps`,`phone` | drives icon/behavior |
| title | string | yes | non-empty | card label |
| url | string | yes | required for non-phone types; must pass type-specific validation | target value |
| value | string | conditional | required for `phone` if `url` not used; digits/+ allowed | normalized to `tel:` |
| visible | boolean | no | default `true` | hidden when false |
| icon | string | no | optional icon key/path | default by type |
| order | number | no | integer | optional explicit ordering |

Relationships: rendered as many cards under one BusinessProfile.
Lifecycle: loaded at startup; array order defines display order unless `order` is used.
