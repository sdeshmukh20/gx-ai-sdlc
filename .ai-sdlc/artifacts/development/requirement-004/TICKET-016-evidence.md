# TICKET-016 Evidence

- Ticket: TICKET-016
- Requirement: requirement-004
- TDD: TDD-003
- Architecture: architecture-v1
- Repository: gx-infra
- Story branch: story/TICKET-016-bank-db
- Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Deployment recorded at: 2026-12-20T12:07:14Z
- Status: DEPLOYED — local runtime evidence confirmed by owner
- PR: https://github.com/sdeshmukh20/gx-infra/pull/5
- PR state: MERGED
- Story commit: f3346f82b40929486f4c8f5c86b95a554e0f1490
- Merge commit: a98cab7c0fed274f387d1b6721c2ebb535fa198d
- Merge timestamp: 2026-12-20T11:28:14Z
- Deployment confirmation: approved by owner
- Deployment command: `node scripts/local-docker-runtime.mjs start --service gx-mysql-banking`
- Deployment result: running and healthy
- Container: `gx-mysql-banking-ticket-016`
- Image: `mysql:8.0.44`
- Container image ID: `sha256:0275a35e79c60caae68fac520602d9f6897feb9b0941a1471196b1a01760e581`
- Container ID: `bf165c91f99911d1f4bc8af91cba0b353c5c4b0bd8f18e4e5b3531f9a2d000000`
- Docker context: `colima`
- Schema: `gx_banking` exists
- Credentials: local `root/root` credentials verified inside the container
- Host port publication: none; MySQL exposes container port `3306` only on `gx-app-network`
- Compose fix: invalid `MYSQL_USER` and `MYSQL_PASSWORD` root variables were removed; the banking service uses `MYSQL_DATABASE=gx_banking` and `MYSQL_ROOT_PASSWORD=${GX_BANKING_DB_ROOT_PASSWORD}`
- Local `.env`: present locally and ignored by Git
- Runtime redacted configuration hash: dd48df8166e15ea32578223df4a97b1b3362ac4ee0a7900012459039122167aa
- Container health: healthy
- Cleanup: container and image preserved; no prune, down, container removal, or image removal

## Implementation

- Added separate `gx-mysql-banking` Compose service using MySQL `8.0.44`.
- Initialized schema `gx_banking` through `MYSQL_DATABASE`.
- Uses container port `3306` only; no host `ports` mapping or host publication.
- Added independent `gx-mysql-banking-data` named volume.
- Bound banking service and `gx-api-account` to `gx-app-network`.
- Added banking database health check.
- `.env` supplies local values outside Git and remains ignored.

## Runtime Verification

- Container state is `running`.
- Docker health is `healthy`.
- `mysql -uroot -proot` successfully selected `gx_banking` from `information_schema.SCHEMATA`.
- Docker inspect shows no `HostPort` binding for banking MySQL.
- Compose effective configuration contains no `MYSQL_USER` or `MYSQL_PASSWORD` variable entries.

## Negative and Scope Checks

- No application image or container was activated for TICKET-018.
- No backend JPA/Liquibase/seed source was changed by this deployment evidence update.
- No identity, Gateway, frontend, contract, or POC source was changed.
- No `.env` secret value was committed; `.env` remains ignored.

## Working-Tree Scope

- `docker-compose.yml`
- `.env.example`
