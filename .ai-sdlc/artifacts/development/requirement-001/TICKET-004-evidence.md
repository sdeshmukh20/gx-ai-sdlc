# TICKET-004 Implementation and Verification Evidence

- Ticket: TICKET-004
- Story branch: `story/TICKET-004-gateway-route`
- Epic branch: `feature/TICKET-001-dash`
- Status: `DEPLOYED`
- Timestamp: `2026-12-16T21:00:00Z`

## Implementation

- Spring Cloud Gateway project scaffolded in `gx-gateway`.
- Explicit route `gx-api-account-dashboard` maps anonymous `GET /api/public/dashboard-message` to configurable upstream `GATEWAY_UPSTREAM_URI`.
- Default upstream: `http://127.0.0.1:8080`; Compose override target: `http://gx-api-account:8080`.
- Gateway-owned CORS permits `http://localhost:5173` for `GET` and `OPTIONS`.
- `X-Request-ID` is preserved when supplied or generated, forwarded upstream, and returned downstream.
- Actuator health exposed at `/actuator/health`.
- Dockerfile uses `pocimg-base-java:17-jre-curl` and packages `target/gx-gateway-1.0.0.jar`.

## Constraint and Preflight Verification

- Java: Zulu `17.0.17`
- Maven: `3.8.8`
- Spring Boot: `3.5.7`
- Spring Cloud: `2025.0.1`
- Docker Engine: `27.4.0`
- Docker CLI: `29.1.1`
- TICKET-002: `DEPLOYED`
- TICKET-003: `DEPLOYED`
- Epic and Story branches exist locally and on origin.
- `gx-gateway` started clean on the Story branch.

## Maven Verification

- Command: `mvn clean test package`
- Result: PASS
- Tests: 4 run, 0 failures, 0 errors, 0 skipped
- Executable JAR: `target/gx-gateway-1.0.0.jar`

## Docker Verification

- Command: `docker build -t gx-gateway:ticket-004-local .`
- Result: PASS
- Base image: `pocimg-base-java:17-jre-curl`
- Image: `gx-gateway:ticket-004-local`

## Endpoint Verification

- Direct backend `GET /api/public/dashboard-message`: HTTP `200`
- Direct backend response: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Gateway `GET /api/public/dashboard-message`: HTTP `200`
- Gateway response: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Gateway health: HTTP `200`
- CORS preflight with approved origin: HTTP `200`
- Allowed origin: `http://localhost:5173`
- Allowed methods: `GET,OPTIONS`
- Preserved request ID: `dashboard-gateway-004`
- Upstream unavailable test: 5xx gateway failure test passed.
- Negative `POST` predicate test: `404` test passed.

## Source and Pull Request

- Source commit: `244ca7dd89dba50d5ff878b307218aa0e39a42e3`
- PR: `#1`
- Merge commit: `e80da3eac5e818abf9ddfe894152ec12a2149371`
- Epic branch: `feature/TICKET-001-dash`

## Deployment Verification

- Container: `gx-gateway-ticket-004`
- Image: `gx-gateway:ticket-004-local`
- Health: HTTP `200`, `{"status":"UP"}`
- Public route: HTTP `200`, exact dashboard response
- Request ID: `dashboard-gateway-004-deployed` preserved

## Cleanup

- Local Gateway JAR process stopped after verification.
- No commit, push, pull request, merge, or deployment status change was performed.
