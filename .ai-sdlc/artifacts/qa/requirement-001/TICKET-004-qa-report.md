# TICKET-004 QA Report

## Ticket

- Requirement: requirement-001
- Ticket: TICKET-004
- TDD: TDD-004
- QA Specialist: BE_QA (GATEWAY primary label)
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

Ticket-specific Gateway verification for:

- `GET /api/public/dashboard-message` public routing
- Exact JSON payload `{"dashboardMessage":"Hello, this is GX Bank"}`
- Gateway-owned CORS for `http://localhost:5173` and `GET`/`OPTIONS`
- `X-Request-ID` preservation and response forwarding
- Public anonymous access and negative `POST` predicate behavior
- Actuator health
- Docker container identity, image, health, host port, and direct backend host exposure
- Upstream unavailable behavior from the Maven test suite

## Environment

- Central Docker profile: `ticket-006`
- Docker context: `colima`
- Gateway Compose service: `gx-gateway`
- Gateway host: `http://127.0.0.1:8081`
- Constraints: Java `17.0.17`, Maven `3.8.8`, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Docker Engine `27.4.0`, Docker CLI `29.1.1`
- Runtime evidence source: `scripts/local-docker-runtime.mjs status --service gx-gateway`
- Deployment evidence: `.ai-sdlc/artifacts/development/requirement-001/TICKET-004-Docker-evidence.md`

## Test Summary

| Suite | Executed | Passed | Failed | Blocked |
| ----- | -------: | -----: | -----: | ------: |
| Maven tests | Yes | 4 | 0 | 0 |
| Docker runtime status | Yes | 1 | 0 | 0 |
| Gateway health | Yes | 1 | 0 | 0 |
| Public route and exact payload | Yes | 1 | 0 | 0 |
| Request-ID propagation | Yes | 1 | 0 | 0 |
| CORS preflight | Yes | 1 | 0 | 0 |
| Negative POST predicate | Yes | 1 | 0 | 0 |
| Direct backend host exposure check | Yes | 1 | 0 | 0 |

## Unit Tests

- Command: `mvn clean test`
- Result: PASS
- Tests: 4 run, 0 failures, 0 errors, 0 skipped
- Build: `BUILD SUCCESS`
- Existing test suite includes public security, route, CORS, correlation, and upstream unavailable coverage.

## Integration Tests

- Centralized Docker runtime status for `gx-gateway` passed.
- Container: `gx-gateway-ticket-004`
- Image: `gx-gateway:ticket-004-local`
- State: running
- Docker health: healthy
- Host port: `0.0.0.0:8081 -> 8081/tcp`
- Network: `gx-app-network`
- This exactly matches TICKET-004 deployment evidence and the owner-authorized redeployment.

## Contract Tests

- Not applicable as a separate contract suite; TICKET-004 acceptance was verified through the public Gateway operation.

## Playwright Tests

- Not applicable to this GATEWAY primary-label Story.

## Local Deployment Validation

- Health: `GET http://127.0.0.1:8081/actuator/health` → HTTP `200`, `{"status":"UP"}`
- Public route: `GET http://127.0.0.1:8081/api/public/dashboard-message` → HTTP `200`
- Exact payload: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Request ID sent: `dashboard-gateway-004-qa`
- Response `X-Request-ID`: `dashboard-gateway-004-qa`
- CORS preflight: HTTP `200`; `Access-Control-Allow-Origin: http://localhost:5173`; `Access-Control-Allow-Methods: GET,OPTIONS`
- Negative `POST`: HTTP `404` with no route match
- Direct backend host check: `127.0.0.1:8080` refused/was not exposed from the host
- Gateway Docker state: running and healthy

## Security Validation

- Public `GET` completed anonymously; no bearer token was supplied.
- The request ID was preserved and returned unchanged.
- The negative `POST` returned `404`, confirming method predicate behavior.
- Backend service port was not reachable directly on host port `8080`.

## Defects

| ID | Severity | Status | Resolution Timestamp | Ticket |
| --- | -------- | ------ | -------------------- | ------ |
| DEF-TICKET-004-QA-001 | Blocking | Resolved | 2026-12-16T20:10:06Z | TICKET-004 |

### DEF-TICKET-004-QA-001: Live runtime mismatch resolved

- Resolution: Owner-authorized redeployment restored `gx-gateway-ticket-004` with `gx-gateway:ticket-004-local` on host port `8081` through centralized `scripts/local-docker-runtime.mjs --service gx-gateway` behavior.
- Merge commit: `e80da3eac5e818abf9ddfe894152ec12a2149371`
- Resolution timestamp: `2026-12-16T20:10:06Z`
- Owner resolution: Redeployment evidence supplied by the owner was used; the live container and image now exactly match TICKET-004 deployment evidence.
- No backend or other dependency service was newly started by this QA execution.
- No source changes were made by this QA execution.

## Result

- Status: PASS
- Lifecycle: TICKET-004 moved `QA → QA_DONE` after complete Docker identity and endpoint evidence.
- Approved by: Owner-authorized redeployment resolution
- Timestamp: `2026-12-16T20:11:28Z`
