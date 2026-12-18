# Auth and Security Rules

## 1. Scope
صفحة عامة ثابتة بدون تسجيل دخول.

## 2. Required Patterns
- عدم وجود auth flows.
- التحقق من URLs والأنواع قبل render.
- استخدام `rel="noopener noreferrer"` مع `target="_blank"` للروابط الخارجية.
- السماح فقط بمخططات آمنة: `https:`, `http:` (للويب فقط عند الحاجة), `tel:`، وروابط WhatsApp/InstaPay/Maps المبنية بشكل آمن.

## 3. Prohibited Patterns
- `javascript:` URLs أو أي scheme غير معروف.
- حقن HTML من JSON.
- تضمين secrets/tokens.
- تتبع/analytics.

## 4. Conventions
- دالة مركزية `isSafeUrl`/`normalizeLink` في F-002.
- إخفاء العناصر غير الصالحة بدل كسر الصفحة.

## 5. Security and Failure Handling
- حماية من tabnabbing عبر noopener/noreferrer.
- fail closed للروابط غير الصالحة.
- عدم تنفيذ أي محتوى من JSON.

## 6. Testing and Verification
- حالات اختبار: رابط صالح، رابط بدون scheme، `javascript:`، حقل ناقص، type غير معروف، visible false.

## 7. Exceptions and Change Gate
أي تغيير في نموذج الأمان يتطلب قراراً موثقاً.
