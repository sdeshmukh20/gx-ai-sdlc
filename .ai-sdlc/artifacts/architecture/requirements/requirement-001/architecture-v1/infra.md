# Infrastructure Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Local Docker Compose deployment managed in the `gx-infra` repository for `gx-bank-ui`, `gx-gateway`, `gx-api-account`, and local observability.

## Repository and Compose Topology

- Frontend repository: `gx-bank-ui`, served by Nginx on host port 5173.
- Gateway repository: `gx-gateway`, exposed on host port 8080.
- Backend API repository: `gx-api-account`, internally exposed on port 8081.
- API contract repository: `gx-lib-api-account`, published as a Maven JAR dependency.
- Infrastructure repository: `gx-infra`.

Compose service names:

- `gx-bank-ui`
- `gx-gateway`
- `gx-api-account`
- `otel-collector`
- `prometheus`
- `tempo`
- `grafana`

Backend and observability ports are not published to the host unless explicitly required for debugging.

## Networks

Use one application network for frontend, Gateway, backend, and observability containers. Publish only frontend and Gateway host ports.

## Volumes

- Prometheus data
- Tempo data
- Grafana data
- No application database volume

## MySQL

MySQL is not provisioned for requirement-001. A future service-owned persistence requirement must add a database only to the owning service topology.

## Keycloak

Keycloak is deferred for requirement-001. The public dashboard route is anonymous and does not require an OIDC login or bearer token.

## Observability

- Spring Boot and Gateway Micrometer metrics.
- OpenTelemetry OTLP/HTTP exporter on port 4318.
- `otel-collector` receives telemetry.
- Prometheus stores metrics.
- Tempo stores traces.
- Grafana provides dashboards and datasource configuration.

## Health and Startup

- Backend liveness: `/actuator/health/liveness`
- Backend readiness: `/actuator/health/readiness`
- Gateway health: `/actuator/health`
- Frontend readiness: `/`
- Docker Compose health checks and startup dependencies must prevent routing traffic to an unhealthy service.

## Configuration and Secrets

Use `gx-infra/.env.example` plus Docker Compose variable substitution. Required variables include frontend Gateway URL, OTLP endpoint, Prometheus settings, Tempo settings, and Grafana settings. No secrets are committed to Git.

## Caching

The public message response uses `Cache-Control: no-store`.

## Risks

- Publishing backend ports directly would bypass Gateway enforcement.
- Grafana, Prometheus, Tempo, and OTLP collector configuration must use explicit reproducible container versions.

## Open Questions

None for architecture-v1.

## Maven and Contract Repository Integration

The local infrastructure plan must support GitHub Packages access for:

- Publishing `com.gx:gx-lib-api-account:1.0.0`.
- Resolving the exact contract artifact in `gx-api-account` Maven builds.
- Resolving the exact contract artifact in `gx-bank-ui` build workflows.

CI and build environments must use repository credentials from environment variables or the build platform secret store. Maven credentials must not be committed to repositories or Docker images.

The infrastructure repository must document local Maven settings needed to resolve GitHub Packages. Frontend, backend, and contract builds must use the same approved contract version for a release.
