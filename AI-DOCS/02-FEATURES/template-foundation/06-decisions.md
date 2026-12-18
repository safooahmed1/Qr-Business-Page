# Decisions — Template Foundation

## TF-DEC-001 — Use CSS variables as theme contract

- **Status:** `approved`
- **Date:** 2026-05-15
- **Decision:** استخدام CSS custom properties (`--color-primary`, `--color-bg`, `--color-text`) كعقد حقن للثيم.
- **Rationale:** يسمح لـ F-002 بتطبيق ثيم JSON دون تعديل CSS.
- **Alternatives:** توليد CSS inline styles لكل عنصر؛ مرفوض لأنه أقل اتساقاً.
- **Consequences:** F-002 يعتمد على أسماء المتغيرات هذه.
- **Affected contracts/tasks:** CTR-TF-002, TF-003, DCR-004.
