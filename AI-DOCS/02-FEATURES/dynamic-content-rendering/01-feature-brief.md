# Feature Brief — Dynamic Content Rendering

## 1. Identity

- **Feature ID:** `F-002`
- **Kind:** `business`
- **Parent Feature:** `None`
- **Owner:** `Unassigned`
- **Status:** `in-progress`

## 2. Summary
تنفيذ نظام قراءة بيانات العميل من JSON وتوليد بطاقات الروابط ديناميكياً باستخدام Vanilla JS، مع التحقق الآمن من البيانات وإخفاء العناصر غير الصالحة/المخفية.

## 3. Business Value
يجعل القالب قابلاً لإعادة الاستخدام لكل عميل بتغيير JSON والأصول فقط، بدون تعديل HTML أو منطق العرض.

## 4. Roles and Users
- Visitor: يرى الروابط الصحيحة ويضغط عليها.
- Maintainer/Content Editor (offline): يعدّل ملفات JSON.

## 5. Requirement Coverage

| Requirement ID | Summary | PRD Location |
|---|---|---|
| REQ-STACK-003 | Vanilla JS only | §1 |
| REQ-STACK-004 | JSON external data | §1 |
| REQ-STACK-011 | Prefer native Web APIs | §1 |
| REQ-DES-009 | PRESS STORE is demo data only | §2 |
| REQ-DATA-001 | Data-driven page | §3 |
| REQ-DATA-002 | External JSON files | §3.1 |
| REQ-DATA-004 | business.json schema/content | §3.2 |
| REQ-DATA-005 | Business name from JSON | §3.2/§7 |
| REQ-DATA-006 | Theme colors from JSON | §3.2/§7 |
| REQ-DATA-007 | Logo info from JSON/assets | §3.2 |
| REQ-DATA-008 | links.json array | §3.3 |
| REQ-DATA-009 | Link object fields | §3.3 |
| REQ-DATA-010 | Website type | §3.3 |
| REQ-DATA-011 | WhatsApp type | §3.3 |
| REQ-DATA-012 | Instagram type | §3.3 |
| REQ-DATA-013 | InstaPay type | §3.3 |
| REQ-DATA-014 | Google Maps type | §3.3 |
| REQ-DATA-015 | Phone type | §3.3 |
| REQ-DATA-016 | JS reads JSON and generates UI | §3.4 |
| REQ-DATA-017 | Reusable render function using map iteration | §3.4 |
| REQ-DATA-019 | Add object => auto card | §3.4 |
| REQ-DATA-020 | Remove object => remove card | §3.4 |
| REQ-DATA-023 | JS handles data/render/interactions | §3.5 |
| REQ-DATA-024 | JSON stores client content/config | §3.5 |
| REQ-DATA-025 | Reusable for different clients by changing JSON/assets | §3.5 |
| REQ-DATA-026 | Missing optional links produce no empty cards | §3.6 |
| REQ-DATA-027 | Hidden links not rendered | §3.6 |
| REQ-DATA-028 | Validate required fields before rendering | §3.6 |
| REQ-DATA-029 | Handle invalid URLs safely | §3.6 |
| REQ-DATA-030 | JSON contains data only, not executable HTML/JS | §3.6 |
| REQ-ANIM-006 | Dynamic cards get same entrance animation automatically | §4 |
| REQ-PRES-002 | PRESS STORE demo content | §7 |
| REQ-PRES-004 | Name/theme colors from JSON | §7 |
| REQ-PRES-005 | Missing links omitted | §7 |
| REQ-PRES-006 | External links open new tab with noopener noreferrer | §7 |
| REQ-PRES-007 | URLs validated | §7 |
| REQ-ACC-003 | Business info configurable through JSON | §8 |
| REQ-ACC-004 | Links generated dynamically from JSON array | §8 |
| REQ-ACC-005 | Add/remove JSON object updates rendered cards | §8 |
| REQ-ACC-007 | All supported link types work correctly | §8 |
| REQ-ACC-008 | Missing/invalid data handled safely | §8 |

## 6. In Scope
- `data/business.json` و`data/links.json` schemas + sample demo data.
- `assets/js/main.js` bootstrap/fetch/orchestration.
- `assets/js/render.js` validation/normalization/render helpers.
- Theme injection, logo/name rendering.
- Link normalization for supported types and safe URL handling.

## 7. Out of Scope
- تصميم CSS الأساسي (F-001) إلا hooks المتفق عليها.
- Cloudflare deploy/docs (F-003).

## 8. User Flows

### Flow 1 — تحميل بيانات الصفحة
1. يبدأ `main.js` بعد تحميل DOM.
2. يجلب `business.json` و`links.json`.
3. يتحقق من البيانات.
4. يطبق اسم النشاط/الألوان/الشعار.
5. يولّد بطاقات الروابط بالترتيب.

Alternate flows:
- إذا فشل fetch: تظهر حالة خطأ في `#page-status`.
- إذا كان رابط غير صالح/مخفي: يتم تجاهله بدون بطاقة فارغة.

Exit states:
- Success: كل الروابط الصالحة ظاهرة وتعمل.
- Cancelled: None.
- Failure: رسالة خطأ عامة + عدم crash.

### Flow 2 — تعديل محتوى عميل
1. المحرر يعدل JSON.
2. يعيد تحميل الصفحة.
3. تظهر البيانات/البطاقات الجديدة تلقائياً.

## 9. Screens and States

| Screen/View | Route/Entry | Purpose | Elements | Loading | Empty | Error | Unauthorized |
|---|---|---|---|---|---|---|---|
| Main QR Page | `/index.html` | عرض بيانات العميل والروابط | name, tagline, logo, link cards | status/loading text | "No links" empty state | "Could not load page data" | N/A |

## 10. Business Rules
- `visible === false` => لا render.
- link type غير معروف => تجاهل مع warning.
- URL غير صالح => تجاهل.
- phone يُحوّل إلى `tel:` آمن.
- WhatsApp يُبنى/يُقبل بصيغة آمنة (wa.me أو رقم يُحوّل).
- External web links (`https/http`) تفتح في tab جديد مع `noopener noreferrer`.
- `tel:` يفتح بنفس السياق (بدون target فارغ غير ضروري).

## 11. Edge Cases
- JSON array فارغ.
- حقول ناقصة.
- روابط مكررة IDs.
- ألوان غير صالحة (fallback إلى defaults).
- HTML/JS داخل نصوص (تعامل كنص فقط).

## 12. Dependencies
- Depends on F-001 containers/CSS variables (`CTR-TF-001`, `CTR-TF-002`).

## 13. Assumptions and TODOs
- None.
