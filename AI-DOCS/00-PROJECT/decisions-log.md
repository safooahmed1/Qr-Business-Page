# Project Decisions Log

| Decision ID | Status | Date | Decision | Rationale | Affected Docs |
|---|---|---|---|---|---|
| D-001 | approved | 2026-05-15 | استخدام Vanilla JS + HTML/CSS/JSON فقط بدون build tooling | التزام مباشر بقيود PRD §1 | tech-stack, source-tree-blueprint, coding-rules |
| D-002 | approved | 2026-05-15 | اعتماد Cloudflare Pages كنشر static بدون backend | PRD §6 | deployment-rules, DR feature |
| D-003 | approved | 2026-05-15 | جعل F-002 مالكًا وحيدًا لملفات `data/*` ومنطق القراءة/التحقق/التوليد | منع تعارض الملكية وتمكين التوازي الآمن | source-tree-blueprint, contracts, workstreams |
| D-004 | approved | 2026-05-15 | عدم إنشاء ملفات تطبيق الآن؛ إنشاء AI-DOCS فقط | طلب المهمة/مهارة prd-to-ai-project | README, delivery docs |
| D-005 | proposed | 2026-05-15 | سياسة remote Git: manual (لا push/PR تلقائي) مع افتراض فرع إنتاج `main` ما لم يحدده المستخدم | PRD يحدد repo لكن لا يحدد سياسة remote/فرع إنتاج صراحة | branch-plan, assumptions-register |
