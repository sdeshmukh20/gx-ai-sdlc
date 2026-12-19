# TICKET-009 INFRA Evidence

- Requirement: requirement-002
- Ticket: TICKET-009
- TDD: TDD-002
- Repository: gx-infra
- Epic branch: feature/TICKET-008-identity
- Story branch: story/TICKET-009-local-infra
- Status before evidence: IN_PROGRESS
- Docker context: colima
- Docker Engine: 27.4.0
- Docker CLI: 29.1.1
- Docker Compose: 2.39.2

## Compose Validation

- Command: `docker compose --env-file .env.example config --format json`
- Result: PASS
- Redacted/effective rendered configuration SHA-256: `99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc`
- Docker context and runtime versions matched the constraint catalog.

## Scope Assertions

- MySQL image: `mysql:8.0.44`
- MySQL container port: `3306`
- MySQL host publication: `3307:3306`
- Keycloak image: `quay.io/keycloak/keycloak:26.0.5`
- Keycloak container port: `8080`
- Keycloak host publication: `8180:8080`
- Network: `gx-app-network`
- Named volume: `gx-mysql-keycloak-data`
- Startup ordering: Keycloak depends on healthy MySQL
- Realm binding: `gxbank`
- Browser client binding: `gxweb`
- Browser issuer binding: `http://localhost:8180/realms/gxbank`
- Secret pattern check: PASS; source template contains placeholder external-secret references only

## Activation Boundary

- No container was started or restarted.
- No application image was built or activated.
- No identity realm, theme, PKCE, Gateway, backend, or REST implementation was changed.
- No `.env` or real credential value was committed.
- Runtime activation remains a separate owner-approved action.

## PR Merge Record

- PR: https://github.com/sdeshmukh20/gx-infra/pull/2
- PR number: 2
- Story merge commit: 7fcd86fe3ac47ccd8ad423c06ad41b9128127ab6
- Source branch: story/TICKET-009-local-infra
- Target Epic branch: feature/TICKET-008-identity
- Merge timestamp: 2026-12-18T20:37:28Z
- Lifecycle result: PR merged; deployment remains separate and TICKET-009 remains DEV_DONE until owner-confirmed deployment evidence is recorded.

## Owner Deployment Confirmation

- Deployment status: DEPLOYED
- Owner confirmed by: owner
- Owner confirmed at: 2026-12-18T20:47:02Z
- Deployment kind: binding-only infrastructure artifact availability
- Runtime activation: not performed
- Deployed/binding proof: `gx-infra` PR 2 merge commit 7fcd86fe3ac47ccd8ad423c06ad41b9128127ab6 is the retained merge; rendered Compose configuration is owner-confirmed available for binding-only infrastructure scope.
- Redacted/effective configuration SHA-256: `99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc`
- Health/activation verification: not applicable and explicitly excluded because this Ticket is binding-only; no container health claim is made.
- Cleanup/retention: no container start or application activation occurred; existing runtime state is unchanged.
- Epic branch: feature/TICKET-008-identity
- Story branch: story/TICKET-009-local-infra

## Follow-up Compose PR Merge

- PR: https://github.com/sdeshmukh20/gx-infra/pull/3
- PR number: 3
- Follow-up merge commit: 38618ed375051032a280d759baea92392f41845b
- Source branch: story/TICKET-009-local-infra
- Target Epic branch: feature/TICKET-008-identity
- Scope: custom Keycloak image, Bash health probe, and Compose runtime bindings
- Redeployment source: Epic branch feature/TICKET-008-identity at merge commit 38618ed375051032a280d759baea92392f41845b
