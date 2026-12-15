# Infrastructure Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Compose the `gx-bank-ui`, `gx-gateway`, and `gx-api-account` components locally. This requirement needs no database or message administration service.

## Docker Compose Topology

- Publish the frontend and Gateway host ports; keep backend ports internal.
- Use explicit Compose service names: `gx-bank-ui`, `gx-gateway`, and `gx-api-account`.
- Route browser traffic to `gx-gateway`.
- Route Gateway traffic to `gx-api-account` over the application network.

## Networks

Use one dedicated application network. Gateway and backend remain internal to Compose. No direct host access to `gx-api-account` is required.

## Volumes

No named application volume is required for the static message.

## MySQL

Not provisioned. `gx-api-account` owns no database for this requirement.

## Keycloak

Keycloak is not required to load `/` or call the public dashboard operation. Protected routes may continue to use the existing Keycloak architecture, but public security must be explicitly exempted.

## Observability

Retain approved OpenTelemetry and Micrometer capabilities when implemented. Grafana may remain available as the approved observability visualization component. Architecture scope does not require a new database or observability workflow for this message. Correlation must preserve `X-Request-ID` across browser, Gateway, and backend.

## Health and Startup

- Define health checks for frontend serving, Gateway, and backend.
- Start `gx-api-account` before Gateway traffic is accepted, or configure Gateway startup after backend health.
- Start `gx-bank-ui` after it can resolve `gx-gateway`.
- Publish only frontend and Gateway host endpoints.

## Configuration and Secrets

- Commit environment examples for frontend and Gateway origins.
- Never commit `.env` values or credentials.
- The message itself is static and not a secret.
- No runtime secret or dynamic update mechanism is required.

## Risks

- Compose startup order can make initial Gateway health fail.
- Publishing backend ports would unnecessarily expand the attack surface.
- Incorrect frontend Gateway URL can bypass the public route policy.

## Open Questions

No unresolved requirement questions remain.
