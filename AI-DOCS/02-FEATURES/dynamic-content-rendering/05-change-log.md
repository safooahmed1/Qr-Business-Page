# Change Log — Dynamic Content Rendering

## 2026-12-20 — F-002 merge
- Status: `merged`
- Branch: `feature/F-002-dynamic-content-rendering` → `main`
- Merge: fast-forward merge into existing `main` at `2b739a8` (advanced from `3e683f6`) after explicit user authorization.
- Summary: دُمجت F-002 بالكامل في `main` بعد اكتمال DCR-001..DCR-006 وتحديث سجلات التسليم.
- Evidence: post-merge JSON validity and JS syntax checks passed; banned/unsafe-pattern `rg` clean; static serve returned HTTP 200 for index/css/js/JSON; DOM-stub profiles/links checks passed; server fixtures confirmed 2→3→1 cards, 3 valid cards from mixed invalid fixture, 6 cards with safe href/target/rel for all link types, and empty state for all-invalid fixture; `data/links.json` restored unchanged; F-001 containers/script hook intact.

## 2026-12-20 — DCR-006
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-006): support all link types with safe urls` (hash recorded in build log/report)
- Summary: أُضيفت `buildSafeHref` في `render.js` لبناء `href` آمن للأنواع الستة (`website`, `instagram`, `instapay`, `google_maps`, و`whatsapp` عبر URL أو رقم -> `https://wa.me/<digits>`، و`phone` عبر `value` أو `tel:` -> `tel:`)، مع تطبيع WhatsApp في `normalizeLink`. `createLinkCard` يضبط `href` الآمن ويضيف `target="_blank"` و`rel="noopener noreferrer"` للروابط الخارجية `http/https` فقط، بينما روابط `tel:` لا تحصل على سمات تبويب، وتبقى البطاقات بـ `.link-card.reveal-card`.
- Evidence: `node --input-type=module --check` نجح؛ فحص وحدة لكل الأنواع الستة وattrs/classes ورفض غير الصالح/غير المعروف نجح؛ static server مع fixture الأصلي عرض بطاقتين بسمات آمنة؛ fixture الأنواع الستة عرض 6 بطاقات بـ `href`/`target`/`rel` المتوقعة (الهاتف بلا `target`/`rel`)؛ fixture المختلط غير الصالح عرض 3 بطاقات صالحة مع تحذير و0 أخطاء؛ fixture كله غير صالح عرض الحالة الفارغة؛ استُعيد `links.json` دون تغيير؛ `rg` للأنماط الممنوعة بلا نتائج؛ حاويات/script hook الخاصة بـ F-001 سليمة وHTTP 200 للصفحة والأصول وJSON. القيد: لا يوجد متصفح في البيئة، لذا التحقق استخدم Node DOM stub (بلا click/screenshot حقيقي). Feature status: `merge-ready` بعد نجاح فحص الميزة الكامل واكتمال DCR-001..DCR-006.

## 2026-12-20 — DCR-005
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-005): validate and filter link data safely` (hash recorded in build log/report)
- Summary: أُضيفت `isSafeUrl` و`normalizeLink` و`normalizeLinks` في `render.js` للتحقق من الحقول المطلوبة وتطبيع النوع lowercase وتصفية المخفي (`visible:false`) وتجاهل IDs المكررة ورفض مخططات/عناوين URL غير الآمنة (`javascript:`, `data:`, `https://` الناقص) مع التحقق من أرقام الهاتف ودعم `tel:` وترتيب `order` الثابت. `main.js` يطبع تحذيرًا بعدد العناصر المتجاهلة دون بيانات حساسة ويعرض الحالة الفارغة عند عدم بقاء روابط صالحة.
- Evidence: `node --input-type=module --check` نجح؛ فحص وحدة لـ `isSafeUrl`/`normalizeLink`/`normalizeLinks` نجح؛ static server مع fixture مختلط عرض 3 بطاقات صالحة فقط (بما فيها عنوان `<script>` كنص حرفي دون إنشاء عنصر script) مع تحذير واحد و0 أخطاء console؛ fixture كله غير صالح عرض 0 بطاقات وحالة فارغة؛ استُعيد `links.json` دون تغيير؛ `rg` للأنماط الممنوعة بلا نتائج. القيد: لا يوجد متصفح في البيئة، لذا التحقق استخدم Node DOM stub.

