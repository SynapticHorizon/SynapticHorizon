# Synaptic Recovery & Backup v1.0
Checkpoint: 2026-12-11. Staging only.
Code checkpoint: 1698d341c427eca2123471884e0a9dad83fcd409 (CodeQL passed).
This is a recovery runbook, not a database backup.

## Recovery
1. Stop deployments to Staging if an incident occurs. Do not change main or Development.
2. Preserve current commit and migration inventory. Review the diff against the checkpoint.
3. Revert defective code commits on Staging using normal revert commits; do not force-push. Verify CodeQL and Cloudflare deployment.
4. For database recovery, obtain an encrypted private schema export and, if authorized, a separate private data export. Never commit credentials, user data or dumps to this public repository.
5. Restore into an isolated authorized test database, not production. Verify migration prerequisites, RLS, grants, functions, triggers, indexes, auth settings and synthetic-user tests before switching any connection.
6. Confirm login, recovery, editorial approvals, project ownership, quota and version history. No article publication during testing.
7. Free-tier backup availability and restore capability must be verified before relying on them. A migration list alone cannot restore data.

## Verified migration inventory
- 20261209211414 studio_staging_private_projects
- 20261209211723 staging_auxiliary_schema_only
- 20261210201051 security_foundation_12_editorial_roles
- 20261210201112 security_foundation_12_studio_quota
- 20261210201128 security_foundation_12_editorial_identifiers
- 20261210201350 security_foundation_12_approval_audit
- 20261211231517 developer_studio_61_project_management
- 20261211232031 developer_studio_62_history_folders
- 20261211232401 studio_62_private_save
- 20261211232722 control_center_10
- 20261211233101 stabilization_studio_quota_delete
- 20261211234351 performance_11_query_indexes

## Outstanding
Independent code archive, private schema export, restore rehearsal, branch protection, and deployment confirmation. Do not claim backup completion until exports and restoration are verified.
