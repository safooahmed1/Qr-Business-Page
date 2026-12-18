# Architecture

## 1. Architecture Style
Static client-side architecture (Jamstack/static site): ملفات HTML/CSS/JS/JSON تُقدَّم مباشرة من Cloudflare Pages بدون backend. منطق العرض يتم في المتصفح.

## 2. Component Diagram
```mermaid
flowchart TB
  subgraph Repo[Repository / Cloudflare Pages]
    HTML[index.html]
    CSS[assets/css/style.css]
    JSMain[assets/js/main.js]
    JSR[assets/js/render.js]
    BJ[data/business.json]
    LJ[data/links.json]
    Logo[assets/images/logo.png]
  end
  User[Mobile/Desktop Visitor] --> HTML
  HTML --> CSS
  HTML --> JSMain
  JSMain --> JSR
  JSMain -->|fetch| BJ
  JSMain -->|fetch| LJ
  HTML --> Logo
  JSMain -->|safe links| External[WhatsApp/Instagram/Maps/Web/Phone/InstaPay]
```

## 3. Runtime Flows
1. **Initial load**: browser loads `index.html` + CSS + JS.
2. **Data load**: `main.js` fetches `business.json` and `links.json`.
3. **Validation**: `render.js` validates required fields, link types, URL/value formats; filters hidden/invalid items.
4. **Render**: apply business name/colors/logo; render link cards using reusable `map()`-based renderer.
5. **Animation**: logo appears first, then cards stagger in; runs on initial load only.
6. **Interaction**: user clicks card; external URLs open new tab with `noopener noreferrer`; phone/whatsapp/maps/instapay use safe URL schemes.

## 4. Module Boundaries
| Module | Responsibility | Must not do |
|---|---|---|
| `index.html` | Semantic structure, containers, metadata hooks | No business cards hardcoded |
| `style.css` | Visual system, layout, motion | No data logic |
| `render.js` | Pure validation/normalization/render helpers | No global boot side effects |
| `main.js` | App bootstrap, fetch, orchestration, error state | No duplicated render logic |
| `data/*.json` | Config/content only | No executable code |

## 5. Dependency Rules
- One-way: HTML -> CSS/JS; main -> render/data.
- No circular imports.
- No runtime third-party dependencies.
- Shared behavior goes into `render.js` (single owner F-002).

## 6. Data Ownership
- F-002 owns JSON schemas and data files.
- F-001 owns visual containers and style tokens.
- F-003 owns deployment/readme/repo hygiene; must not change data schema without F-002 contract update.

## 7. Integration Boundaries
- External systems are link targets only (no API integration).
- Cloudflare Pages reads static repo output; no build step required.

## 8. Security Boundaries
- Treat JSON as untrusted input: validate before render.
- Render text via DOM APIs (`textContent`) not `innerHTML` for data values.
- Allow only safe URL schemes (`https:`, `http:` for external web links where valid, `tel:`, `mailto:` optionally not required, `https://wa.me/` etc.). Block `javascript:` and unknown schemes.
- External links use `target="_blank"` + `rel="noopener noreferrer"`.

## 9. Failure and Recovery Model
| Failure | Behavior |
|---|---|
| JSON fetch fails | Show graceful inline error state (no crash/blank broken UI) |
| Invalid business field | Use safe default where non-critical; hide/flag critical missing data per contract |
| Invalid/hidden link | Skip card, log console warning in dev-safe form |
| Empty links list | Show clean empty state without broken layout |

## 10. Architecture Decisions
- No build framework to satisfy PRD restrictions.
- Data-driven rendering to support reuse per client.
- Single-page static deployment for Cloudflare Pages simplicity.