## 2026-12-20 — DCR-004
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-004): apply business profile to page theme` (hash recorded in build log/report)
- Summary: أُضيفت `applyBusinessProfile` في `render.js` لتطبيق اسم النشاط والوصف والشعار (`src`/`alt`) عبر DOM APIs وتطبيق ألوان الثيم على متغيرات CSS (`--color-primary`, `--color-bg`, `--color-text`) مع تحقق ألوان عبر `CSS.supports` وقيم fallback من العقد ومسار شعار نسبي آمن. `main.js` يجلب `business.json` بالتوازي مع `links.json` ويطبق fallback آمن عند الفشل.
- Evidence: `node --input-type=module --check` نجح؛ فحص DOM-stub لتطبيق الملف وحالات اللون/الشعار غير الصالحة نجح؛ تكامل static server مع تعديل `business.json` صالح أظهر الاسم/الوصف/الشعار/الألوان الجديدة؛ تعديل غير صالح (ألوان غير صالحة و`javascript:` logo) استخدم القيم الافتراضية وبقيت الصفحة والبطاقات تعمل؛ استُعيد `business.json` دون تغيير؛ `rg` للأنماط الممنوعة بلا نتائج. القيد: لا يوجد متصفح في البيئة، لذا التحقق استخدم Node DOM stub.

## 2026-12-20 — DCR-003
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-003): render link cards dynamically from json` (hash recorded in build log/report)
- Summary: أُضيفت `createLinkCard` و`renderLinks` في `render.js` لبناء بطاقات `<a>` عبر DOM APIs و`textContent` واستخدام `map()`، مع `.link-card.reveal-card` لتفعيل حركة F-001. `main.js` يجلب `data/links.json` ويعرض حالات التحميل/الفراغ/الخطأ ويستدعي `renderLinks` بدون تكرار منطق العرض. لم يُعدّل `index.html` ولا توجد بطاقات hardcoded.
- Evidence: `node --input-type=module --check` نجح للملفين؛ فحص DOM-stub: `renderLinks` أنتج `2→3→1→0` بطاقات مع الخصائص الصحيحة؛ تكامل static server مع تعديل JSON مؤقت (إضافة ثم حذف) أنتج `2→3→1` بطاقات مطابقة ثم استُعيد `links.json` دون تغيير؛ حالات `loading→DOMContentLoaded` والقائمة الفارغة وفشل fetch نجحت؛ `rg` للأنماط الممنوعة بلا نتائج. القيد: لا يوجد متصفح في البيئة، لذا التحقق استخدم Node DOM stub.

## 2026-12-20 — DCR-002
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-002): add business and links json schemas` (hash recorded in build log/report)
- Summary: أُضيف `data/business.json` ببيانات PRESS STORE التجريبية (الاسم، الوصف، `logo.src/alt`، وألوان الثيم المطابقة لمتغيرات F-001) و`data/links.json` كمصفوفة عنصرين valid (`website` و`whatsapp`) بالقيم canonical lowercase، مع حقول `id` فريدة و`visible`/`icon`/`order`. حُذف `data/.gitkeep` بعد إضافة الملفات.
- Evidence: `python3 -m json.tool` نجح للملفين؛ فحص عقد schema عبر Node تحقق من الحقول المطلوبة وتفرد IDs والأنواع المدعومة وصحة ألوان hex؛ static server أعاد HTTP 200 `application/json` للملفين؛ `rg` لأنماط `innerHTML`/`javascript:`/`<script>` في `data` بلا نتائج.

## 2026-12-20 — DCR-001
- Status: `done`
- Branch: `feature/F-002-dynamic-content-rendering`
- Commit: `feat(DCR-001): bootstrap vanilla js modules` (hash recorded in build log/report)
- Summary: أُنشئت وحدتا ES modules: `assets/js/render.js` (ثوابت IDs الحاويات ودوال `getPageElements`/`hasRequiredElements`) و`assets/js/main.js` (bootstrap يستوردها ويتحقق من وجود الحاويات بعد جهوزية DOM). لم يُعدّل `index.html` لأن script hook `type="module"` موجود من TF-002.
- Evidence: `node --input-type=module --check` نجح للملفين؛ Node DOM-stub شغّل bootstrap في حالتي `ready` و`loading→DOMContentLoaded` بدون أخطاء console؛ static server أعاد HTTP 200 (`text/javascript`) للملفين و`text/html` للصفحة؛ `rg` لأنماط ممنوعة/اعتماديات خارجية بلا نتائج. القيد: لا يوجد متصفح في البيئة، لذا لم يُلتقط console المتصفح الحقيقي.
