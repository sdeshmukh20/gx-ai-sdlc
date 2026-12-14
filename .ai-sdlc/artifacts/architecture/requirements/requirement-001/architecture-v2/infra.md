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

- Approved runtime: Java 21.0.8.
- POC runtime override: Java 17.0.17 Zulu only for POC Docker validation.
- POC base `pocimg-base-java:17-jre-curl` is not approved for implementation.
- Java 21 container verification remains required before production or downstream implementation.

## Backend Host Exposure

- Default: backend port 8081 remains internal.
- Host port 8081 is permitted only for explicitly approved local debugging.
- Browser traffic uses Gateway port 8080 only.

## Networks

Use one application network for frontend, Gateway, and backend containers.

## Observability Halt

Micrometer and Grafana POC work is halted because Docker registry certificate verification prevents approved observability image startup.

Excluded until resolution:

- Micrometer architecture implementation
- Prometheus container
- Grafana container
- Tempo container
- OTLP collector container
- Grafana dashboards and datasources

Backend and Gateway health endpoints remain required and testable independently of observability.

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

- Java 21 container image/tag must be verified once registry certificate resolution permits.
