# Project Roadmap

## 1. Delivery Principles
- Feature-first، مهمة واحدة لكل تفويض.
- تأسيس الهيكل/الهوية البصرية أولاً، ثم منطق البيانات، ثم الجاهزية للنشر.
- لا تداخل في ملكية الملفات بين الميزات.

## 2. Ordered Features
| Order | Feature | Kind | Depends On | Parallel With | Exit Condition |
|---:|---|---|---|---|---|
| 1 | F-001 Template Foundation | business | None | None | الهيكل وModern Premium والحركة جاهزة بحاويات فارغة |
| 2 | F-002 Dynamic Content Rendering | business | F-001 | None | JSON يُحمّل ويُتحقق ويُولّد البطاقات بأمان |
| 3 | F-003 Deployment Readiness | platform | F-001, F-002 | None | README/.gitignore/smoke checks وجاهزية Cloudflare موثقة |

## 3. Milestones
| Milestone | Includes | Exit |
|---|---|---|
| M1 Visual Skeleton | F-001 | صفحة ثابتة متجاوبة تعمل محلياً |
| M2 Dynamic Template | F-002 | محتوى العميل من JSON بالكامل |
| M3 Deployable Template | F-003 | جاهز للربط والنشر على Cloudflare Pages |

## 4. Critical Path
F-001 (containers/style/animation contract) -> F-002 (data/schema/render/validation) -> F-003 (docs/deploy smoke).

## 5. Release Gates
- كل مهام الميزة `done` مع evidence.
- تحقق كامل للميزة + smoke manual.
- لا merge/push/deploy بدون أمر مستخدم صريح.
