# Deployment Rules

## 1. Scope
نشر static على Cloudflare Pages من GitHub.

## 2. Required Patterns
- الربط مع repo `git@github.com:safooahmed1/Qr-Business-Page.git`.
- النشر من فرع إنتاج محدد (افتراضي مقترح: `main`، A-001).
- كل push معتمد لفرع الإنتاج يشغل نشر جديد.
- كل عميل له URL منشور خاص.

## 3. Prohibited Patterns
- لا deploy scripts معقدة غير مطلوبة.
- لا secrets في المستودع.

## 4. Conventions
- المشروع static root-based (لا build command مطلوب افتراضياً).
- توثيق إعداد Cloudflare Pages في README.

## 5. Security and Failure Handling
- مراجعة الروابط العامة قبل النشر.
- عدم نشر ملفات غير مطلوبة.

## 6. Testing and Verification
- تحقق محلي قبل push.
- بعد الربط: تأكيد deploy success وفتح URL.

## 7. Exceptions and Change Gate
أي تغيير منصة النشر يتطلب قراراً وموافقة.
