# API Rules

## 1. Scope
لا توجد APIs خلفية في هذا المشروع. هذا الملف يحدد قواعد "عدم وجود API" وحدود الوصول للبيانات المحلية.

## 2. Required Patterns
- استخدام `fetch` لقراءة ملفات JSON المحلية الثابتة فقط (`data/business.json`, `data/links.json`).
- التعامل مع فشل fetch بحالة خطأ واضحة.
- اعتبار مسارات البيانات عقوداً ثابتة موثقة في feature contracts.

## 3. Prohibited Patterns
- إضافة backend endpoints.
- استدعاء خدمات خارجية غير مطلوبة.
- إرسال بيانات مستخدم لأي طرف ثالث.

## 4. Conventions
- JSON schemas موثقة في `03-technical-contracts.md` (F-002).
- أسماء الحقول ثابتة وبسيطة.

## 5. Security and Failure Handling
- لا credentials.
- لا cookies/sessions.
- تحقق من شكل JSON قبل الاستخدام.

## 6. Testing and Verification
- اختبار fetch success/failure محلياً.
- اختبار malformed JSON/ missing file handling.

## 7. Exceptions and Change Gate
إضافة أي API حقيقية تعتبر تغيير نطاق وتتطلب PRD/قرار وموافقة.
