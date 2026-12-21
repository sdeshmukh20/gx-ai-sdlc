# Infrastructure Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v2
- Status: approved

## Topology and Ownership

Reuse the existing local Compose deployment: frontend, Gateway, account service, banking database and existing identity services. `gx-api-account` owns the banking schema and Liquibase migration for code, account and beneficiary integrity. No new infrastructure service is proposed. Do not access the Keycloak database from the account service. Compose configuration and secrets remain under the approved INFRA ownership and centralized runtime lifecycle.

## Service Ports

| Service | Container port | Host port | Exposure | Protocol | Approval/source |
| --- | --- | --- | --- | --- | --- |
| gx-bank-ui | 5173 | 5173 | Browser/host | HTTP | Host port is in approved local-runtime profile; container port is existing Compose baseline |
| gx-gateway | 8081 | 8081 | Browser/host | HTTP | Host port is in approved local-runtime profile; container port is existing Compose baseline |
| gx-api-account | 8080 | null | Internal application network | HTTP | No backend host port per approved local-runtime profile; container port is existing baseline |
| gx-identity-server | 8080 | 8180 | Browser/host | HTTP | Existing Compose mapping; reconcile with runtime authority before deployment |
| gx-mysql-keycloak | 3306 | 3307 | Host and internal network | MySQL/TCP | Existing Compose mapping; reconcile with runtime authority before deployment |
| gx-mysql-banking | 3306 | 3308 | Host and internal network | MySQL/TCP | Existing Compose mapping; reconcile with runtime authority before deployment |

Do not infer or add ports. Consult the local-runtime profile and exact version constraints for all runtime/image values.

## Migration and Operations

Before migration, take and verify a restorable backup, inspect data counts/orphans, then apply service-owned Liquibase changes in ordered, restart-safe changesets. Seed codes idempotently; backfill account references once; migrate beneficiary codes by their referenced account; enforce constraints only after consistency checks. If existing rows cannot be matched, stop for owner remediation. The owner's reported local deletion is unverified and does not imply other environments are empty. Do not delete rows or volumes, prune images, or bypass the centralized runtime process.

## Validation

Verify configuration rendering, health/startup ordering, service network isolation, migration backup/restore and rollback, row preservation, all relational constraints, and no secret leakage. Identity infrastructure remains unchanged; validate it as a dependency only. Existing observability capabilities remain in approved scope; no new component is proposed.
