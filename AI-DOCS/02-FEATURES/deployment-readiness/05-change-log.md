# Change Log — Deployment Readiness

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
