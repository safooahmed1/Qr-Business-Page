# Change Log — Deployment Readiness

## 2026-12-20 — DR-001
- Status: `done`
- Branch: `feature/F-003-deployment-readiness`
- Commit: `chore(DR-001): add gitignore and repo hygiene` (hash recorded in build log/report)
- Summary: أُضيف `.gitignore` بسيط يناسب مشروع static ويحجب ضوضاء OS/المحرر/السجلات/الملفات المؤقتة/ملفات البيئة المحلية فقط، دون حجب أي ملف مصدر أو بيانات.
- Evidence: `git status --short` يُظهر `.gitignore` فقط كملف جديد للمهمة (مع بقاء `QR-Business-PRD.md` غير المتتبع الموجود مسبقًا دون مساس)؛ `git ls-files -i -c --exclude-standard` بلا نتائج (لا ملفات متتبعة محجوبة)؛ `git check-ignore -v index.html assets/css/style.css assets/js/main.js data/business.json data/links.json README.md` خرج بـ exit 1 (لا شيء منها محجوب).
