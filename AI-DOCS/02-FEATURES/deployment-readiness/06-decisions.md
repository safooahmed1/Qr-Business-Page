# Decisions — Deployment Readiness

## DR-DEC-001 — Static root deploy (no build command)

- **Status:** `approved`
- **Date:** 2026-05-15
- **Decision:** نشر المشروع كملفات static مباشرة بدون build command.
- **Rationale:** PRD يمنع dependencies غير الضرورية والمشروع static.
- **Alternatives:** إضافة bundler؛ مرفوض.
- **Consequences:** Cloudflare Pages يستخدم الإعدادات الافتراضية للملفات الثابتة.
- **Affected contracts/tasks:** DR-003, deployment-rules.
