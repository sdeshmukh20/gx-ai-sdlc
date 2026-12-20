# TICKET-019 Development Evidence

- Ticket: TICKET-019
- Requirement: requirement-004
- TDD: TDD-006
- Repository: gx-gateway
- Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Story branch: story/TICKET-019-banking-gateway
- Status: DEPLOYED

## Implementation

- Added protected routes for POST/GET `/api/accounts` and POST/GET `/api/beneficiaries` to `gx-api-account`.
- Preserved bearer forwarding, issuer/audience validation, CORS origins, OPTIONS preflight, and `X-Request-ID` propagation.
- Added sanitized `ER_401`, `ER_403`, `ER_404`, `ER_405`, and `ER_500` response behavior.

## Validation

- `mvn clean test package`: passed.
- Surefire: 7 tests, 0 failures, 0 errors, 0 skipped.
- JAR: `target/gx-gateway-1.0.0.jar`.
- No POC, frontend, backend business, identity, or infrastructure source was changed.

## Deployment Provenance

- PR: https://github.com/sdeshmukh20/gx-gateway/pull/5
- Merge commit: c2741c2069fed7aee08ebfd180104e46b1488b16
- Merged at: 2026-12-20T15:47:20Z
- Story commit: 16d6047
- JAR: target/gx-gateway-1.0.0.jar
- Deployed image: gx-gateway:ticket-019-local
- Deployed container: gx-gateway-ticket-019
- Health: healthy
- Redacted configuration hash: dd48df8166e15ea32578223df4a97b1b3362ac4ee0a7900012459039122167aa
- Cleanup/retention: container and image preserved; prune disabled; no ad-hoc process added
- Owner deployment confirmation: approved 2026-12-20T15:49:52Z

## Deployment Verification

- Public route `GET /api/public/dashboard-message`: HTTP 200
- Protected route `GET /api/accounts`: HTTP 401
