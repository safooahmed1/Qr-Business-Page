# Product Scope

## 1. In Scope
- صفحة أعمال ثابتة مبنية بـ HTML5/CSS3/Vanilla JS.
- تحميل بيانات النشاط والروابط من JSON خارجي.
- توليد بطاقات/روابط ديناميكياً من مصفوفة `links.json`.
- دعم أنواع الروابط: Website, WhatsApp, Instagram, InstaPay, Google Maps, Phone.
- التحقق من البيانات وإخفاء الروابط غير الصالحة/المخفية.
- حركة ظهور الشعار ثم البطاقات بشكل متسلسل عند تحميل الصفحة فقط.
- تصميم Responsive Mobile-first محافظ على Modern Premium.
- تجهيز المشروع للنشر على Cloudflare Pages وربطه بمستودع GitHub المحدد.

## 2. Out of Scope
- Backend أو API server.
- قاعدة بيانات.
- لوحة تحكم للعملاء.
- Analytics/Tracking.
- Open Graph implementation.
- أقسام إضافية أو سكرول غير ضروري.
- طباعة/مواد مادية (QR print/stickers) خارج نطاق تنفيذ السوفتوير.
- React/JSX/Frontend frameworks/مكتبات غير ضرورية.

## 3. Release Boundaries
- الإصدار المستهدف: V2.0 Template جاهز للنشر والتخصيص لكل عميل عبر JSON/assets.
- كل عميل يحصل على URL منشور خاص به عبر نشر Cloudflare Pages (إعداد النشر لكل عميل يُدار تشغيلياً خارج الكود، لكن القالب يجب أن يدعمه).

## 4. Non-Goals
- بناء نظام Multi-tenant runtime أو CMS.
- إضافة رسوم متحركة معتمدة على scroll أو مكتبات animation.
- إضافة اعتماديات build معقدة ما لم تفرضها ضرورة موثقة (غير مطلوبة في PRD).

## 5. Scope Change Process
أي تغيير خارج هذا النطاق يتم عبر تحديث PRD/قرار موثق في `decisions-log.md` أو `06-decisions.md` للميزة المتأثرة، مع تحديث `requirements-index.md` والمهام المتأثرة قبل التنفيذ.
