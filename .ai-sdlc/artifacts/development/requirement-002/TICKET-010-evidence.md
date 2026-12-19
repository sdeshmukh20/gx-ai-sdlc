# TICKET-010 Development Evidence

- Ticket: TICKET-010
- Requirement: requirement-002
- Architecture: architecture-v3
- TDD: TDD-003
- Repository: gx-identity-server
- Branch: story/TICKET-010-identity
- Epic branch: feature/TICKET-008-identity
- Lifecycle status: DEPLOYED
- Timestamp: 2026-12-19T05:23:23Z

## Implementation

- Custom Keycloak image built from `quay.io/keycloak/keycloak:26.0.5`.
- Tailwind theme dependency pinned to `3.4.17`; Node.js `20.11.1` and npm `10.2.4` verified.
- Source-controlled realm `gxbank` and public browser client `gxweb` with PKCE S256.
- Registration fields for username, email, password, and password confirmation are implemented.
- Duplicate-email rejection is enabled by `duplicateEmailsAllowed: false`.
- Registration continuation links back to the Keycloak login page.
- Login and logout FreeMarker templates use the compiled Tailwind theme.
- MySQL persistence is runtime-configured externally; no credentials or private keys are committed.
- Controlled startup import and JPA reconciliation are configured.
- Keycloak readiness health check is defined for `/health/ready` on port `9000`.

## Validation

- Docker context: `colima`
- Docker CLI: `29.1.1`
- Docker Engine: `27.4.0`
- Node: `20.11.1`
- npm: `10.2.4`
- Theme build: passed
- Configuration validation: passed
- Unit tests: 4 passed, 0 failed
- Custom image build: passed
- Image: `gx-identity-server:ticket-010`
- Image manifest: `sha256:72f2dae6fe5d5e31d84af8b736961d625f7368d1181e70817d116a`

## Test Evidence

- `npm run build`: passed
- `npm run validate`: passed
- `npm test`: 4 tests passed
- `docker build -t gx-identity-server:ticket-010 .`: passed
- Docker image was built only; no container or local runtime was started.

## Explicitly Deferred Scope

- Browser registration/login/logout and duplicate-email integration were not activated because runtime activation requires the separate deployment lifecycle and explicit owner deployment approval.
- MySQL restart/persistence verification was not executed without deployment activation; no destructive volume reset was performed.
- No frontend, Gateway, backend, or REST implementation changes were made.

## Secret and Scope Check

- No `.env` or credential value was committed.
- `.env.example` contains placeholder names only.
- Realm JSON contains no private key or browser/client secret.
- No GX REST/OpenAPI operation or reusable contract component was changed.

## PR Merge Record

- PR Number: 1
- Merge Commit: `0dd9d668b9cef229309e539eac2819037b3ebd48`
- Source Branch: `story/TICKET-010-identity`
- Base Epic Branch: `feature/TICKET-008-identity`
- Merge Timestamp: 2026-12-19T06:54:54Z
- PR URL: https://github.com/sdeshmukh20/gx-identity-server/pull/1
- PR Status: MERGED
- Deployment Status: DEPLOYED; containers are running and owner-confirmed runtime verification passed.

## Runtime Deployment Verification

- Owner confirmed: owner
- Owner confirmed at: 2026-12-19T07:04:40Z
- Runtime activation: true
- Custom image: gx-identity-server:ticket-010
- MySQL image: mysql:8.0.44
- MySQL host endpoint: localhost:3307
- Keycloak host endpoint: http://localhost:8180
- OIDC issuer: http://localhost:8180/realms/gxbank
- MySQL health: healthy
- Keycloak Docker health: healthy
- OIDC discovery: HTTP 200; issuer, authorization, and token endpoints resolved
- Browser login endpoint: HTTP 302
- Redacted/effective Compose configuration hash: b861797df7e3a3de5dc8b6de4f28be0ba99ac2886fa2786125b063ce8ab73a3a

## Epic-Branch Redeployment Record

- INFRA follow-up PR: https://github.com/sdeshmukh20/gx-infra/pull/3
- INFRA follow-up merge commit: 38618ed375051032a280d759baea92392f41845b
- Source Epic branch: feature/TICKET-008-identity
- Redeployment source: gx-infra Epic branch commit 38618ed375051032a280d759baea92392f41845b
- Redeployed custom image: gx-identity-server:ticket-010
- Redeployed MySQL image: mysql:8.0.44
- Docker Compose config-hash: b861797df7e3a3de5dc8b6de4f28be0ba99ac2886fa2786125b063ce8ab73a3
- MySQL health: healthy
- Keycloak Docker health: healthy
- OIDC issuer: http://localhost:8180/realms/gxbank
- Issuer discovery: HTTP 200
