# Smoke Checklist — QR Business Page (Manual)

> مرجع التحقق اليدوي لكل تغيير قبل الدفع/النشر. لا تسجل نجاح بند لم تنفذه فعلياً.
> استبدل أي تعديل مؤقت في `data/*.json` أو الأصول ثم أعد الملف الأصلي قبل الإنهاء.

## 0. Prerequisites

- Python 3 (لتشغيل static server وفحص JSON) وأداة `rg` (اختيارية لكن موصى بها).
- متصفح حديث (Chrome/Edge/Firefox/Safari) مع DevTools مفتوح على تبويب Console.
- لا تحتاج أي dependencies أو build step (المشروع static).

## 1. Local Static Server

- [ ] من جذر المستودع شغّل:
  ```bash
  python3 -m http.server 4173
  ```
- [ ] افتح `http://localhost:4173/` (وليس `file://` — الـ `fetch` للـ JSON يفشل بدون server).
- [ ] الصفحة تُحمّل بدون أخطاء Console (لا أخطاء شبكة ولا أخطاء JS).
- [ ] عناصر الهيكل ظاهرة: الشعار `#brand-logo`، الاسم `#business-name`، الوصف `#business-tagline`، قائمة الروابط `#links-container`، وحالة الصفحة `#page-status`.
- [ ] Favicon يشير إلى `assets/images/logo.png` ويظهر في التبويب.
- [ ] الـ Console لا يعرض تحذيرات غير متوقعة من `data/*.json` بالبيانات الافتراضية.

## 2. Static / Security Greps (Automated Pre-checks)

- [ ] فحص صلاحية JSON:
  ```bash
  python3 -m json.tool data/business.json && python3 -m json.tool data/links.json
  ```
  المتوقع: نجاح بدون أخطاء.
- [ ] فحص عدم وجود frameworks/اعتماديات ممنوعة:
  ```bash
  rg -n "react|jsx|wowjs|bootstrap" index.html assets
  ```
  المتوقع: لا نتائج.
- [ ] فحص عدم وجود أنماط غير آمنة:
  ```bash
  rg -n "innerHTML|javascript:|document\.write|eval\(" assets/js
  ```
  المتوقع: لا نتائج (عدا تعليقات/تعريفات رفض إن وُجدت وتم توثيقها).
- [ ] لا يوجد `package.json` أو `node_modules` مطلوب لتشغيل الصفحة.

## 3. Dynamic Business Profile (F-002)

- [ ] افتح الصفحة وتأكد أن الاسم والوصف والشعار والألوان تطابق `data/business.json`.
- [ ] عدّل مؤقتاً `name` و`tagline` و`theme.primaryColor`/`backgroundColor`/`textColor` في `data/business.json`، ثم أعد التحميل (Reload).
  - المتوقع: القيم الجديدة تظهر في `#business-name` / `#business-tagline` وتتغير متغيرات CSS على `<html>` دون تعديل `index.html`.
- [ ] استبدل مؤقتاً `logo.src` بمسار صورة صالح ثم أعد التحميل.
  - المتوقع: تتغير صورة `#brand-logo`.
- [ ] ضع لوناً غير صالح (مثلاً `not-a-color`) في `theme.primaryColor` وأعد التحميل.
  - المتوقع: الصفحة لا تنكسر ويُستخدم اللون الافتراضي الآمن.
- [ ] ضع `logo.src` بقيمة غير آمنة (مثلاً `javascript:alert(1)`) وأعد التحميل.
  - المتوقع: لا تنفيذ سكربت ويُستخدم مسار/شعار افتراضي آمن.
- [ ] أعد `data/business.json` إلى محتواه الأصلي.

## 4. Dynamic Links Add / Remove (F-002)

- [ ] مع `data/links.json` الأصلي (عنصران) تأكد أن عدد البطاقات داخل `#links-container` = 2.
- [ ] أضف عنصراً ثالثاً صالحاً مؤقتاً (مثلاً `id: "instagram-test"`, `type: "instagram"`, `title: "اختبار إنستغرام"`, `url: "https://instagram.com/example"`) وأعد التحميل.
  - المتوقع: عدد البطاقات = 3 والبطاقة الجديدة تظهر بعنوانها الصحيح.
