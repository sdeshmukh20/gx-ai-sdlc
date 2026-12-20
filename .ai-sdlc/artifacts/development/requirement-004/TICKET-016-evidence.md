# TICKET-016 Evidence

- Ticket: TICKET-016
- Requirement: requirement-004
- TDD: TDD-003
- Architecture: architecture-v1
- Repository: gx-infra
- Story branch: story/TICKET-016-bank-db
- Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Timestamp: 2026-12-20T11:12:33Z
- Status: DEV_DONE — implementation PR merged; deployment blocked by unresolved approved banking database secret values
- PR: https://github.com/sdeshmukh20/gx-infra/pull/5
- PR state: MERGED
- Story commit: f3346f82b40929486f4c8f5c86b95a554e0f1490
- Merge commit: a98cab7c0fed274f387d1b6721c2ebb535fa198d
- Merge timestamp: 2026-12-20T11:28:14Z
- Deployment command: `node scripts/local-docker-runtime.mjs start --service gx-mysql-banking`
- Deployment result: BLOCKED — MySQL exited during initialization because GX_BANKING_DB_USERNAME is unresolved and the local .env contains the template placeholder.
- Deployment health: unhealthy/stopped; container was not removed and no image/container prune or down occurred.
- Runtime redacted configuration hash: ef0f6a4006e6904b6f3e3569d04dc11ba5208e76735d59b689211323c6fea77d
- Process environment secret resolution: GX_BANKING_DB_ROOT_PASSWORD missing; GX_BANKING_DB_USERNAME missing; GX_BANKING_DB_PASSWORD missing

## Implementation

- Added separate `gx-mysql-banking` Compose service using MySQL `8.0.44`.
- Initialized schema `gx_banking` through `MYSQL_DATABASE`.
- Used container port `3306` only; no host `ports` mapping or host publication.
- Added independent `gx-mysql-banking-data` named volume.
- Bound banking service and `gx-api-account` to `gx-app-network`.
- Added banking database health check.
- Added `gx-api-account` `depends_on` on `gx-mysql-banking` with `condition: service_healthy`.
- Added `.env.example` names/placeholders for database URL, name, username, password, and root password external secret references.
- Preserved the separate Keycloak MySQL service and volume.
- No Docker/Compose override was required.

## Direct Validation

- Docker context: `colima`
- Docker Engine: `27.4.0`
- Docker CLI: `29.1.1`
- Docker Compose: `2.39.2`
- `docker compose -f docker-compose.yml config --format json` passed.
- Comprehensive Compose JSON validation passed.
- Verified banking and account services have no host port mappings.
- Verified banking and identity volumes are independent.
- Verified banking health dependency is `service_healthy`.
- Redacted effective configuration hash: `8c161716d2ae3e7f479edf1e47b6b8120d340b66504721cc3cb6612d87e694e7`

## Negative and Scope Checks

- No application image or container was built or started.
- No backend JPA/Liquibase/seed source was changed.
- No identity, Gateway, frontend, contract, or POC source was changed.
- No `.env` secret value was committed; `.env` remains ignored.
- No host publication was added for the banking database or `gx-api-account`.

## Working-Tree Scope

- `docker-compose.yml`
- `.env.example`
