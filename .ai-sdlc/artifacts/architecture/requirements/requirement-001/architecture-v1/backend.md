# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Provide a public REST/JSON message API for the home-page dashboard.

## Services

One lightweight backend service provides the public message endpoint. A separate microservice is not justified by the current requirement.

## REST API Boundaries

Public endpoint:

```text
GET /api/public/dashboard-message
```

Response:

```json
{
  "message": "Hello, this is GX Bank"
}
```

## Spring Cloud Gateway

Gateway routes browser requests to the public message endpoint. The route must allow anonymous access. Protected routes are not required by this requirement.

## Authentication and Authorization

No bearer token or OIDC login is required for the public message endpoint. The application does not need to invent user roles for anonymous access.

## Database Ownership

No database is required. If persistence is introduced later, it must belong exclusively to the owning service and never be accessed directly by another service or frontend.

## Cross-Service Communication

The frontend communicates through Spring Cloud Gateway. No direct cross-service database access is permitted.

## Testing Strategy

- JUnit unit tests for message mapping.
- Spring Test controller tests.
- Anonymous public route integration test.
- Gateway route integration test.

## Dependency Compatibility

- Java 21.0.8
- Spring Boot 3.5.x
- Spring Cloud 2025.0.1
- Spring Cloud Gateway
- Apache Maven 3.8.8
- Spring REST/JSON support

## Risks

- Public route configuration must not inherit a global bearer-token requirement.
- A static response should not introduce unnecessary persistence or admin infrastructure.

## Open Questions

None for architecture-v1.
