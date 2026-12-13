# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

The `gx-account-service` Spring Boot service provides a public REST/JSON message API for the home-page dashboard.

## Repository and Maven Identity

- Repository: `gx-account-service`
- Maven artifact: `gx-account-service`
- Group ID: `com.gx`
- Java package: `com.gx.accountservice`
- Internal port: 8081

## Services

One lightweight backend service provides the public message endpoint. No additional microservice is justified by the current requirement.

## REST API Boundaries

Public endpoint:

```text
GET /api/public/dashboard-message
```

Success response:

```json
{
  "message": "Hello, this is GX Bank"
}
```

- HTTP 200
- `Content-Type: application/json`
- `Cache-Control: no-store`

Unavailable service response:

```json
{
  "error": "MESSAGE_SERVICE_UNAVAILABLE"
}
```

- HTTP 503
- Unknown route: HTTP 404

## Message Source

Store the text in backend `application.yml` as static configuration. The value changes only when the application is rebuilt and redeployed.

## Spring Cloud Gateway

`gx-gateway` routes browser requests to `gx-account-service`. The public route must allow anonymous access. Unknown routes return 404; backend availability failures return 503.

## CORS

Allow the public API methods `GET` and `OPTIONS` only for environment-specific approved frontend origins, including `http://localhost:5173` locally. Do not add wildcard origins.

## Authentication and Authorization

No bearer token or OIDC login is required for the public message endpoint. Keycloak is deferred, and no application roles are needed for this route.

## Database Ownership

No database is required. If persistence is introduced later, it belongs exclusively to the owning service and is not directly accessed by another service or frontend.

## Cross-Service Communication

The frontend communicates through `gx-gateway`. No direct cross-service database access is permitted.

## Testing Strategy

- JUnit unit tests for message mapping.
- Spring Test controller tests.
- Anonymous public route integration test.
- Gateway route integration test.
- CORS and 503/404 contract tests.
- Maven command: `mvn test`

## Dependency Compatibility

- Java 21.0.8
- Spring Boot 3.5.x
- Spring Cloud 2025.0.1
- Spring Cloud Gateway
- Apache Maven 3.8.8
- Spring REST/JSON support

## Risks

- Public route configuration must not inherit a global bearer-token requirement.
- CORS must remain restricted to approved origins.
- Static configuration must not be silently replaced by a client-side fallback.

## Open Questions

None for architecture-v1.
