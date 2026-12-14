# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

`gx-api-account` provides the public REST/JSON dashboard message API.

## Runtime and Repositories

- Backend repository: `gx-api-account`
- Contract repository: `gx-lib-api-account`
- Approved Java: 21.0.8
- Spring Boot: 3.5.7
- Spring Cloud: 2025.0.1
- Maven: 3.8.8
- Backend port: 8081 internal; host exposure only for approved debugging

Java 17 POC usage is temporary and excluded from final implementation.

## API Contract

- Artifact: `com.gx:gx-lib-api-account:1.0.0`
- JAR resource: `openapi/gx-api-account.yaml`
- Java generator: OpenAPI Generator Maven Plugin 7.16.0
- API package: `com.gx.accountservice.api`
- Model package: `com.gx.accountservice.model`
- Controllers implement generated interfaces.
- Generated sources are build output and are not committed.

## REST API

```text
GET /api/public/dashboard-message
```

Success: HTTP 200, JSON `{"message":"Hello, this is GX Bank"}`, `Cache-Control: no-store`.

Unavailable: HTTP 503 with `{"error":"MESSAGE_SERVICE_UNAVAILABLE"}`.
Unknown route: HTTP 404.

## Gateway and CORS

- `gx-gateway` routes public requests to `gx-api-account`.
- Spring Cloud Gateway owns CORS.
- Backend controllers must not configure CORS.
- Public route requires no OIDC login or bearer token.

## Logging and Correlation

- Read or generate `X-Request-ID`.
- Add `request-id`, `user-id`, `trace-id`, and `span-id` to MDC.
- Return `X-Request-ID` in responses and forward it downstream.
- Public requests use `user-id=anonymous`.
- Never log tokens, secrets, authorization headers, cookies, or sensitive payloads.

## Testing

- JUnit 5 and Spring Test.
- Public route, health, CORS, 404, and 503 contract tests.
- `mvn test` before commit.

## Observability Status

Micrometer implementation is excluded until Docker registry certificate resolution and explicit architecture approval.