- [ ] احذف عنصراً من `data/links.json` وأعد التحميل.
  - المتوقع: عدد البطاقات ينخفض بما يطابق المصفوفة.
- [ ] تأكد أن `index.html` لا يحتوي أي بطاقات/روابط عميل hardcoded (الروابط تأتي من JSON فقط).
- [ ] تأكد أن كل بطاقة تحمل عنصر رابط دلالي (`<a>`) بعنوان مقروء.

## 5. Invalid, Missing, Hidden Data Safety (F-002)

- [ ] أضف مؤقتاً عنصراً مخفياً `"visible": false` مع بيانات صالحة، وأعد التحميل.
  - المتوقع: لا يُعرض العنصر المخفي.
- [ ] أضف عنصراً ناقصاً (بدون `title` أو بدون `url`/`value` المطلوب)، وأعد التحميل.
  - المتوقع: يُتجاهل العنصر ولا تظهر بطاقة فارغة، وتبقى البطاقات الصالحة ظاهرة.
- [ ] أضف عنصراً بـ `"type": "unknown_type"` وأعد التحميل.
  - المتوقع: لا يُعرض النوع غير المدعوم.
- [ ] أضف عنصراً بـ `"url": "javascript:alert(1)"` وأعد التحميل.
  - المتوقع: يُرفض الرابط ولا ينفذ أي كود.
- [ ] أضف عنصراً بعنوان يحتوي نص `<script>alert(1)</script>` وأعد التحميل.
  - المتوقع: يظهر كنص عادي إن قُبل الحقل، ولا يُنشأ/يُنفذ script في DOM.
- [ ] اجعل كل العناصر غير صالحة/مخفية مؤقتاً وأعد التحميل.
  - المتوقع: لا بطاقات + حالة فراغ واضحة (empty state)، والصفحة تعمل.
- [ ] أعد تسمية `data/links.json` مؤقتاً (أو احذفه) وأعد التحميل.
  - المتوقع: رسالة حالة/خطأ آمنة في `#page-status` مع بقاء هيكل الصفحة ظاهراً (لا صفحة بيضاء).
  - أعد الملف/الاسم الأصلي فوراً.
- [ ] أعد `data/links.json` إلى محتواه الأصلي وتأكد أن عدد البطاقات عاد إلى 2 بلا أخطاء Console.

## 6. Supported Link Types & External Security (F-002)

جهّز fixture مؤقتاً يحتوي الأنواع الستة (`website`, `whatsapp`, `instagram`, `instapay`, `google_maps`, `phone`) ثم أعد التحميل وافحص كل بطاقة في DevTools:

- [ ] `website`: `href` هو رابط `https://` الصحيح.
- [ ] `whatsapp`: يدعم رابط `https://wa.me/...` أو رقم هاتف يُدار إلى `https://wa.me/<digits>`.
- [ ] `instagram`: `href` هو رابط `https://` الصحيح.
- [ ] `instapay`: `href` هو رابط `https://` الصحيح.
- [ ] `google_maps`: `href` هو رابط `https://` الصحيح.
- [ ] `phone`: `href` بصيغة `tel:` (من `value` أو `tel:`)، وبلا `target`/`rel` تبويب.
- [ ] كل الروابط الخارجية `http/https` لها `target="_blank"` و`rel="noopener noreferrer"`.
- [ ] الضغط على بطاقة خارجية يفتح الهدف في تبويب جديد؛ بطاقة الهاتف تفتح تطبيق الاتصال/تدوّن الرقم.
- [ ] أعد `data/links.json` إلى محتواه الأصلي.

## 7. Responsive Layout (F-001)

- [ ] Viewport موبايل `360x800`: التخطيط متسق ومقروء، ولا يوجد overflow أفقي (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] Viewport موبايل `390x844`: لا قصّ للنص/البطاقات ولا تداخل.
- [ ] Viewport تابلت/ديسكتوب `768x1024` و`1440x900`: التخطيط متمركز ومتناسق بأسلوب Modern Premium.
- [ ] مساحة لمس البطاقات كافية على الموبايل، والتباين مقبول، والنصوص قابلة للقراءة.

