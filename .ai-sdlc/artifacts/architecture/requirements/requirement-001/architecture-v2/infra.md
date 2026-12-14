# Infrastructure Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

Local Docker Compose deployment for `gx-bank-ui`, `gx-gateway`, and `gx-api-account`.

## Repositories and Compose Services

- `gx-bank-ui`: Nginx frontend on host port 5173.
- `gx-gateway`: Gateway on host port 8080.
- `gx-api-account`: backend internally on port 8081.
- `gx-infra`: Docker Compose and local environment configuration.

## Runtime Constraint

- Read `.ai-sdlc/config/constraints.yaml` for the approved Java runtime and Java Docker base image.
- The approved values supersede POC-only historical versions and require no separate container-image verification.

## Backend Host Exposure

- Default: backend port 8081 remains internal.
- Host port 8081 is permitted only for explicitly approved local debugging.
- Browser traffic uses Gateway port 8080 only.

## Networks

Use one application network for frontend, Gateway, and backend containers.

## Observability Scope

Observability implementation is excluded by architecture-v2. POC verification evidence and the registry-certificate limitation are recorded in `.ai-sdlc/artifacts/poc/poc-findings.md`; no POC-only implementation is included in this architecture.

## Health and Startup

- Backend: `/actuator/health/liveness` and `/actuator/health/readiness`
- Gateway: `/actuator/health`
- Frontend: `/`
- Docker Compose defines health checks and startup dependencies.

## Configuration

- Use `.env.example`.
- Never commit secrets or private credentials.
- Use explicit image tags and no `latest` tag for approved infrastructure.

## Open Questions

- None.
