# Acceptance Criteria — Dynamic Content Rendering

## 1. Completion Rule

The feature is not complete until every required criterion passes and has evidence.

## 2. Criteria

### AC-DCR-001 — Business data loads from JSON
- **Requirements:** `REQ-STACK-004,REQ-DATA-002,REQ-DATA-004,REQ-DATA-005,REQ-DATA-006,REQ-DATA-007,REQ-DATA-024,REQ-PRES-004,REQ-ACC-003`
- **Given:** `data/business.json` يحتوي اسم/ألوان/شعار
- **When:** تُفتح الصفحة عبر static server
- **Then:** الاسم والألوان والشعار تظهر من JSON دون تعديل HTML
- **Negative/edge behavior:** لون غير صالح لا يكسر الصفحة ويستخدم default
- **Evidence:** manual edit + reload + screenshot/DOM values
- [ ] Passed

### AC-DCR-002 — Links render dynamically from array
- **Requirements:** `REQ-DATA-001,REQ-DATA-008,REQ-DATA-016,REQ-DATA-017,REQ-DATA-018,REQ-DATA-019,REQ-DATA-020,REQ-DATA-023,REQ-DATA-025,REQ-ACC-004,REQ-ACC-005,REQ-ACC-006`
- **Given:** `data/links.json` يحتوي عنصرين
- **When:** تُفتح الصفحة ثم يُضاف عنصر ثالث ويُحذف عنصر
- **Then:** عدد البطاقات يطابق المصفوفة بعد reload دون تعديل HTML/منطق
- **Negative/edge behavior:** لا توجد بطاقات hardcoded
- **Evidence:** JSON edit demo + DOM count
- [ ] Passed

### AC-DCR-003 — Supported link types work
- **Requirements:** `REQ-DATA-010,REQ-DATA-011,REQ-DATA-012,REQ-DATA-013,REQ-DATA-014,REQ-DATA-015,REQ-ACC-007`
- **Given:** JSON يحتوي الأنواع الستة
- **When:** المستخدم يضغط كل بطاقة
- **Then:** كل نوع يفتح/يستخدم الهدف الصحيح (`https` pages, `wa.me`/whatsapp URL, `tel:`)
- **Negative/edge behavior:** نوع غير معروف لا يُعرض
- **Evidence:** manual click checks + href inspection
- [ ] Passed

### AC-DCR-004 — Validation and safe handling
- **Requirements:** `REQ-DATA-026,REQ-DATA-027,REQ-DATA-028,REQ-DATA-029,REQ-DATA-030,REQ-PRES-005,REQ-PRES-007,REQ-ACC-008,REQ-STACK-011`
- **Given:** JSON يحتوي عناصر مخفية/ناقصة/URL غير صالح/`javascript:` scheme
- **When:** تُفتح الصفحة
- **Then:** العناصر غير الصالحة أو المخفية لا تُعرض ولا توجد بطاقات فارغة ولا تنفيذ HTML/JS
- **Negative/edge behavior:** الصفحة تبقى تعمل وبقية الروابط الصالحة تظهر
- **Evidence:** test JSON fixture + console/DOM check
- [ ] Passed

### AC-DCR-005 — External link security and animation integration
- **Requirements:** `REQ-PRES-006,REQ-ANIM-002,REQ-ANIM-006,REQ-ACC-010`
- **Given:** روابط خارجية صالحة
- **When:** تُعرض الصفحة وتُفحص الروابط
- **Then:** الروابط الخارجية لها `target="_blank"` و`rel="noopener noreferrer"` والبطاقات تتلقى class/hook الحركة بالتتابع
- **Negative/edge behavior:** روابط `tel:` لا تفتح tab فارغ بلا داعٍ
- **Evidence:** DOM attribute inspection + load observation
- [ ] Passed

## 3. Cross-Feature Scenarios
- F-001 containers تستقبل بطاقات F-002 بدون تغيير عقد IDs.

## 4. Security and Permission Scenarios
- `javascript:alert(1)` في url يتم رفضه.
- نص يحتوي `<script>` يظهر كنص أو يُهمل حسب الحقل بدون تنفيذ.

## 5. Failure and Recovery Scenarios
- فقدان `links.json` يعرض رسالة خطأ آمنة في `#page-status`.

## 6. Accessibility and Responsive Scenarios
- البطاقات عناصر link/button semantics صحيحة وقابلة للوحة المفاتيح.

## 7. Feature Verification Commands

| Check | Command/Procedure | Required | Expected Result |
|---|---|---|---|
| Static serve | `python3 -m http.server 4173` | Yes | JSON fetch works |
| JSON validity | `python3 -m json.tool data/business.json && python3 -m json.tool data/links.json` | Yes | valid JSON |
| Link/security grep | `rg -n "innerHTML|javascript:" assets/js` | Yes | no unsafe patterns |
| Manual smoke | edit JSON add/remove/hide/invalid | Yes | cards update safely |
