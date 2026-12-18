# Acceptance Criteria — Template Foundation

## 1. Completion Rule

The feature is not complete until every required criterion passes and has evidence.

## 2. Criteria

### AC-TF-001 — Static structure without frameworks
- **Requirements:** `REQ-STACK-001, REQ-STACK-002, REQ-STACK-007, REQ-STACK-008, REQ-STACK-009, REQ-STACK-010, REQ-ACC-001, REQ-PRES-008, REQ-PRES-009, REQ-PRES-010, REQ-PRES-011`
- **Given:** المستودع يحتوي ملفات القالب
- **When:** يتم فحص الملفات والاعتماديات
- **Then:** توجد `index.html`, `assets/css/style.css`, وملفات JS المطلوبة لاحقاً بدون React/JSX/frameworks/package dependencies
- **Negative/edge behavior:** لا يوجد `package.json` إجباري ولا CDN framework
- **Evidence:** file tree + grep/check commands
- [ ] Passed

### AC-TF-002 — Modern Premium responsive layout
- **Requirements:** `REQ-DES-002, REQ-DES-003, REQ-DES-004, REQ-DES-005, REQ-DES-008, REQ-PRES-001, REQ-PRES-013, REQ-ACC-002, REQ-ACC-009`
- **Given:** الصفحة مفتوحة على mobile وdesktop
- **When:** يتم عرض الصفحة بعرض 360px و1440px
- **Then:** يظهر تخطيط Modern Premium متسق، مقروء، بدون سكرول/أقسام إضافية غير ضرورية
- **Negative/edge behavior:** لا يفيض المحتوى أفقياً على الموبايل
- **Evidence:** browser screenshots/manual viewport check
- [ ] Passed

### AC-TF-003 — Container-only HTML (no hardcoded cards)
- **Requirements:** `REQ-DATA-018, REQ-DATA-021, REQ-ACC-006, REQ-PRES-012`
- **Given:** `index.html`
- **When:** يتم فحص markup
- **Then:** توجد حاويات (`#links-container` أو ما يعادلها) ولا توجد بطاقات روابط عميل hardcoded
- **Negative/edge behavior:** لا توجد بيانات PRESS STORE مكتوبة كبطاقات ثابتة في HTML
- **Evidence:** source inspection
- [ ] Passed

### AC-TF-004 — Logo/favicon hook
- **Requirements:** `REQ-PRES-003, REQ-DATA-003`
- **Given:** الأصل `assets/images/logo.png`
- **When:** يتم تحميل الصفحة
- **Then:** الشعار يظهر في مكانه وfavicon يشير إلى logo.png
- **Negative/edge behavior:** إذا تعذر تحميل الصورة يظهر alt/fallback بدون كسر layout
- **Evidence:** DOM inspection/manual load
- [ ] Passed

### AC-TF-005 — Initial-load animation contract
- **Requirements:** `REQ-ANIM-001, REQ-ANIM-002, REQ-ANIM-003, REQ-ANIM-004, REQ-ANIM-005, REQ-DES-006, REQ-DES-007, REQ-ACC-010`
- **Given:** تحميل الصفحة لأول مرة
- **When:** تكتمل عملية render
- **Then:** الشعار يظهر أولاً ثم البطاقات (عند وجودها) بتتابع؛ الحركة لا تعمل بالسكرول ولا تستخدم WOW.js
- **Negative/edge behavior:** إعادة scroll لا تعيد تشغيل الحركة
- **Evidence:** manual observation/video note/screenshot sequence
- [ ] Passed

## 3. Cross-Feature Scenarios
- F-002 يحقن بطاقات ديناميكية داخل container الخاص بـ F-001 دون تعديل HTML.

## 4. Security and Permission Scenarios
- الصفحة عامة؛ لا عناصر تسجيل دخول/لوحة تحكم.

## 5. Failure and Recovery Scenarios
- غياب بيانات JS لا ينتج صفحة بيضاء؛ الهيكل الأساسي يظل مرئياً.

## 6. Accessibility and Responsive Scenarios
- النصوص قابلة للقراءة، الأزرار/البطاقات لها مساحة لمس كافية، التباين مناسب.

## 7. Feature Verification Commands

| Check | Command/Procedure | Required | Expected Result |
|---|---|---|---|
| Structure check | `find . -maxdepth 3 -type f | sort` | ملفات القالب المطلوبة موجودة |
| No framework deps | `rg -n "react|jsx|wowjs|bootstrap" index.html assets` | Yes | لا نتائج محظورة |
| Static serve | `python3 -m http.server 4173` | Yes | الصفحة تُفتح محلياً |
| Responsive check | Browser viewport 360x800 and 1440x900 | Yes | لا overflow وأسلوب Modern Premium ظاهر |
