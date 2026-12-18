# Tech Stack

## 1. Stack Summary
| Layer | Choice | Version/Constraint | PRD Source | Rationale |
|---|---|---|---|---|
| Markup | HTML5 | Semantic HTML5 | §1, §8 | هيكل الصفحة وحاويات العرض |
| Styling | CSS3 | Native CSS, no framework | §1, §2 | التصميم المتجاوب والحركات الخفيفة |
| Behavior | Vanilla JavaScript | ES modules/browser-standard JS | §1, §3 | قراءة JSON، توليد UI، التحقق، التفاعلات |
| Data | JSON files | Static JSON under `data/` | §3 | فصل محتوى العميل عن القالب |
| Version Control | Git / GitHub | Repo: `git@github.com:safooahmed1/Qr-Business-Page.git` | §5 | مصدر الحقيقة وإدارة الإصدارات |
| Hosting | Cloudflare Pages | Static deployment from selected production branch | §6 | نشر تلقائي لكل push معتمد |
| Design Workflow | `frontend-design` skill | Required reference | §2 | الحفاظ على جودة الاتجاه البصري Modern Premium |

## 2. Approved Libraries and Services
- Native Browser APIs: `fetch`, `document`, `URL`, DOM APIs.
- Cloudflare Pages (hosting/deploy).
- GitHub repository hosting.
- Google Fonts اختيارية فقط إذا كانت ذات وزن مناسب ولا تضر الأداء (يتطلب قرار تنفيذ ضمن قيود "no unnecessary dependencies"؛ الافتراضي استخدام system font stack).

## 3. Prohibited or Replaced Technologies
| Technology | Status | Reason |
|---|---|---|
| React | Prohibited | PRD §1 restriction |
| JSX | Prohibited | PRD §1 restriction |
| Frontend frameworks | Prohibited | PRD §1 restriction |
| WOW.js / animation libs | Prohibited | PRD §4 |
| Unnecessary dependencies/build tooling | Prohibited | PRD §1, §2 |
| Backend/DB/Analytics/Open Graph runtime | Out of scope | PRD §7 |

## 4. Runtime and Environment Matrix
| Environment | Purpose | Notes |
|---|---|---|
| Local static preview | تطوير/اختبار | تشغيل عبر static server محلي (مطلوب لـ `fetch` على JSON) |
| Cloudflare Pages preview/production | نشر | فرع إنتاج محدد يطلق نشر تلقائي |

## 5. Package and Version Policy
- لا يوجد `package.json` مطلوب افتراضياً.
- لا تثبيت dependencies إلا بقرار موثق وموافقة مستخدم.
- إن لزم tooling محلي اختياري للتحقق (مثل Python static server) فهو أداة تشغيل وليست dependency مشروع.

## 6. Stack Change Gate
أي تغيير Stack (إضافة مكتبة، bundler، framework، backend) يتطلب: تحديث هذا الملف + `decisions-log.md` + مهمة/ميزة متأثرة + موافقة مستخدم صريحة.
