# AI-DOCS — QR Business Page

## Purpose
هذه الوثائق هي المصدر التشغيلي لتنفيذ مشروع QR Business Page بدون قراءة PRD الكامل في كل مهمة. وهي تحول PRD إلى متطلبات قابلة للتتبع، عقود تقنية، مهام مرتبة، وخطة تحقق وتسليم.

## Start Here
1. اقرأ `AGENTS.md` في جذر المستودع.
2. اقرأ `AI-DOCS/00-PROJECT/project-overview.md`.
3. اقرأ `AI-DOCS/00-PROJECT/source-tree-blueprint.md`.
4. اقرأ مجلد الميزة المطلوبة تحت `AI-DOCS/02-FEATURES/`.
5. اقرأ سجلات التسليم المناسبة تحت `AI-DOCS/03-DELIVERY/`.

## Documentation Map
| المسار | الدور |
|---|---|
| `00-PROJECT/` | نطاق المنتج، المتطلبات، المعمارية، الشجرة المصدرية، القرارات، الافتراضات |
| `01-FOUNDATION/` | قواعد التنفيذ المشتركة (كود، UI، أمان، اختبار، نشر، ملاحظة) |
| `02-FEATURES/` | مواصفات الميزات، العقود، الـ backlog، وسجلات التغيير |
| `03-DELIVERY/` | الاعتماديات، مسارات العمل، الفروع، الدمج، التحقق، وسجل البناء |

## Feature Index
| Feature | المسار | النوع | الحالة |
|---|---|---|---|
| TF - Template Foundation | `02-FEATURES/template-foundation/` | business | planned |
| DCR - Dynamic Content Rendering | `02-FEATURES/dynamic-content-rendering/` | business | planned |
| DR - Deployment Readiness | `02-FEATURES/deployment-readiness/` | platform | planned |

## Delivery Workflow
- التنفيذ يتم بمهمة واحدة فقط لكل تفويض مستخدم.
- بعد نجاح المهمة: تحقق، تحديث وثائق، commit محلي، تقرير، ثم توقف.
- لا دمج/دفع/PR بدون أمر مستخدم صريح.

## Source-of-Truth Rules
- `AI-DOCS/` هو مصدر الحقيقة للمواصفة.
- لا تنسخ PRD إلى المخرجات.
- كل متطلب له مالك واحد ومعرف `REQ-*` ثابت.
- العقود تُعرّف مرة واحدة عند المالك ويشار إليها من المستهلكين.
