# Coding Rules

## 1. Scope
تنطبق على HTML/CSS/JS/JSON الخاصة بالقالب الثابت.

## 2. Required Patterns
- HTML semantic وواضح.
- Vanilla JS فقط (ES modules مسموح).
- فصل المسؤوليات: HTML structure، CSS style، JS behavior، JSON data.
- دوال صغيرة قابلة لإعادة الاستخدام (خاصة render/validation).
- استخدام `const`/`let`، أسماء واضحة، early returns.

## 3. Prohibited Patterns
- React/JSX/frameworks/build-time UI libraries.
- hardcoded link cards في HTML.
- تكرار منطق التحقق/الرسم.
- `innerHTML` لحقن بيانات JSON غير الموثوقة.

## 4. Conventions
- أسماء ملفات kebab-case.
- JS camelCase، ثوابت UPPER_SNAKE_CASE.
- أنواع الروابط lowercase canonical.
- مسارات نسبية تعمل على static hosting.

## 5. Security and Failure Handling
- اعتبر JSON input غير موثوق.
- تحقق من الحقول وURLs قبل الرسم/الفتح.
- استخدم `textContent` وDOM APIs.
- لا تسجل بيانات حساسة (لا توجد أصلاً).

## 6. Testing and Verification
- تحقق يدوي عبر static server محلي.
- smoke checks للتحميل، الأنواع، البيانات الناقصة/الخاطئة، responsive.
- إن أضيفت اختبارات آلية لاحقاً تكون بدون dependencies ثقيلة وبقرار موثق.

## 7. Exceptions and Change Gate
أي استثناء يتطلب قراراً في `decisions-log.md` وموافقة مستخدم.
