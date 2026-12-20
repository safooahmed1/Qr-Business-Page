# Features Index

## Feature Registry

| Feature ID | Slug | Kind | Parent | Status | Owner | Dependencies | Summary |
|---|---|---|---|---|---|---|---|
| F-001 | `template-foundation` | business | None | merged | Unassigned | None | الهيكل البصري الثابت، Modern Premium، التجاوب، والحركة |
| F-002 | `dynamic-content-rendering` | business | None | in-progress | Unassigned | F-001 | قراءة JSON، التحقق، وتوليد البطاقات ديناميكياً |
| F-003 | `deployment-readiness` | platform | None | planned | Unassigned | F-001, F-002 | تنظيف المستودع، التوثيق، وفحص جاهزية Cloudflare Pages |

## Ownership Map

| Path/Area | Owner Feature | Notes |
|---|---|---|
| `index.html` | F-001 | F-002 يضيف فقط hooks/containers المتفق عليها عبر العقد |
| `assets/css/style.css` | F-001 | F-002 لا يغير التصميم إلا عبر متغيرات/عقود موجودة |
| `assets/js/main.js` | F-002 | bootstrap + data loading |
| `assets/js/render.js` | F-002 | validation/render helpers |
| `data/business.json` | F-002 | بيانات عميل قابلة للاستبدال |
| `data/links.json` | F-002 | مصفوفة الروابط |
| `assets/images/logo.png` | F-001 | أصل الشعار/favicon |
| `README.md` | F-003 | تخصيص/تشغيل/نشر |
| `.gitignore` | F-003 | hygiene |
| `tests/smoke-manual.md` | F-003 | يدمج checks من F-001/F-002 |

## Cross-Feature Contracts

| Contract ID | Owner | Consumers | Location |
|---|---|---|---|
| CTR-TF-001 | F-001 | F-002 | `template-foundation/03-technical-contracts.md` |
| CTR-TF-002 | F-001 | F-002 | `template-foundation/03-technical-contracts.md` |
| CTR-DCR-001 | F-002 | F-003 | `dynamic-content-rendering/03-technical-contracts.md` |
| CTR-DCR-002 | F-002 | F-003 | `dynamic-content-rendering/03-technical-contracts.md` |
