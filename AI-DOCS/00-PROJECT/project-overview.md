# Project Overview

## 1. Product Summary
QR Business Page هو قالب صفحة أعمال ثابتة (static) يعمل عبر QR Code، ويعرض هوية النشاط وروابط التواصل/الخدمات الأساسية. المشروع reusable template: نفس الكود يعمل لعملاء مختلفين عبر تغيير بيانات JSON والأصول فقط.

## 2. Goals and Success Measures
- تسليم صفحة HTML/CSS/Vanilla JS بدون React أو frameworks.
- جعل المحتوى قابلاً للتكوين عبر JSON بدون تعديل HTML لكل رابط.
- الحفاظ على تصميم Modern Premium المعتمد من V1.2.
- نشر الصفحة على Cloudflare Pages من GitHub repo المحدد.
- معيار النجاح: استيفاء كل بنود قبول PRD V2.0.

## 3. Users and Stakeholders
| الدور | الوصف |
|---|---|
| زائر الصفحة | مستخدم يمسح QR ويفتح الروابط/وسائل التواصل |
| صاحب العمل/العميل | يزوّد بيانات النشاط والروابط (خارج نطاق واجهة إدارة) |
| المطور/المنفذ | يجهز القالب، يضبط JSON/assets، ينشر النسخة |

## 4. Platforms and Environments
- منصة التشغيل: متصفح ويب حديث (Mobile-first) على الهاتف وسطح المكتب.
- الاستضافة: Cloudflare Pages.
- مستودع المصدر: `git@github.com:safooahmed1/Qr-Business-Page.git`.
- لا يوجد backend أو قاعدة بيانات.

## 5. Core Business Model
كل عميل يحصل على صفحة منشورة بعنوان URL خاص به. تخصيص الصفحة يتم عبر ملفات بيانات (`data/business.json`, `data/links.json`) وأصول مثل الشعار، مع إعادة استخدام نفس قالب Modern Premium.

## 6. System Context
```mermaid
flowchart LR
  Visitor[زائر/QR Scan] --> Browser[Web Browser]
  Browser --> Static[Static Page on Cloudflare Pages]
  Static --> JSON[data/*.json]
  Static --> Assets[assets/css, js, images]
  Static --> External[External Links/WhatsApp/Maps/Phone]
```

## 7. Documentation Map
- `00-PROJECT/`: السياق، النطاق، المتطلبات، المعمارية، الشجرة.
- `01-FOUNDATION/`: قواعد الكود والواجهة والأمان والاختبار والنشر.
- `02-FEATURES/`: ميزات التنفيذ.
- `03-DELIVERY/`: الترتيب، الفروع، التحقق، وسجل البناء.

## 8. Critical Constraints
- ممنوع React/JSX/Frontend frameworks/اعتماديات غير ضرورية.
- Vanilla JS + Web APIs فقط.
- التصميم المعتمد: Modern Premium (V1.2) كقالب افتراضي.
- لا backend، لا DB، لا dashboard، لا analytics، لا Open Graph.
- PRESS STORE بيانات عرض فقط.
- روابط خارجية تفتح في تبويب جديد مع `noopener noreferrer`.