## 8. Initial-load Animation & Reduced Motion (F-001/F-002)

- [ ] عند أول تحميل (Hard reload): يظهر الشعار أولاً ثم المحتوى ثم البطاقات بتتابع (stagger) خفيف.
- [ ] الحركة تعمل عند التحميل الأولي فقط ولا ترتبط بالـ scroll (التمرير لأعلى/لأسفل لا يعيد تشغيل الحركة).
- [ ] البطاقات المولدة ديناميكياً تحصل على نفس حركة الدخول (class/hook الحركة موجود على البطاقات).
- [ ] مع تفعيل `prefers-reduced-motion: reduce` (من DevTools -> Rendering): الحركة تُلغى/تُخفف ولا يختفي المحتوى.
- [ ] لا اعتماد على WOW.js أو مكتبات حركة خارجية.

## 9. Accessibility Basics

- [ ] التنقل بلوحة المفاتيح (Tab) يصل إلى كل بطاقة برابط واضح وfocus مرئي.
- [ ] `alt` للشعار وصفي، والعنوان الرئيسي `h1` موجود.
- [ ] `#page-status` يحمل `role="status"`/`aria-live` ويعلن حالات التحميل/الفراغ/الخطأ.
- [ ] لا توجد عناصر تفاعلية بلا تسمية مقروءة.

## 10. Repo Hygiene & Separation of Data

- [ ] `git status --short` لا يُظهر ملفات مؤقتة أو fixtures أو تعديلات غير مقصودة (عدا الملفات المتعمدة للمهمة).
- [ ] بيانات العميل في `data/*.json` والأصول فقط، وكود القالب غير معدّل لكل عميل.
- [ ] لا secrets/tokens/مفاتيح داخل المستودع.
- [ ] لا تعديل دائم على `data/links.json` أو `data/business.json` بعد الاختبار.

## 11. Post-Deployment Smoke (Cloudflare Pages, after user performs setup)

> إعداد الربط والنشر موثق في `README.md`؛ هذا فحص ما بعد النشر فقط ولا يتضمن أي secrets.

- [ ] فتح URL الإنتاج على Cloudflare Pages يعرض الصفحة (HTTP 200).
- [ ] الاسم/الوصف/الشعار/الألوان تُطابق `data/business.json` المنشور.
- [ ] بطاقات الروابط تظهر بعددها الصحيح وتعمل الروابط الخارجية بسمات آمنة.
- [ ] لا أخطاء Console ولا طلبات فاشلة لملفات JSON/الأصول.
- [ ] الصفحة متجاوبة على الموبايل والديسكتوب.
- [ ] كل push معتمد على فرع الإنتاج (`main` حسب A-001) يُنتج نشراً جديداً بنجاح.

## 12. Troubleshooting

- **الصفحة بلا بطاقات/رسالة خطأ عند فتحها من `file://`:** شغّل static server محلي (`python3 -m http.server 4173`) وافتح `http://localhost:4173/`.
- **فشل تحميل JSON:** تحقق من صلاحية JSON (`python3 -m json.tool ...`)، ومن صحة المسارات `data/business.json` و`data/links.json` نسبةً لجذر الموقع.
- **تغيّر لا يظهر بعد التعديل:** اعمل Hard reload (`Ctrl+Shift+R`) لتفادي cache.
- **فشل نشر Cloudflare:** تحقق من فرع الإنتاج وإعدادات static (لا build command) ومسارات الجذر حسب `README.md`.
- **بطاقة لا تظهر:** راجع أن `id`/`type`/`title` والحقل المطلوب (`url` أو `value`) صحيحة وأن `visible` ليست `false`.

## 13. Result Log

| Date | Executor | Browser / Device | Scope Run | Result | Notes / Evidence |
|---|---|---|---|---|---|
| — | — | — | — | — | — |
