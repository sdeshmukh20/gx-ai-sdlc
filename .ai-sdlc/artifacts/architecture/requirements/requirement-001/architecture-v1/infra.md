# Infrastructure Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Local Docker Compose deployment for the browser application, Spring Cloud Gateway, public message service, and optional infrastructure dependencies.

## Docker Compose Topology

- Frontend container serving the React/Vite build.
- Spring Cloud Gateway container.
- Backend message service container.
- Keycloak container for future protected workflows.
- Grafana container for metrics visualization.
- OpenTelemetry collector, if added through the approved observability design.

## Networks

Use one application network for frontend, Gateway, backend, Keycloak, and observability containers. Publish only the local frontend and Gateway ports to the host.

## Volumes

- Keycloak data
- Grafana data
- OpenTelemetry collector configuration
- No application database volume is required for requirement-001

## MySQL

No MySQL service is required for the static message. If a future requirement introduces persistence, the owning backend service receives a service-owned database and no other service receives direct access.

## Keycloak

Keycloak remains available for future protected APIs and users. The public dashboard message route must not require an OIDC login or bearer token.

## Observability

- OpenTelemetry trace and metric export.
- Micrometer metrics from Spring services.
- Grafana dashboards for local metrics and traces.

## Health and Startup

Docker Compose must define startup dependencies and health checks for frontend, Gateway, backend, and Keycloak. The public message must remain accessible after the local stack is healthy.

## Configuration and Secrets

Use local environment variables and a reproducible Keycloak realm configuration. No secrets should be committed to source files.

## Risks

- Publishing backend ports directly would bypass Gateway enforcement.
- An unnecessary database adds startup and maintenance cost.

## Open Questions

None for architecture-v1.
