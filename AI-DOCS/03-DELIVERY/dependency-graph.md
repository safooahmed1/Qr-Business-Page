# Dependency Graph

## 1. Feature Graph
```mermaid
flowchart LR
  F001[F-001 Template Foundation] --> F002[F-002 Dynamic Content Rendering]
  F001 --> F003[F-003 Deployment Readiness]
  F002 --> F003
```

## 2. Dependency Registry
| Consumer | Dependency | Contract/Reason | Required Before | Blocking |
|---|---|---|---|---|
| F-002 | F-001 | CTR-TF-001 DOM containers | DCR-001 | Yes |
| F-002 | F-001 | CTR-TF-002 theme/animation hooks | DCR-003,DCR-004 | Yes |
| F-003 | F-002 | CTR-DCR-001/002 JSON schema/types for README | DR-003 | Yes |
| F-003 | F-001,F-002 | full smoke checklist coverage | DR-002 | Yes |

## 3. Critical Path
F-001 (TF-001..TF-006) -> F-002 (DCR-001..DCR-006) -> F-003 (DR-001..DR-003).

## 4. Cycle Check
No cycles detected. Graph is a DAG.

## 5. Parallel-Safe Groups
| Group | Workstreams | Condition |
|---|---|---|
| G1 | WS-TF-01 only | foundation first |
| G2 | WS-DCR-01 only | depends on F-001 contracts |
| G3 | WS-DR-01 only | depends on F-001+F-002 |
| None. | No parallel workstreams | single-page static project with shared files; safe sequencing preferred |
