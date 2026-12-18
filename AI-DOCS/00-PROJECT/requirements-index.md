# Requirements Index

## Status Values

`planned` · `in-progress` · `implemented` · `verified` · `blocked`

## Requirements

| Requirement ID | PRD Location | Type | Summary | Owner Feature | Task IDs | Status |
|---|---|---|---|---|---|---|
| REQ-STACK-001 | §1 Technology Stack | constraint | التطبيق يُبنى بـ HTML5 لهيكل الصفحة. | F-001 | TF-001 | planned |
| REQ-STACK-002 | §1 Technology Stack | constraint | التطبيق يُبنى بـ CSS3 للتنسيق والتجاوب والحركات. | F-001 | TF-001,TF-004 | planned |
| REQ-STACK-003 | §1 Technology Stack | constraint | التطبيق يستخدم Vanilla JavaScript فقط للتفاعل والتوليد الديناميكي. | F-002 | DCR-001 | planned |
| REQ-STACK-004 | §1 Technology Stack | constraint | بيانات النشاط والمحتوى تُخزن في ملفات JSON خارجية. | F-002 | DCR-001,TF-002 | planned |
| REQ-STACK-005 | §1 Technology Stack | constraint | يستخدم Git/GitHub لإدارة النسخ واستضافة المصدر. | F-003 | DR-001 | planned |
| REQ-STACK-006 | §1 Technology Stack | constraint | النشر والاستضافة على Cloudflare Pages. | F-003 | DR-002 | planned |
| REQ-STACK-007 | §1 Restrictions | constraint | ممنوع React. | F-001 | TF-001 | planned |
| REQ-STACK-008 | §1 Restrictions | constraint | ممنوع JSX. | F-001 | TF-001 | planned |
| REQ-STACK-009 | §1 Restrictions | constraint | ممنوع Frontend frameworks. | F-001 | TF-001 | planned |
| REQ-STACK-010 | §1 Restrictions | constraint | ممنوع الاعتماديات غير الضرورية. | F-001 | TF-001,DR-001 | planned |
| REQ-STACK-011 | §1 Restrictions | constraint | تفضيل Web APIs وJavaScript القياسي. | F-002 | DCR-001 | planned |
| REQ-DES-001 | §2 Design & UI Development | UX | استخدام `frontend-design` كمرجع أساسي لتصميم/تنفيذ الواجهة. | F-001 | TF-003 | planned |
| REQ-DES-002 | §2 Design & UI Development | UX | قالب Modern Premium المعتمد من V1.2 هو الافتراضي الرسمي لكل العملاء. | F-001 | TF-003 | planned |
| REQ-DES-003 | §2 Design & UI Development | UX | الحفاظ على الاتجاه البصري والتخطيط المعتمد. | F-001 | TF-003 | planned |
| REQ-DES-004 | §2 Design & UI Development | UX | التصميم Mobile-first ومتجاوب. | F-001 | TF-004 | planned |
| REQ-DES-005 | §2 Design & UI Development | UX | اتساق typography/spacing/colors/visual hierarchy. | F-001 | TF-003 | planned |
| REQ-DES-006 | §2 Animation Requirements | UX | حركات سلسة وخفيفة. | F-001 | TF-005 | planned |
| REQ-DES-007 | §2 Design & UI Development | UX | تجنب المؤثرات البصرية غير الضرورية. | F-001 | TF-003,TF-005 | planned |
| REQ-DES-008 | §2 Design & UI Development | UX | مظهر premium دون التضحية بالأداء. | F-001 | TF-003,TF-005 | planned |
| REQ-DES-009 | §2 Design & UI Development | constraint | محتوى PRESS STORE بيانات عرض فقط وليس هوية/قالب منفصل. | F-002 | DCR-002 | planned |
| REQ-DATA-001 | §3 JSON-Driven Dynamic Content System | functional | الصفحة data-driven وليست بطاقات hardcoded يدوياً. | F-002 | DCR-001,DCR-003 | planned |
| REQ-DATA-002 | §3.1 Data Structure | constraint | بيانات النشاط والمحتوى في ملفات JSON خارجية. | F-002 | DCR-001,TF-002 | planned |
| REQ-DATA-003 | §3.1 Data Structure | constraint | اتباع بنية مشروع واضحة (index.html, assets, data, README) مع قابلية تعديل بسيط عند الحاجة. | F-001 | TF-001,TF-002 | planned |
| REQ-DATA-004 | §3.2 Business Data | data | `business.json` يحتوي معلومات النشاط (اسم، شعار، ألوان، إعدادات مطلوبة). | F-002 | DCR-002 | planned |
| REQ-DATA-005 | §3.2 Business Data | data | اسم النشاط يأتي من JSON. | F-002 | DCR-002,DCR-003 | planned |
| REQ-DATA-006 | §3.2 Business Data | data | ألوان الثيم تأتي من JSON. | F-002 | DCR-002,DCR-004 | planned |
| REQ-DATA-007 | §3.2 Business Data | data | معلومات الشعار تأتي من JSON/الأصول المرتبطة. | F-002 | DCR-002,DCR-003 | planned |
| REQ-DATA-008 | §3.3 Links Data | data | `links.json` يحتوي مصفوفة كائنات تمثل الروابط. | F-002 | DCR-002,DCR-003 | planned |
| REQ-DATA-009 | §3.3 Links Data | data | كل كائن رابط يحتوي على الأقل: id فريد، type، title، url/value، وخصائص اختيارية للظهور/الإعداد. | F-002 | DCR-002,DCR-005 | planned |
| REQ-DATA-010 | §3.3 Links Data | functional | دعم نوع Website. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-011 | §3.3 Links Data | functional | دعم نوع WhatsApp. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-012 | §3.3 Links Data | functional | دعم نوع Instagram. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-013 | §3.3 Links Data | functional | دعم نوع InstaPay. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-014 | §3.3 Links Data | functional | دعم نوع Google Maps. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-015 | §3.3 Links Data | functional | دعم نوع Phone. | F-002 | DCR-003,DCR-006 | planned |
| REQ-DATA-016 | §3.4 Dynamic Rendering Logic | functional | JavaScript يقرأ JSON ويولد عناصر UI ديناميكياً. | F-002 | DCR-001,DCR-003 | planned |
| REQ-DATA-017 | §3.4 Dynamic Rendering Logic | functional | استخدام دالة rendering قابلة لإعادة الاستخدام تعتمد على تكرار المصفوفة (مثل `map()`). | F-002 | DCR-003 | planned |
| REQ-DATA-018 | §3.4 Dynamic Rendering Logic | constraint | عدم hardcode بطاقات/روابط فردية في HTML. | F-001 | TF-002,DCR-003 | planned |
| REQ-DATA-019 | §3.4 Dynamic Rendering Logic | functional | إضافة كائن جديد في JSON تُنشئ بطاقة جديدة تلقائياً دون تعديل HTML/منطق العرض. | F-002 | DCR-003 | planned |
| REQ-DATA-020 | §3.4 Dynamic Rendering Logic | functional | حذف كائن من JSON يزيل البطاقة المقابلة من الصفحة. | F-002 | DCR-003 | planned |
| REQ-DATA-021 | §3.5 Separation of Responsibilities | constraint | HTML يوفر الهيكل وحاويات العرض فقط. | F-001 | TF-002 | planned |
| REQ-DATA-022 | §3.5 Separation of Responsibilities | constraint | CSS مسؤول عن المظهر. | F-001 | TF-003,TF-004 | planned |
| REQ-DATA-023 | §3.5 Separation of Responsibilities | constraint | JavaScript مسؤول عن قراءة البيانات والتوليد والتفاعلات. | F-002 | DCR-001,DCR-003 | planned |
| REQ-DATA-024 | §3.5 Separation of Responsibilities | constraint | JSON مسؤول عن المحتوى والإعدادات الخاصة بالعميل. | F-002 | DCR-002 | planned |
| REQ-DATA-025 | §3.5 Separation of Responsibilities | functional | إعادة استخدام النظام لعملاء مختلفين بتغيير JSON والأصول فقط. | F-002 | DCR-002,DR-003 | planned |
| REQ-DATA-026 | §3.6 Missing and Invalid Data | UX | الروابط الاختيارية المفقودة لا تنتج بطاقات فارغة. | F-002 | DCR-005 | planned |
| REQ-DATA-027 | §3.6 Missing and Invalid Data | UX | الروابط المخفية لا تُعرض. | F-002 | DCR-005 | planned |
| REQ-DATA-028 | §3.6 Missing and Invalid Data | security | التحقق من الحقول المطلوبة قبل العرض. | F-002 | DCR-005 | planned |
| REQ-DATA-029 | §3.6 Missing and Invalid Data | security | التعامل الآمن مع URLs غير الصالحة. | F-002 | DCR-005 | planned |
| REQ-DATA-030 | §3.6 Missing and Invalid Data | security | JSON يجب أن يحتوي بيانات فقط دون HTML/JS قابل للتنفيذ. | F-002 | DCR-005 | planned |
| REQ-ANIM-001 | §4 Animation Requirements | UX | يظهر شعار النشاط أولاً عند تحميل الصفحة. | F-001 | TF-005 | planned |
| REQ-ANIM-002 | §4 Animation Requirements | UX | تظهر بطاقات الروابط بشكل متسلسل بعد الشعار. | F-001 | TF-005,DCR-003 | planned |
| REQ-ANIM-003 | §4 Animation Requirements | UX | الحركة تعمل عند التحميل الأولي فقط. | F-001 | TF-005 | planned |
| REQ-ANIM-004 | §4 Animation Requirements | constraint | لا توجد حركات مرتبطة بالسكرول. | F-001 | TF-005 | planned |
| REQ-ANIM-005 | §4 Animation Requirements | constraint | لا اعتماد على WOW.js. | F-001 | TF-005 | planned |
| REQ-ANIM-006 | §4 Animation Requirements | functional | البطاقات الديناميكية تحصل على نفس حركة الدخول المعتمدة تلقائياً. | F-002 | DCR-003,TF-005 | planned |
| REQ-REPO-001 | §5 Repository & Development Workflow | operational | المستودع الرسمي هو `git@github.com:safooahmed1/Qr-Business-Page.git`. | F-003 | DR-001 | planned |
| REQ-REPO-002 | §5 Repository & Development Workflow | operational | هذا المستودع هو مصدر الحقيقة للقالب والمشروع الحالي. | F-003 | DR-001 | planned |
| REQ-REPO-003 | §5 Repository & Development Workflow | constraint | الحفاظ على المشروع والقالب القابل لإعادة الاستخدام في هذا المستودع. | F-003 | DR-001,DR-003 | planned |
| REQ-REPO-004 | §5 Repository & Development Workflow | constraint | الحفاظ على بنية مجلدات نظيفة ومفهومة. | F-001 | TF-001 | planned |
| REQ-REPO-005 | §5 Repository & Development Workflow | operational | استخدام Git لإدارة النسخ. | F-003 | DR-001 | planned |
| REQ-REPO-006 | §5 Repository & Development Workflow | constraint | فصل بيانات العميل عن كود القالب القابل لإعادة الاستخدام. | F-002 | DCR-002,DR-003 | planned |
| REQ-REPO-007 | §5 Repository & Development Workflow | constraint | تجنب تكرار القالب لكل عميل دون ضرورة. | F-002 | DCR-002,DR-003 | planned |
| REQ-REPO-008 | §5 Repository & Development Workflow | operational | تجهيز المشروع للنشر عبر Cloudflare Pages. | F-003 | DR-002,DR-003 | planned |
| REQ-DEP-001 | §6 Deployment | operational | المنصة: Cloudflare Pages. | F-003 | DR-002 | planned |
| REQ-DEP-002 | §6 Deployment | operational | ربط مستودع GitHub بـ Cloudflare Pages. | F-003 | DR-002 | planned |
| REQ-DEP-003 | §6 Deployment | operational | إعداد النشر التلقائي من فرع الإنتاج المحدد. | F-003 | DR-002 | planned |
| REQ-DEP-004 | §6 Deployment | operational | أي push معتمد لفرع الإنتاج يشغل نشرًا جديدًا. | F-003 | DR-002 | planned |
| REQ-DEP-005 | §6 Deployment | operational | كل صفحة عميل منشورة يجب أن يكون لها URL خاص بها. | F-003 | DR-003 | planned |
| REQ-PRES-001 | §7 Preserved Requirements From V1.2 | UX | Modern Premium هو القالب الرسمي. | F-001 | TF-003 | planned |
| REQ-PRES-002 | §7 Preserved Requirements From V1.2 | constraint | PRESS STORE محتوى عرض توضيحي. | F-002 | DCR-002 | planned |
| REQ-PRES-003 | §7 Preserved Requirements From V1.2 | functional | `logo.png` يُستخدم لشعار النشاط و favicon. | F-001 | TF-002,TF-006 | planned |
| REQ-PRES-004 | §7 Preserved Requirements From V1.2 | data | اسم النشاط وألوان الثيم تأتي من JSON. | F-002 | DCR-002,DCR-004 | planned |
| REQ-PRES-005 | §7 Preserved Requirements From V1.2 | UX | الروابط المفقودة يتم إخفاؤها. | F-002 | DCR-005 | planned |
| REQ-PRES-006 | §7 Preserved Requirements From V1.2 | security | الروابط الخارجية تفتح في تبويب جديد مع `noopener noreferrer`. | F-002 | DCR-006 | planned |
| REQ-PRES-007 | §7 Preserved Requirements From V1.2 | security | يجب التحقق من URLs. | F-002 | DCR-005 | planned |
| REQ-PRES-008 | §7 Preserved Requirements From V1.2 | constraint | لا backend. | F-001 | TF-001 | planned |
| REQ-PRES-009 | §7 Preserved Requirements From V1.2 | constraint | لا database. | F-001 | TF-001 | planned |
| REQ-PRES-010 | §7 Preserved Requirements From V1.2 | constraint | لا لوحة تحكم للعملاء. | F-001 | TF-001 | planned |
| REQ-PRES-011 | §7 Preserved Requirements From V1.2 | constraint | لا analytics. | F-001 | TF-001 | planned |
| REQ-PRES-012 | §7 Preserved Requirements From V1.2 | constraint | لا Open Graph implementation. | F-001 | TF-002 | planned |
| REQ-PRES-013 | §7 Preserved Requirements From V1.2 | UX | لا سكرول غير ضروري أو أقسام إضافية. | F-001 | TF-003,TF-004 | planned |
| REQ-PRES-014 | §7 Preserved Requirements From V1.2 | non-goal | الطباعة والمواد المادية خارج نطاق تنفيذ السوفتوير. | F-003 | DR-003 | planned |
| REQ-ACC-001 | §8 V2.0 Acceptance Criteria | functional | المشروع يعمل بـ HTML/CSS/Vanilla JS بدون React. | F-001 | TF-001,DCR-001 | planned |
| REQ-ACC-002 | §8 V2.0 Acceptance Criteria | UX | تنفيذ تصميم Modern Premium المعتمد. | F-001 | TF-003,TF-004 | planned |
| REQ-ACC-003 | §8 V2.0 Acceptance Criteria | functional | معلومات النشاط قابلة للتهيئة عبر JSON. | F-002 | DCR-002,DCR-004 | planned |
| REQ-ACC-004 | §8 V2.0 Acceptance Criteria | functional | الروابط تُولد ديناميكياً من مصفوفة JSON. | F-002 | DCR-003 | planned |
| REQ-ACC-005 | §8 V2.0 Acceptance Criteria | functional | إضافة/حذف كائن JSON يحدّث البطاقات تلقائياً. | F-002 | DCR-003 | planned |
| REQ-ACC-006 | §8 V2.0 Acceptance Criteria | constraint | لا حاجة لإضافة بطاقات روابط يدوياً في HTML. | F-002 | DCR-003,TF-002 | planned |
| REQ-ACC-007 | §8 V2.0 Acceptance Criteria | functional | كل أنواع الروابط المدعومة تعمل بشكل صحيح. | F-002 | DCR-006 | planned |
| REQ-ACC-008 | §8 V2.0 Acceptance Criteria | security | البيانات الناقصة وغير الصالحة تُعامل بأمان. | F-002 | DCR-005 | planned |
| REQ-ACC-009 | §8 V2.0 Acceptance Criteria | UX | الصفحة متجاوبة على الموبايل والديسكتوب. | F-001 | TF-004 | planned |
| REQ-ACC-010 | §8 V2.0 Acceptance Criteria | UX | حركة التحميل المعتمدة تعمل مع البطاقات المولدة ديناميكياً. | F-001 | TF-005,DCR-003 | planned |
| REQ-ACC-011 | §8 V2.0 Acceptance Criteria | operational | المشروع متاح في مستودع GitHub المحدد. | F-003 | DR-001 | planned |
| REQ-ACC-012 | §8 V2.0 Acceptance Criteria | operational | نشر Cloudflare Pages يعمل عبر المستودع المتصل. | F-003 | DR-002 | planned |

## Coverage Summary

| Metric | Count |
|---|---:|
| Total requirements | 69 |
| Functional | 18 |
| Data | 7 |
| UX | 15 |
| Security | 5 |
| Constraint | 16 |
| Operational | 7 |
| Non-goal | 1 |
| Features | 3 |
| Tasks | 15 |
| Assumptions | 2 |
