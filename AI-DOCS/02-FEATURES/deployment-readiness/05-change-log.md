# Change Log — Deployment Readiness

## 2026-12-20 — F-003 merge
- Status: `merged`
- Branch: `feature/F-003-deployment-readiness` → `main`
- Merge: fast-forward merge into `main` at `bb7cbbb` (advanced from `b74c636`) after explicit user authorization.
- Summary: دُمجت F-003 بالكامل في `main` بعد اكتمال DR-001..DR-003 وتحديث سجلات التسليم.
- Evidence: post-merge JSON validity passed; banned/unsafe-pattern `rg` clean; static serve returned HTTP 200 for `/`, JSON, CSS, JS, logo, `README.md`, and `tests/smoke-manual.md`; `git status --short` shows only pre-existing untracked `QR-Business-PRD.md`.

## 2026-12-20 — DR-003 & F-003 feature gate
- Status: `done` / Feature: `merge-ready`
- Branch: `feature/F-003-deployment-readiness`
- Commit: `docs(DR-003): add readme and cloudflare deployment guide` (hash recorded in build log/report)
- Summary: أُضيف `README.md` شاملاً: نظرة عامة والهيكل، التشغيل المحلي عبر static server، مخططات/أمثلة `business.json` و`links.json` مع الأنواع الستة وقواعد التحقق والأمان، استبدال الشعار، نظافة Git وعدم وجود أسرار، إعداد Cloudflare Pages (ربط repo، فرع الإنتاج `main` وفق A-001، preset `None`، بلا build command، output `/`)، مسار النشر التلقائي، نموذج URL مستقل لكل عميل عبر البيانات/الأصول فقط مع توضيح أن الطباعة خارج النطاق، troubleshooting، ومرجع smoke checklist. كما روجعت كل معايير `AC-DR-001..004` وأُعلنت الميزة `merge-ready`.
- Evidence: مراجعة README مقابل `AC-DR-001/003/004`؛ رابط `tests/smoke-manual.md` موجود؛ JSON validity (`python3 -m json.tool`) نجح؛ static server أعاد HTTP 200 لـ `/` وJSON وCSS وJS والشعار؛ فحص الأسرار/الاعتماديات سليم (ذكر التحذير فقط)؛ `git status --short` يُظهر `README.md` الجديد فقط مع بقاء `QR-Business-PRD.md` غير المتتبع دون مساس. القيد: لا يوجد متصفح في البيئة، لذا بنود checklist التي تتطلب click/screenshot والنشر الفعلي على Cloudflare مؤجلة لتنفيذ المستخدم (موثقة في verification matrix). Feature verification suite للميزة (docs-only) مكتملة.

## 2026-12-20 — DR-002
- Status: `done`
- Branch: `feature/F-003-deployment-readiness`
- Commit: `docs(DR-002): add manual smoke checklist` (hash recorded in build log/report)
- Summary: أُضيف `tests/smoke-manual.md` كقائمة تحقق يدوية شاملة تغطي static server المحلي، صلاحية JSON والـ greps الأمنية، تعديل/fallback بيانات النشاط، إضافة/حذف الروابط، معالجة البيانات الناقصة/المخفية/غير الصالحة، أنواع الروابط الستة وسمات الأمان، viewports المتجاوبة، حركة التحميل الأولي وreduced motion، إمكانية الوصول، نظافة المستودع، فحص ما بعد النشر على Cloudflare Pages، troubleshooting، وسجل نتائج.
- Evidence: مراجعة الوثيقة مقابل `AC-DR-002` والمتطلبات `REQ-ACC-001..010` (مع `REQ-ACC-006`)؛ dry-run: `python3 -m json.tool` نجح للملفين؛ `rg "react|jsx|wowjs|bootstrap" index.html assets` بلا نتائج؛ `rg "innerHTML|javascript:|document.write|eval\(" assets/js` بلا نتائج؛ static server أعاد HTTP 200 لـ `/` وJSON وCSS وJS والشعار. القيد: التشغيل اليدوي الكامل في المتصفح (click/screenshot) مؤجل لبوابة تحقق الميزة.

## 2026-12-20 — DR-001
- Status: `done`
- Branch: `feature/F-003-deployment-readiness`
- Commit: `chore(DR-001): add gitignore and repo hygiene` (hash recorded in build log/report)
- Summary: أُضيف `.gitignore` بسيط يناسب مشروع static ويحجب ضوضاء OS/المحرر/السجلات/الملفات المؤقتة/ملفات البيئة المحلية فقط، دون حجب أي ملف مصدر أو بيانات.
- Evidence: `git status --short` يُظهر `.gitignore` فقط كملف جديد للمهمة (مع بقاء `QR-Business-PRD.md` غير المتتبع الموجود مسبقًا دون مساس)؛ `git ls-files -i -c --exclude-standard` بلا نتائج (لا ملفات متتبعة محجوبة)؛ `git check-ignore -v index.html assets/css/style.css assets/js/main.js data/business.json data/links.json README.md` خرج بـ exit 1 (لا شيء منها محجوب).
