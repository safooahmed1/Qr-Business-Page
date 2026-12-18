# AI-DOCS Maintenance Instructions

## Scope

These rules apply to every file under `AI-DOCS/` and supplement the root `AGENTS.md`.

## Canonical Ownership

- Keep each fact in its owning document; reference it elsewhere.
- Keep requirement IDs, feature IDs, task IDs, contract IDs, permission keys, entity names, and branch names stable.
- Never redefine an API, entity, event, permission, or shared component in a consumer document.
- Never remove historical decisions, change-log entries, commits, or verification evidence; supersede or append instead.

## Status Integrity

- Planned documents are not evidence of implementation.
- Mark a task `done` only after passing verification and creating its completion commit.
- Mark a feature `merge-ready` only after all tasks and full feature verification pass.
- Mark a feature `complete` or `merged` only after the documented merge gate succeeds.
- Keep failures, skipped checks, limitations, and blockers visible.

## Change Procedure

1. Update the owner document first.
2. Update requirement and interface registries.
3. Update every named consumer in the same approved change.
4. Re-run the documentation validator.
5. Record the change and evidence.

## Language and Format

- Preserve English filenames, required headings, IDs, statuses, branch names, and code symbols.
- Write explanatory content in the PRD language.
- Keep required tables parseable and use `None.` instead of deleting non-applicable headings.
