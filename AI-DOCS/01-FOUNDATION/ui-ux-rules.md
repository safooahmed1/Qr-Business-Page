# UI/UX Rules

## 1. Scope
تنطبق على صفحة QR Business Page (Modern Premium).

## 2. Required Patterns
- Mobile-first responsive.
- الحفاظ على Modern Premium المعتمد (V1.2).
- تسلسل بصري واضح: logo أولاً ثم المحتوى/البطاقات.
- حالات loading/empty/error بسيطة وغير مزعجة.
- بطاقات روابط واضحة قابلة للنقر بمساحة لمس مناسبة.
- استخدام `logo.png` كشعار وfavicon حسب PRD.

## 3. Prohibited Patterns
- scroll غير ضروري/أقسام إضافية.
- تأثيرات ثقيلة تضر الأداء.
- تغيير الهوية البصرية إلى قالب مختلف.
- مكتبات animation.

## 4. Conventions
- CSS variables للثيم.
- typography/spacing متسق.
- breakpoints بسيطة (mobile default, tablet/desktop enhancements).
- نصوص UI باللغة المناسبة لمحتوى العميل كما في JSON.

## 5. Security and Failure Handling
- لا تعرض بيانات تقنية للمستخدم النهائي.
- الروابط المعطلة تُخفى أو تظهر رسالة عامة آمنة عند فشل التحميل.

## 6. Testing and Verification
- اختبار أحجام شائعة: 360px, 390px, 768px, 1024px+.
- اختبار تباين/وضوح النص والأزرار.
- اختبار reduced-motion إن أضيفت حركة CSS.

## 7. Exceptions and Change Gate
إضافة خط خارجي أو تأثير بصري جديد يجب أن يبقى خفيفاً وموثقاً (A-002).
