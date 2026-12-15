# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Add one public REST/JSON operation that returns `Hello, this is GX Bank`. The operation is read-only, requires no bearer token, and does not use persistence or runtime configuration updates.

## Services

- `gx-lib-api-account`: publishes the OpenAPI contract and generated Java and TypeScript models.
- `gx-api-account`: implements the generated interface and returns the deployment-static message.
- `gx-gateway`: routes the public browser request and applies public security and CORS rules.

## REST API Boundaries

- Operation ID: `getDashboardMessage`
- Method: `GET`
- Path: `/api/public/dashboard-message`
- Response: `200 application/json`
- Public response schema: `DashboardMessage`
- Response property: `message`, set to `Hello, this is GX Bank`

Controllers implement only the generated interface and delegate to a service. The service returns the static message. HTTP and contract concerns remain outside the service implementation.

## Spring Cloud Gateway

Configure an explicit public route ID for `gx-api-account`. Route only `GET /api/public/dashboard-message` and preserve `OPTIONS` handling through Gateway-owned CORS. Do not publish the backend service port outside Compose. Generate or preserve `X-Request-ID` at the Gateway boundary and forward it downstream.

## Authentication and Authorization

The operation is public in every environment. It must be explicitly excluded from OIDC bearer-token enforcement. `/` and `/api/public/**` must not require login or Keycloak session state. Other account routes may remain protected by the approved bearer-security policy.

## Database Ownership

No MySQL database is required. The response is static and must not use an account or dashboard persistence store.

## Cross-Service Communication

The browser communicates only with `gx-gateway`. Gateway communicates with `gx-api-account` using the container service name. `gx-api-account` communicates with no other backend service and performs no cross-service database access.

## Testing Strategy

- Contract artifact validation and Java SDK generation.
- Controller and service unit tests for the exact response text.
- Public Spring Security/integration tests proving anonymous `GET` succeeds.
- Gateway route test proving public access and `X-Request-ID` propagation.
- 404 and upstream-unavailable behavior tests according to approved service guidelines.

## Dependency Compatibility

- Contract version: `com.gx:gx-lib-api-account:1.0.0`
- Compatibility: additive public operation for a new contract artifact.
- Backend and frontend must use the same generated operation and response schema.

## Risks

- An inherited security rule could turn the public operation into a protected route.
- Gateway CORS or route predicates could block the browser.
- Returning a configurable runtime value could violate static redeployment semantics.

## Open Questions

No unresolved requirement questions remain.
