# TICKET-009 QA Report

## Ticket

- Requirement: requirement-002
- Ticket: TICKET-009
- TDD: TDD-002
- QA Specialist: INFRA_QA
- Lifecycle Status Before Rerun: QA
- Lifecycle Status After QA: QA_DONE

## Scope

- Binding-only `gx-infra` Compose topology and configuration validation.
- Docker context, Engine, CLI, Compose, network, volumes, health/startup bindings, and redacted configuration evidence.
- Application container startup and consumer activation remain outside this Ticket.

## Environment

- Docker context: `colima`
- Docker Engine: `27.4.0`
- Docker CLI: `29.1.1`
- Docker Compose: `2.39.2`
- Target repository: `gx-infra`
- Epic branch: `feature/TICKET-008-identity`
- Epic HEAD and origin: `91092b2360d6a4010e4417bc30d56730ffeb5de5`
- Follow-up merge commit: `38618ed375051032a280d759baea92392f41845b`
- Cleanup merge PR: 4, merge commit `91092b2360d6a4010e4417bc30d56730ffeb5de5`
- Existing runtime health: MySQL and Keycloak containers are healthy

## Test Summary

| Suite                                         | Executed | Passed | Failed | Blocked |
| --------------------------------------------- | -------: | -----: | -----: | ------: |
| Docker context/constraints                    |        1 |      1 |      0 |       0 |
| Repository provenance                         |        1 |      1 |      0 |       0 |
| Compose static validation with `.env`         |        1 |      1 |      0 |       0 |
| Compose static validation with `.env.example` |        1 |      1 |      0 |       0 |
| Network/topology/ports                        |        1 |      1 |      0 |       0 |
| Health/startup ordering                       |        1 |      1 |      0 |       0 |
| Secret/template validation                    |        1 |      1 |      0 |       0 |
| Activation/cleanup boundary                   |        1 |      1 |      0 |       0 |

## Unit and Integration Tests

- Unit tests: not applicable to infrastructure topology.
- The worktree is clean; `git status --short --branch` shows only `## feature/TICKET-008-identity...origin/feature/TICKET-008-identity`.
- `38618ed375051032a280d759baea92392f41845b` is an ancestor of Epic HEAD; `merge-base --is-ancestor` returned success.
- PR 4 is `MERGED` on `feature/TICKET-008-identity`; merge commit `91092b2360d6a4010e4417bc30d56730ffeb5de5` equals current Epic HEAD and is up to date with origin.
- `.env` is ignored by `.gitignore:1:.env`.
- Docker context and versions match constraints: Colima, Engine `27.4.0`, CLI `29.1.1`, Compose `2.39.2`.
- Compose validation with `.env` succeeded as JSON and parsed successfully.
- Compose validation with `.env.example` succeeded as JSON and parsed successfully.
- No container was started or restarted during this rerun.

## Approved Follow-up Compose Hashes

Hashes were produced from the exact current Epic source and Docker CLI `29.1.1`:

- `.env` effective rendered JSON SHA-256: `1b4657a8294ab718f46f62f1d186526139071b994fc0c3c6e8c3d30fd3eaa6b0`
- `.env.example` effective rendered JSON SHA-256: `aafd4d88c58be4b450d9136e359e509a23ccb3ed4338f12d48bba61dcdc246be`
- `.env` redacted/effective JSON canonical SHA-256: `c065eb96bfed7c19cac8b1ff9cdb71ceb40a20bd59647aa729877a2a991c5b1b`
- `.env.example` redacted/effective JSON canonical SHA-256: `1b20e4f7074741798f41d62862ead2c0695238db9e2d46cf92102b7034c2fa9b`
- Approved follow-up source/template hash: `aafd4d88c58be4b450d9136e359e509a23ccb3ed4338f12d48bba61dcdc246be`
- Prior pre-remediation `.env` and `.env.example` hashes are historical only: `6c2f15ae94835e589fb26c5993f0787cd1c66f14dbbe84745bd6d432d9780012` and `c95d4e0759052579052d5afbfdf7d4415318e8473081aebd03ef4714c3918ed4`.
- The mismatch is resolved from repository provenance and source remediation; the hash naturally differs from the older pre-follow-up evidence hash `99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc`. It is not treated as PASS solely because a hash differs.

## Contract Tests

- Not applicable; TICKET-009 and TDD-002 change no GX REST/OpenAPI operation or shared component.

## Local Deployment Validation

- `gx-mysql-keycloak` image: `mysql:8.0.44`; container port `3306`; host mapping `3307:3306`; dedicated network `gx-app-network`; named volume `gx-mysql-keycloak-data`; healthcheck `healthy`.
- `gx-identity-server` image: `gx-identity-server:ticket-010`; container port `8080`; host mapping `8180:8080`; dedicated network `gx-app-network`; healthcheck `healthy`.
- Keycloak dependency is configured with `service_healthy` for MySQL.
- Backend service host ports remain unpublished in rendered Compose; only approved browser-facing host ports are published.
- Docker containers were not started or restarted by this QA execution.
- Existing containers and images were preserved; no `down`, prune, remove, or image/container deletion was performed.

## Security and Correlation Validation

- `.env.example` contains placeholder or approved non-secret values only.
- Database credential placeholders are marked for external local secret/environment supply; no real secret values were written into evidence or the QA report.
- `.env` remains ignored and local runtime material; it was used only for rendering and was not copied or logged.
- No application business implementation, REST endpoint, realm/theme, PKCE flow, or bearer policy was added by TICKET-009 scope.

## Defects

| ID                    | Severity | Status   | Ticket     | Resolution                                                                                                                                                                                                            |
| --------------------- | -------- | -------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DEF-TICKET-009-QA-001 | Blocking | RESOLVED | TICKET-009 | Epic branch is clean and exactly up to date with origin, follow-up merge 38618ed is ancestor, cleanup merge PR 4 merge 91092b2 is HEAD, `.env` is ignored, and both Compose environment variants render successfully. |

## Blockers

- None.

## Result

- Status: PASS
- Final result: promote `QA → QA_DONE`.
- Ticket lifecycle: TICKET-009 is promoted to `QA_DONE`; no closure or release action is performed.
- Mismatched pre-remediation evidence is closed only after source and repository remediation was independently verified.
- Recorded by: INFRA_QA
- Recorded at: `2026-12-20T00:00:00Z`
