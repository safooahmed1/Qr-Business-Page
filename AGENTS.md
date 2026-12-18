# Repository Agent Instructions

## 1. Mission and Source of Truth

- Treat `AI-DOCS/` as the implementation specification.
- Treat chat as task authorization and clarification, not as a replacement specification.
- Do not invent requirements or silently change documented contracts.
- Preserve user changes and unrelated worktree changes.

## 2. Instruction and Documentation Order

1. Read every applicable `AGENTS.md` from repository root to the working directory.
2. Read `AI-DOCS/00-PROJECT/project-overview.md` and `source-tree-blueprint.md`.
3. Read the requested feature folder.
4. Read only dependency contracts named by that feature.
5. Read the applicable workstream, branch, and verification records under `AI-DOCS/03-DELIVERY/`.

Do not read the entire documentation tree unless the task genuinely spans it.

## 3. User-Gated Task Loop

- Interpret the user's requested feature or workstream as the active scope.
- Select only the earliest `not-started` task whose dependencies are complete.
- If the user says `next`, continue with the next ready task in the same requested scope.
- Implement exactly one task per user authorization.
- After completing, verifying, documenting, and committing that task, report and stop.
- Never start the next task automatically.
- Do not move to another feature without explicit user direction.

## 4. Preflight

Before editing:

1. State the selected task ID and acceptance criteria.
2. Confirm its dependencies are complete.
3. Confirm the expected branch and current branch.
4. Inspect the working tree and preserve unrelated changes.
5. List owned and forbidden paths.
6. Identify the exact verification commands or procedures.

If the expected branch is missing, create it according to `branch-plan.md`. Do not create a remote repository.

## 5. Ownership and Scope

- Modify only paths owned by the selected task/workstream.
- Do not edit another feature's source paths, entities, APIs, screens, or contracts.
- Use documented interfaces to cross feature boundaries.
- If a shared contract must change, stop and request approval for the owner and consumer updates.
- If two branches would edit the same canonical file, do not proceed as parallel work; follow the integration plan.

## 6. Missing or Conflicting Requirements

- Stop for architecture, auth, permissions, database, money, security, compliance, or central business-rule ambiguity.
- For a small noncritical gap, add an `A-###` assumption at the affected location and in `assumptions-register.md`, then continue.
- Never present an assumption as a PRD requirement.

## 7. Implementation Rules

- Follow the approved tech stack, source-tree blueprint, foundation rules, and technical contracts.
- Do not add dependencies, change architecture, or replace an approved technology without a documented decision and user approval.
- Implement loading, empty, error, unauthorized, validation, and relevant edge states.
- Add or update tests required by the selected task.
- Do not expose credentials, secrets, production data, or sensitive values.

## 8. Mandatory Verification and Second Pass

After implementation:

1. Re-read the task and all linked acceptance criteria.
2. Review the complete diff for correctness, security, regressions, debug artifacts, and scope drift.
3. Run the focused tests for the task.
4. Run lint and typecheck when available.
5. Run broader tests or build when required by the verification matrix or when changing architecture, configuration, database, contracts, or integration behavior.
6. Perform documented smoke/manual checks when automation cannot cover the behavior.
7. Record exact observed evidence. Never claim a check ran when it did not.

If a required check fails, keep the task `in-progress` or `blocked`, report the evidence, and do not create a completion commit.

## 9. Documentation Update

For a passing task, update in the same change:

- feature backlog status, planned commit reference, and evidence;
- feature change log;
- decisions and assumptions when applicable;
- `AI-DOCS/03-DELIVERY/build-log.md`;
- verification matrix when evidence or commands changed.

Do not rewrite historical evidence.

## 10. Commit Policy

- Local completion commits are pre-authorized only for a user-requested task that passed its completion gate.
- Create one commit per completed task on its assigned branch.
- Include only task-owned code, tests, and documentation; never include unrelated user changes.
- Use `<type>(<TASK-ID>): <summary>` unless the PRD defines another convention.
- Record the task ID and planned commit subject in the backlog/change log before committing. Report the resulting hash after the commit. Do not create a follow-up commit solely to make a commit contain its own final hash.
- Do not commit incomplete work unless the user explicitly asks for a checkpoint.
- A local commit does not authorize push, pull request, merge, repository creation, deployment, or release.

## 11. Task Completion Report and Stop

After the commit, report:

```text
TASK <ID> COMPLETE
Branch: <branch>
Commit: <hash>
Verification: <checks and results>
Completed: <done>/<total>
Remaining: <count>
Next ready task: <ID or None>
Blockers: <None or details>
```

Then stop and wait for the user.

## 12. Feature Completion and Merge Gate

After the final task in the requested feature/workstream:

1. Run the full feature verification suite and cross-feature scenarios.
2. Confirm every task is `done` with evidence and a commit.
3. Confirm no required acceptance criterion remains unchecked.
4. Update the feature and delivery status to `merge-ready`.
5. Report `FEATURE <ID> COMPLETE — MERGE READY` and stop.

Merge only after an explicit user instruction. Use the target in `branch-plan.md`. If the target is ambiguous, ask. Resolve conflicts only inside owned scope; otherwise stop for the owning workstream. Run post-merge verification. Follow the PRD's remote policy for push/PR; when absent, default to local-only and ask before remote writes.

## 13. Prohibited Actions

- Do not start the next task automatically.
- Do not mark work complete without observed evidence.
- Do not bypass ownership or contract-change rules.
- Do not delete or overwrite user work to make a task pass.
- Do not push, open a PR, merge, deploy, or create remote resources without the required explicit authorization or documented remote policy.
