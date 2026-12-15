# TICKET-006 Evidence

- Status: DEV_DONE (full Compose stack built, started, and verified)
- Ticket: TICKET-006
- TDD: TDD-006
- Repository: gx-infra
- Story branch: story/TICKET-006-dash-stack
- Epic branch: feature/TICKET-001-dash

## Preflight

- Approved Docker context: colima
- Approved Docker Engine constraint: 27.4.0
- Pre-restart Docker evidence: Client=29.1.1 Server=27.4.0
- Approved Docker CLI: 29.1.1
- Approved Docker Compose: 2.39.2
- Observed Docker Compose: 2.39.2
- Observed network: gx-app-network exists (`f38e806e...`)
- Java base image: pocimg-base-java:17-jre-curl exists
- TICKET-002 status: DEPLOYED
- TICKET-003 status: DEPLOYED
- TICKET-004 status: DEPLOYED
- TICKET-005 status: DEPLOYED

## Implementation

- Existing untracked implementation files were preserved: docker-compose.yml, Dockerfile.bank-ui, and .env.example.
- Compose declares gx-bank-ui, gx-gateway, and gx-api-account.
- Backend has no published host port.
- Frontend publishes 5173; Gateway publishes 8081.
- Gateway upstream uses http://gx-api-account:8080.
- Frontend build argument uses VITE_GATEWAY_BASE_URL=http://127.0.0.1:8081.
- Health checks and health-based depends_on conditions are declared.

## Compose Validation

- `docker compose --env-file .env.example config` passed.
- Rendered configuration exposes only 5173 and 8081 and keeps gx-api-account internal.
- `docker compose --env-file .env.example build` started, but initially failed to pull node:20.11.1-bookworm-slim:
  `tls: failed to verify certificate: x509: certificate signed by unknown authority`.
- Registry certificate diagnosis identified the Hexaware TLS interception certificate chain.
- Docker Desktop was restarted to restore registry trust.
- Post-restart `docker pull node:20.11.1-bookworm-slim` passed and downloaded the exact approved Node image.
- Docker Desktop was found to use Engine 29.4.3 and was not the retained implementation context.
- The Colima Docker context was restored; it reports Engine 27.4.0, matching the constraint catalog.
- The Java base image `pocimg-base-java:17-jre-curl` is available in Colima.

## Constraint Restoration

- The Java image and approved Engine context were not deleted explicitly.
- The Colima Docker context retains the Java base image and application images.
- Docker Desktop was not used for the TICKET-006 build or verification.

## Running State

- TICKET-006 Compose containers are left running for deployment testing.
- Existing TICKET-004 Gateway container was stopped without deletion to release port 8081.
- No Docker images or containers were deleted.
- No commit, push, PR, merge, or deployment-status transition was performed.

## Lifecycle

- TICKET-006 is DEV_DONE.
- Deployment testing passed.
- Owner deployment confirmation and PR/merge gates remain separate.

## Successful Deployment Verification

- Docker context: `colima`
- Docker Engine: `27.4.0`
- Docker CLI: `29.1.1`
- Docker Compose: `2.39.2`
- Backend image: `gx-api-account:ticket-006-local`
- Gateway image: `gx-gateway:ticket-006-local`
- Frontend image: `gx-bank-ui:ticket-006-local`
- Backend container: healthy on internal port `8080`
- Gateway container: healthy on host port `8081`
- Frontend container: healthy on host port `5173`
- Backend host port: not published
- Gateway route: HTTP `200`
- Frontend: HTTP `200`
- Exact response: `{"dashboardMessage":"Hello, this is GX Bank"}`
- Request ID: `dashboard-infra-006` preserved in Gateway response
- Browser: rendered `Hello, this is GX Bank`

## Source Information

- Source commit: `a164f2a4ea9002ab332bf49d9559e8a9551a3406`
- PR: `#1`
- Epic merge commit: `fbdb4a34e60b3148f4fe23d78df6fae3b54a5bd4`
- Epic branch: `feature/TICKET-001-dash`
