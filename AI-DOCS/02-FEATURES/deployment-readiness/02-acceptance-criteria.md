# Acceptance Criteria — Deployment Readiness

## 1. Completion Rule

The feature is not complete until every required criterion passes and has evidence.

## 2. Criteria

### AC-DR-001 — Repository hygiene and docs
- **Requirements:** `REQ-STACK-005,REQ-REPO-001,REQ-REPO-002,REQ-REPO-003,REQ-REPO-004,REQ-REPO-005,REQ-REPO-006,REQ-REPO-007,REQ-ACC-011`
- **Given:** المستودع النهائي
- **When:** يتم فحص الملفات والوثائق
- **Then:** توجد `README.md` و`.gitignore` وبنية نظيفة وتوثيق يوضح فصل data عن template وعدم تكرار القالب
- **Negative/edge behavior:** لا توجد أسرار أو ملفات مؤقتة مطلوبة
- **Evidence:** file inspection
- [x] Passed

### AC-DR-002 — Local smoke checklist
- **Requirements:** `REQ-ACC-001,REQ-ACC-002,REQ-ACC-003,REQ-ACC-004,REQ-ACC-005,REQ-ACC-007,REQ-ACC-008,REQ-ACC-009,REQ-ACC-010`
- **Given:** `tests/smoke-manual.md`
- **When:** ينفذ maintainer الخطوات
- **Then:** القائمة تغطي التشغيل المحلي، JSON validity، add/remove، invalid data، responsive، animation، link types
- **Negative/edge behavior:** checklist تذكر تشغيل static server
- **Evidence:** doc review + executed smoke notes (dry-run of automated checks/static server; browser click/screenshot items require a browser binary not present in this environment)
- [x] Passed

### AC-DR-003 — Cloudflare Pages readiness
- **Requirements:** `REQ-STACK-006,REQ-REPO-008,REQ-DEP-001,REQ-DEP-002,REQ-DEP-003,REQ-DEP-004,REQ-ACC-012`
- **Given:** README/deploy notes
- **When:** maintainer يتبع الإعداد
- **Then:** الوثائق تحدد: ربط repo، اختيار فرع الإنتاج، static deploy (no build command), ومسار النشر
- **Negative/edge behavior:** لا تعليمات تطلب backend أو secrets
- **Evidence:** README section review; Cloudflare deployment screenshot/log when user executes (actual deployment pending user action)
- [x] Passed

### AC-DR-004 — Per-client URL reuse model
- **Requirements:** `REQ-DEP-005,REQ-DATA-025,REQ-PRES-014`
- **Given:** README
- **When:** maintainer يجهز عميل جديد
- **Then:** الوثائق تشرح كيفية إنتاج صفحة عميل بعنوان URL مستقل عبر Cloudflare Pages مع تغيير JSON/assets فقط
- **Negative/edge behavior:** لا توجيه لطباعة/مواد مادية كجزء برمجي
- **Evidence:** README review
- [x] Passed

## 3. Cross-Feature Scenarios
- Smoke checklist يتحقق من تكامل F-001 + F-002.

## 4. Security and Permission Scenarios
- README يحذر من عدم وضع secrets.

## 5. Failure and Recovery Scenarios
- قسم troubleshooting يغطي fetch failure بسبب فتح الملف مباشرة بدون server.

## 6. Accessibility and Responsive Scenarios
- Smoke checklist يتضمن اختبار viewport mobile/desktop.

## 7. Feature Verification Commands

| Check | Command/Procedure | Required | Expected Result |
|---|---|---|---|
| JSON validity | `python3 -m json.tool data/business.json && python3 -m json.tool data/links.json` | Yes | pass |
| Static serve smoke | `python3 -m http.server 4173` then open page | Yes | page renders |
| Repo hygiene | `git status --short` | Yes | no unintended files |
