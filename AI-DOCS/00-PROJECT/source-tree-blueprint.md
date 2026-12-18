# Source Tree Blueprint

## 1. Planned Tree

```text
/
├── AGENTS.md
├── CLAUDE.md
├── GEMINI.md
├── .cursor/
│   └── rules/
│       └── project-docs.mdc
├── AI-DOCS/                          # مواصفة التنفيذ (مولد)
├── index.html                        # [F-001] هيكل الصفحة وحاويات العرض
├── README.md                         # [F-003] تشغيل/تخصيص/نشر
├── .gitignore                        # [F-003] نظافة المستودع
├── assets/
│   ├── css/
│   │   └── style.css                 # [F-001] تصميم Modern Premium + responsive + animations
│   ├── js/
│   │   ├── main.js                   # [F-002] bootstrap/load/render orchestration
│   │   └── render.js                 # [F-002] pure rendering/validation helpers
│   └── images/
│       └── logo.png                  # [F-001/F-002] شعار/ favicon asset
├── data/
│   ├── business.json                 # [F-002] بيانات النشاط
│   └── links.json                    # [F-002] مصفوفة الروابط
└── tests/                            # [F-002/F-003] smoke checks (static/manual scripts optional)
    └── smoke-manual.md               # [F-003] خطوات تحقق يدوية موثقة
```

## 2. Directory Responsibilities
| Path | Purpose | Owner | Allowed Contents | Must Not Contain |
|---|---|---|---|---|
| `/index.html` | صفحة الدخول الوحيدة | F-001 | Semantic markup, containers, metadata hooks, script/style links | روابط/بطاقات hardcoded، inline business data |
| `/assets/css/` | الأنماط | F-001 | CSS variables, layout, responsive, animations | منطق JS، بيانات عملاء |
| `/assets/js/` | سلوك الواجهة | F-002 | fetch/read JSON, validate, render, event-safe link handling | secrets، backend calls، frameworks |
| `/assets/images/` | أصول ثابتة | F-001 | logo.png وأيقونات ثابتة إن لزم | بيانات JSON |
| `/data/` | بيانات العميل القابلة للاستبدال | F-002 | `business.json`, `links.json` | HTML/JS executable strings |
| `/tests/` | أدلة تحقق | F-003 | smoke/manual check docs or lightweight scripts | production code |
| `/README.md` | تشغيل/تخصيص/نشر | F-003 | setup, JSON schema examples, deploy notes | secrets |

## 3. Dependency Direction
- `index.html` -> loads `assets/css/style.css` and `assets/js/main.js`.
- `assets/js/main.js` -> imports from `assets/js/render.js` and reads `/data/*.json`.
- `assets/js/render.js` -> pure DOM/render/validation helpers only; no direct network bootstrap side effects except optional pure utilities.
- `data/*.json` -> no code dependencies.
- لا اعتماديات خارجية runtime.

## 4. Naming Conventions
- Files: kebab-case (`style.css`, `business.json`, `smoke-manual.md`).
- JS: `camelCase` functions/variables, `UPPER_SNAKE_CASE` constants.
- Data IDs: kebab-case stable IDs (`instagram-main`).
- Link types: lowercase canonical values: `website`, `whatsapp`, `instagram`, `instapay`, `google_maps`, `phone`.

## 5. Feature-to-Path Map
| Feature | Primary Paths | Shared Paths | Test Paths |
|---|---|---|---|
| F-001 Template Foundation | `index.html`, `assets/css/style.css`, `assets/images/logo.png` | `README.md` (structure section) | `tests/smoke-manual.md` |
| F-002 Dynamic Content Rendering | `assets/js/main.js`, `assets/js/render.js`, `data/business.json`, `data/links.json` | `index.html` containers/attributes | `tests/smoke-manual.md` |
| F-003 Deployment Readiness | `README.md`, `.gitignore`, `tests/smoke-manual.md` | repo root docs | Cloudflare deploy checklist in `tests/smoke-manual.md` |

## 6. Generated and Manual Files
| Path | Status | Notes |
|---|---|---|
| `index.html`, `assets/**`, `data/**` | Manual (by implementation tasks) | لا تُنشأ الآن |
| `README.md` | Manual | يحدّثه F-003 |
| `.gitignore` | Manual | بسيط ومناسب لمشروع static |
| `tests/smoke-manual.md` | Manual | دليل تحقق |

## 7. Configuration and Secrets Boundaries
- لا secrets مطلوبة في الكود.
- بيانات العميل في JSON فقط.
- لا تضع tokens/keys في repo.
- روابط حساسة/خاصة (إن وجدت) تُراجع قبل النشر؛ PRD لا يطلب secrets.

## 8. Change Rules
- أي مسار جديد يجب إضافته هنا وفي feature contract قبل التنفيذ.
- الحفاظ على فصل data عن template.
- لا نقل ملكية مسار بين ميزات دون تحديث ownership في العقود وworkstreams.
