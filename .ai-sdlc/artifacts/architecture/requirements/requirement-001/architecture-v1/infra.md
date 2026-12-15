# Infrastructure Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Deploy the five selected GX repositories for local execution: `gx-lib-api-account` as the contract build dependency, `gx-api-account`, `gx-gateway`, `gx-bank-ui`, and `gx-infra`. The infrastructure change is limited to routing, health startup, networking, persistence declaration, and observability needed to run the public dashboard flow.

## Docker Compose Topology

- `gx-bank-ui` is the browser entry point.
- `gx-gateway` is the browser-facing API entry point and routes public dashboard traffic to `gx-api-account`.
- `gx-api-account` remains on the internal application network.
- `gx-infra` declares health checks and startup ordering for the UI, Gateway, backend, identity, database, and observability components.
- Publish only frontend and Gateway host ports. Do not publish the backend service port directly.
- Build Java applications using `pocimg-base-java:17-jre-curl`.

The approved Docker constraint values are Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`, Java base image `pocimg-base-java:17-jre-curl`, and MySQL `8.0.44`.

## Networks

- Use one dedicated application network for container-to-container traffic.
- Route from the frontend and Gateway using Compose service names.
- Restrict direct backend exposure to the internal network.
- Isolate observability/exporter connections within the same Compose deployment unless an approved topology explicitly separates them.

## Volumes

- Use named volumes for persistent MySQL state.
- Do not add named volumes for the static dashboard message because there is no runtime update or persistence requirement.

## MySQL

- Deploy MySQL `8.0.44` if required by `gx-api-account` runtime topology.
- Requirement-001 introduces no account or dashboard persistence requirement, so no database table or cross-service database access is planned.
- Any service-owned database remains owned solely by `gx-api-account` and is not accessed by Gateway or frontend.

## Keycloak

- Deploy Keycloak `26.0.5` for future protected routes and existing identity infrastructure.
- The public dashboard route must not require an OIDC login in any environment.
- Future protected route configuration must use OIDC bearer validation, but must not alter public dashboard authentication behavior.

## Observability

- Include OpenTelemetry instrumentation and Micrometer metrics in the approved application scope.
- Grafana is available for local visibility; infrastructure must not add dashboards or persistence beyond the approved Compose scope without a separate architecture decision.
- Correlation fields and `X-Request-ID` must flow from browser through Gateway to backend.

## Health and Startup

- Define health checks for `gx-bank-ui`, `gx-gateway`, `gx-api-account`, MySQL, and Keycloak where each component supports a stable health endpoint.
- Gateway startup must not advertise readiness while `gx-api-account` is unavailable.
- Compose startup dependencies must wait for declared health, not only container process start.
- Frontend and Gateway host ports must be available only after their required dependencies are healthy.

## Configuration and Secrets

- Use `.env.example` for non-secret environment settings.
- Never commit `.env`, private keys, credentials, tokens, or database secrets.
- Configure Gateway and frontend URLs through environment variables.
- Use `VITE_GATEWAY_BASE_URL` for browser Gateway configuration.

## Risks

- Publishing backend ports or using host addresses instead of Compose service names weakens isolation.
- Starting services without health-based dependencies can produce temporary false 503 responses.
- Enabling observability exporters without stable endpoints can degrade startup or create noisy logs.

## Open Questions

- None.
