# TICKET-004 Docker Deployment Evidence

- Ticket: TICKET-004
- Repository: gx-gateway
- Status: DEPLOYED
- Image: `gx-gateway:ticket-004-local`
- Container: `gx-gateway-ticket-004`
- Network: `gx-app-network`
- Host port: `8081`
- Upstream: `http://host.docker.internal:8080`
- PR: `#1`
- Merge commit: `e80da3eac5e818abf9ddfe894152ec12a2149371`
- Timestamp: `2026-12-16T21:00:00Z`

## Verification

- Container state: running
- Docker health: healthy
- Health: `GET http://127.0.0.1:8081/actuator/health` → HTTP `200`, `{"status":"UP"}`
- Public route: `GET http://127.0.0.1:8081/api/public/dashboard-message` → HTTP `200`
- Exact response: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Request ID: `dashboard-gateway-004-qa`
- Response `X-Request-ID`: `dashboard-gateway-004-qa`
- CORS: `GET/OPTIONS` permitted for `http://localhost:5173`
- Negative `POST`: HTTP `404`
- Direct backend host port `8080`: not exposed

## Owner Confirmation

- Owner approved commit, push, PR merge, deployment, and `DEPLOYED` reconciliation.

## Docker Runtime Resolution

- Resolution status: resolved
- Resolution timestamp: `2026-12-16T20:10:06Z`
- Resolution record: DEF-TICKET-004-QA-001
- Owner-authorized redeployment restored the TICKET-004 image and container through the centralized controller with `--service gx-gateway`.
- Verified image: `gx-gateway:ticket-004-local`
- Verified container: `gx-gateway-ticket-004`
- Verified host port: `8081`
- Verified state: running and healthy
- No backend or other dependency container was newly started during this resolution or QA execution.
