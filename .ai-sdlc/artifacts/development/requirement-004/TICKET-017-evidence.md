# TICKET-017 Development and Deployment Evidence

- Requirement: requirement-004
- Architecture: architecture-v1
- TDD: TDD-004
- Ticket: TICKET-017
- Specialist: IDENTITY
- Repository: gx-identity-server
- Story branch: story/TICKET-017-identity-banking-bootstrap
- Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Deployment recorded at: 2026-12-20T12:07:14Z
- Status: DEPLOYED — Epic merge and local runtime evidence confirmed by owner
- Commit: f7ba7cce0ba0c8c6bdba4bf20631b06348f9358f
- Evidence commit: ac61d44c9f9bf237f1777dd91ee3131b7a5e4507
- Pull request: #4 — MERGED
- Merge commit: 4016af9c1b57fe694e8aaa98fbd981ce39494861
- Merge timestamp: 2026-12-20T11:55:05Z
- Deployment image: `gx-identity-server:ticket-017`
- Deployment container: `gx-identity-server-ticket-017`
- Docker health: healthy
- Host issuer: `http://localhost:8180/realms/gxbank`
- Discovery: HTTP 200 and discovered issuer `http://localhost:8180/realms/gxbank`
- Docker context: `colima`
- Deployment confirmation: approved by owner
- Cleanup: container and image preserved; no prune, down, container removal, or image removal

## PR and Merge Provenance

- Pull request: https://github.com/sdeshmukh20/gx-identity-server/pull/4
- Source branch: `story/TICKET-017-identity-banking-bootstrap`
- Base branch: `feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries`
- Merge commit: `4016af9c1b57fe694e8aaa98fbd981ce39494861`
- Merge timestamp: `2026-12-20T11:55:05Z`
- Mergeability: `MERGEABLE` before merge; final PR state `MERGED`
- Reviewer action: comment added; no approval action attempted or recorded.
- Epic identity merge commit is contained in the deployed runtime source history.

## Implementation

- Preserved realm `gxbank`, public client `gxweb`, Authorization Code Flow, PKCE S256, registration, duplicate-email rejection, login/logout theme, and existing redirect baseline.
- Added exactly two realm roles: `ADMIN` and `CUSTOMER`; both are non-composite realm roles.
- Added one synthetic `ADMIN` identity and three synthetic `CUSTOMER` identities.
- Added stable Keycloak subject UUIDs and unique source-controlled `bankingKey` attributes for backend reconciliation.
- Added an `gxweb` realm-role protocol mapper emitting `realm_access.roles` in access tokens.

## Runtime Verification

- Container state: running.
- Container health: healthy.
- Image: `gx-identity-server:ticket-017`.
- Host port: `8180` published to container port `8080`.
- Discovery endpoint: `/realms/gxbank/.well-known/openid-configuration` returned HTTP 200.
- Discovery issuer: `http://localhost:8180/realms/gxbank`.

## Stable Reconciliation Data

| Identity             | Subject ID                             | Banking Key       | Role       |
| -------------------- | -------------------------------------- | ----------------- | ---------- |
| synthetic-admin      | `4a9a0de0-8c9d-4d5d-9a8a-000000000001` | `GX-ADMIN-001`    | `ADMIN`    |
| synthetic-customer-1 | `4a9a0de0-8c9d-4d5d-9a8a-000000000101` | `GX-CUSTOMER-001` | `CUSTOMER` |
| synthetic-customer-2 | `4a9a0de0-8c9d-4d5d-9a8a-000000000102` | `GX-CUSTOMER-002` | `CUSTOMER` |
| synthetic-customer-3 | `4a9a0de0-8c9d-4d5d-9a8a-000000000103` | `GX-CUSTOMER-003` | `CUSTOMER` |

## Exact Toolchain Evidence

- Node.js: `20.11.1`
- npm: `10.2.4`
- Tailwind CSS: `3.4.17`
- Keycloak image constraint: `26.0.5`
- MySQL constraint: `8.0.44`

## Build and Test Evidence

- `npm ci --ignore-scripts`: passed.
- `npm run build`: passed.
- `npm test`: passed; 9 tests, 0 failures.
- `npm run validate`: passed; `Identity configuration validation passed`.

## Negative and Scope Checks

- No passwords, private keys, client secrets, bearer tokens, or real personal data are in source control.
- No banking JPA, Liquibase, schema, REST API, account, beneficiary, Gateway, frontend, contract, POC, or infrastructure source was changed by TICKET-017.

## Working-Tree Scope

- `realm/gxbank-realm.json`
- `scripts/validate-config.mjs`
- `test/config.test.mjs`
