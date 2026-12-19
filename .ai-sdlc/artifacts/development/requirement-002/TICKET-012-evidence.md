# TICKET-012 Development Evidence

- Ticket: TICKET-012
- TDD: TDD-005
- Requirement: requirement-002
- Architecture: architecture-v3
- Repository: gx-gateway
- Story branch: story/TICKET-012-gateway-policy
- Epic branch: feature/TICKET-008-identity
- Status: QA_DONE
- Timestamp: 2026-12-19T17:13:07Z

## Dependency Verification

- TICKET-010 status: DEPLOYED
- TICKET-011 status: QA_DONE/DEPLOYED; not a blocking dependency
- TICKET-012 blocking dependency satisfied from ticket-index.yaml

## Implementation

- Preserved public dashboard route behavior.
- Added Spring Security OAuth2 Resource Server support.
- Added configurable protected-path policy with no invented protected route signature.
- Configured issuer, JWK set, and public client audience context for gxbank/gxweb.
- Preserved CORS for localhost and prior 127.0.0.1 frontend origin.
- Forwarded and returned X-Request-ID; added sanitized 401/403 handlers.
- Added missing-bearer integration coverage and public/CORS/correlation tests.

## Build Evidence

- Maven: mvn clean test package
- Tests run: 5
- Failures: 0
- Errors: 0
- Skipped: 0
- JAR: target/gx-gateway-1.0.0.jar
- Dockerfile: repository root Dockerfile retained for post-merge image build

## Scope Boundary

- No GX REST/OpenAPI operation or shared component changed.
- No protected route signature was invented.
- No Docker startup or runtime activation occurred during IN_PROGRESS.

## Reopening Defect Remediation — DEF-TICKET-012-QA-001

- Reopened At: 2026-12-19T17:06:59Z
- Root cause: unavailable-upstream reactive route did not complete within the prior 5-second DefaultWebTestClient wait.
- Fix: configured Gateway connect timeout 1000ms and response timeout 1s; bounded WebTestClient at 2 seconds.
- Maven: mvn clean test package
- Tests run: 5
- Failures: 0
- Errors: 0
- Skipped: 0
- JAR: target/gx-gateway-1.0.0.jar
- Commit: 2bb5eeade16755cfcb8d45936921aacc8fdc452c
- Story PR: https://github.com/sdeshmukh20/gx-gateway/pull/4
- PR state: OPEN; merge blocked pending independent PR Reviewer approval/merge
- Scope: test determinism and HTTP timeout configuration only; no API or protected route signature change

## Repaired PR 4 Deployment — TICKET-012

- PR: 4, MERGED into `feature/TICKET-008-identity`
- Merge commit: `f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3`
- Merge timestamp: 2026-12-19T17:11:26Z
- Maven: `mvn clean test package` passed
- Tests: 5 run, 0 failures, 0 errors, 0 skipped
- JAR: `target/gx-gateway-1.0.0.jar`, 43822317 bytes
- Docker image: `gx-gateway:ticket-012-local`
- Docker image ID: `sha256:3ece179af44192fabcb70865721ee504675300b8523d0abd6b1f89562731eafa`
- Container: `gx-gateway-ticket-012`, running and healthy
- Host port: 8081
- Health: HTTP 200 `{"status":"UP"}` at `/actuator/health`
- CORS: `http://localhost:5173` returned 200 OPTIONS with GET,OPTIONS allowed methods
- Request ID: supplied `X-Request-ID` was preserved on public-route probe
- Owner deployment confirmation: approved by owner at 2026-12-19T17:13:07Z
- Lifecycle: DEV_DONE → DEPLOYED → QA → QA_DONE
- Defect DEF-TICKET-012-QA-001: CLOSED
- QA result: PASS
