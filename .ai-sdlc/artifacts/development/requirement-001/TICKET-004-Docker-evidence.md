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
- Health: `GET http://127.0.0.1:8081/actuator/health` → HTTP `200`, `{"status":"UP"}`
- Public route: `GET http://127.0.0.1:8081/api/public/dashboard-message` → HTTP `200`
- Exact response: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Request ID: `dashboard-gateway-004-deployed`
- Response `X-Request-ID`: preserved

## Owner Confirmation

- Owner approved commit, push, PR merge, deployment, and `DEPLOYED` reconciliation.
