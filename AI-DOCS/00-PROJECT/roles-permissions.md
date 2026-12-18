# Roles and Permissions

## 1. Roles
| Role | Description | Provisioning | Authentication |
|---|---|---|---|
| Visitor | End user who scans QR and views/clicks links | Public access via URL | None |
| Content Editor (offline) | Person edits JSON/assets in repo before deploy | Repo access (GitHub) | GitHub auth outside app scope |
| Maintainer | Developer maintaining template/deploy config | Repo/Cloudflare access | GitHub/Cloudflare auth outside app scope |

## 2. Permission Keys
| Permission | Meaning | Owner Feature |
|---|---|---|
| None. | No in-app permission system exists (no backend/auth). | N/A |

## 3. Permission Matrix
| Permission | Visitor | Content Editor (offline) | Maintainer | Anonymous | Conditions |
|---|---|---|---|---|---|
| None. | N/A | N/A | N/A | N/A | No runtime permissions |

## 4. Enforcement Rules
- No application-level authentication/authorization.
- Access control is limited to GitHub/Cloudflare platform permissions (outside app runtime).
- The page must not expose admin/edit capabilities.

## 5. Data Visibility Rules
- All rendered business/link data is public by design.
- No private user data, no accounts, no analytics identifiers.

## 6. Escalation and Administrative Actions
- Content changes happen by editing repo files and deploying through approved branch flow.
- No in-app escalation paths.
