# Observability Rules

## 1. Scope
مشروع static بدون backend.

## 2. Required Patterns
- استخدام console warnings/errors بشكل محدود ومفيد أثناء التطوير فقط عند الحاجة.
- حالات فشل تحميل البيانات يجب أن تظهر رسالة UI آمنة.

## 3. Prohibited Patterns
- Analytics/telemetry/tracking.
- إرسال logs لطرف خارجي.
- طباعة بيانات حساسة.

## 4. Conventions
- رسائل console تبدأ بـ prefix واضح مثل `[QR-Business-Page]` عند الضرورة.

## 5. Security and Failure Handling
- لا تجمع بيانات زوار.
- لا cookies/localStorage للتتبع.

## 6. Testing and Verification
- تحقق من عدم وجود network calls غير ضرورية (فقط الصفحة/assets/json).

## 7. Exceptions and Change Gate
إضافة أي analytics تتطلب تغيير PRD وقرار أمني/خصوصية.
