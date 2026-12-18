# Decisions — Dynamic Content Rendering

## DCR-DEC-001 — Canonical link type values

- **Status:** `approved`
- **Date:** 2026-05-15
- **Decision:** استخدام القيم lowercase: `website`, `whatsapp`, `instagram`, `instapay`, `google_maps`, `phone`.
- **Rationale:** تمنع اختلافات الكتابة وتسهل validation.
- **Alternatives:** قبول أي نص حر؛ مرفوض.
- **Consequences:** JSON samples وREADME يجب أن يستخدموا نفس القيم.
- **Affected contracts/tasks:** CTR-DCR-002, DCR-002, DCR-006, DR-003.

## DCR-DEC-002 — Render via DOM APIs

- **Status:** `approved`
- **Date:** 2026-05-15
- **Decision:** بناء العناصر عبر `createElement`/`textContent` وليس string HTML injection.
- **Rationale:** يقلل خطر تنفيذ محتوى JSON.
- **Alternatives:** template strings + innerHTML؛ مرفوض.
- **Consequences:** كود render أطول قليلاً لكنه أكثر أماناً.
- **Affected contracts/tasks:** DCR-003, DCR-005.
