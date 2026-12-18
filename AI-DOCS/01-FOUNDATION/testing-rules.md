# Testing Rules

## 1. Scope
مشروع static بدون test framework مفروض من PRD.

## 2. Required Patterns
- لكل مهمة تحقق مركز (focused checks) موثق بالأمر/الإجراء والنتيجة.
- smoke test يدوي عبر static server محلي لأن `fetch` للـ JSON قد يفشل على file://.
- التحقق من console errors، responsive، data rendering، invalid data handling.

## 3. Prohibited Patterns
- ادعاء نجاح اختبار لم يُنفذ.
- إضافة test dependencies ثقيلة بدون موافقة.

## 4. Conventions
- سجّل الأوامر والإجراءات في backlog/change-log/build-log.
- استخدم `tests/smoke-manual.md` كمرجع خطوات.

## 5. Security and Failure Handling
- لا تستخدم بيانات حقيقية حساسة في الاختبار.

## 6. Testing and Verification
- Minimum checks: load page, valid JSON render, add/remove JSON item, hide invalid/hidden links, external link attrs, mobile/desktop viewport, animation on initial load only.

## 7. Exceptions and Change Gate
يمكن إضافة smoke script خفيف Node/Python فقط إذا كان مفيداً وبدون اعتماد مشروع إلزامي؛ يحتاج قرار إذا أصبح dependency.
