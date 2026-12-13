# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

The `gx-api-account` Spring Boot service provides a public REST/JSON message API for the home-page dashboard. Its contract is owned by `gx-lib-api-account`.

## Repository and Maven Identity

- Backend repository: `gx-api-account`
- Backend Maven artifact: `gx-api-account`
- Contract repository: `gx-lib-api-account`
- Contract Maven artifact: `gx-lib-api-account`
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

`gx-gateway` routes browser requests to `gx-api-account`. The public route must allow anonymous access. Unknown routes return 404; backend availability failures return 503.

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

## API Contract Library

`gx-lib-api-account` is a Maven library with a standardized structure:

- OpenAPI specification under a dedicated specification source directory.
- Maven build packages the specification and related contract resources into a JAR.
- Published Maven artifact: `com.gx:gx-lib-api-account:<version>`.
- Artifact versions follow semantic versioning and are immutable once released.
- This JAR is the shared source of truth for backend generation and frontend SDK generation.

## API Contract Library Structure

`gx-lib-api-account` uses a standardized Maven structure:

- `pom.xml` packages the contract resources and publishes the versioned JAR.
- `src/main/resources/openapi/` contains the primary OpenAPI YAML or JSON specification.
- `src/main/resources/openapi/examples/` contains optional examples where required.
- `src/test/resources/` contains contract validation fixtures.
- `README.md` documents the artifact coordinates and consumed specification version.

The JAR resource path must identify the OpenAPI specification consistently. The Maven build validates, packages, and publishes the contract JAR. Backend and frontend builds consume the same released artifact version.

## Backend API Generation

`gx-api-account` depends on `gx-lib-api-account`.

During the Maven build:

1. Extract the OpenAPI specification from the contract dependency JAR.
2. Configure the OpenAPI Generator Maven plugin.
3. Generate Java API interfaces and DTOs.
4. Compile REST controllers that implement the generated interfaces.
5. Generate no handwritten duplicate DTO or API interface for this contract.

## API Contract Dependency

`gx-api-account` depends exactly on:

```xml
<dependency>
  <groupId>com.gx</groupId>
  <artifactId>gx-lib-api-account</artifactId>
  <version>1.0.0</version>
</dependency>
```

The build uses Maven Dependency Plugin extraction for `openapi/gx-api-account.yaml`, then uses `org.openapitools:openapi-generator-maven-plugin`.

Generated packages:

- API interfaces: `com.gx.accountservice.api`
- Models and DTOs: `com.gx.accountservice.model`

REST controllers implement only the generated API interfaces. Generated files must not be manually edited.

## API Contract Boundaries

The OpenAPI specification defines paths, operations, HTTP statuses, headers, security, and schemas. Generated interfaces and DTOs must match the specification exactly.
