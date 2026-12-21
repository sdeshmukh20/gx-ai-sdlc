---
name: backend-guidelines
description: "Apply approved GX REST service development guidelines. Use for gx-api-* repositories, Spring REST structure, generated OpenAPI code, testing, correlation, and logging."
user-invocable: false
disable-model-invocation: false
---

# REST Service Developer Guidelines

Applies to `gx-api-*` repositories.

## Project Structure

```text
src/main/java/com/gx/<service>/
├── Application.java
├── config/
├── controller/
├── service/
├── repository/
├── model/
├── exception/
└── security/

target/generated-sources/openapi/
```

Generated OpenAPI API interfaces and DTOs remain under `target/generated-sources/openapi/` and must not be committed.

## Package Rules

- `config`: Spring beans, properties, CORS, tracing, and client configuration.
- `controller`: Generated-interface implementations only; no business logic.
- `service`: Application use cases and business rules.
- `repository`: Spring Data persistence access only.
- `model`: Handwritten domain entities or mapped models only when persistence or internal mapping requires them.
- `exception`: Global exception handling and API error mapping.
- `security`: OIDC bearer authentication and authorization configuration.

## API and Controller Rules

- Controllers implement generated interfaces from `gx-lib-api-*`.
- Do not manually duplicate generated API interfaces or DTO types.
- Use REST/JSON only.
- Do not render HTML, Thymeleaf templates, server-side views, or UI components.
- Use OpenAPI-defined HTTP status codes and response schemas.
- Public routes must be explicitly documented and must not inherit protected security rules accidentally.
- Add CORS only in Spring Cloud Gateway, not in backend services.

## Service Rules

- Controller methods delegate immediately to a service interface or class.
- Keep HTTP concerns out of service classes.
- Use constructor injection.
- Use immutable configuration properties where practical.
- No cross-service database access.

## Spring Method Authorization

- Enable Spring Security method authorization with `@EnableMethodSecurity` for services with protected operations.
- Declare the roles required by the approved API and business rules at each protected service entry point using `@PreAuthorize`, for example `hasRole('ADMIN')`, `hasRole('CUSTOMER')`, or `hasAnyRole('ADMIN', 'CUSTOMER')`. Do not replace these role checks with imperative helpers such as `requireAdmin()` in business methods.
- Configure and verify the JWT-to-authority mapping consistently: `hasRole('ADMIN')` and `hasRole('CUSTOMER')` require the corresponding `ROLE_ADMIN` and `ROLE_CUSTOMER` authorities. Preserve the approved role source, issuer, and audience requirements; do not broaden access to other token roles.
- Keep authentication and request-level security in place as defense in depth. Explicitly document and test public operations instead of giving them a role requirement.
- Keep resource ownership, tenant isolation, and other domain-specific authorization checks in the appropriate business or authorization logic; a role alone must not grant access to another user's resources.
- Apply annotations to Spring-managed methods invoked through a security proxy. Avoid self-invocation or other paths that bypass method interception, and do not rely on annotations on objects created outside Spring.
- Add security tests that exercise the proxied service or real request chain for allowed and forbidden roles, unauthenticated access, and cross-user access where relevant. Verify that denied operations have no business side effects.

## Repository Rules

- Repositories handle one service-owned database only.
- Do not expose entities directly to controllers.
- Map entities to generated or internal DTOs at the service boundary.

## Testing

- JUnit 5 unit tests.
- Spring Test controller tests.
- Spring Boot integration tests.
- Test generated API contract compliance.
- Test public route behavior, 404, 503, CORS, and health endpoints.

## Coding Style

- Java naming: PascalCase for classes, camelCase for methods/fields.
- Package names use lowercase reverse-domain structure.
- Constructor injection over field injection.
- Keep methods small and descriptive.
- Use `Optional` or explicit domain results rather than ambiguous null behavior.
- Log correlation IDs and operational context without secrets or personal data.
- Apply the following formatting rules to handwritten Java source and tests; do not manually reformat generated sources:
	- Use UTF-8, LF line endings, a final newline, and no trailing whitespace.
	- Indent blocks with four spaces and continuation lines with eight spaces; do not use tabs.
	- Use a 120-character line limit and wrap long parameters, expressions, and chained calls consistently.
	- Place opening braces on the same line as the declaration or control statement and closing braces on their own line. Use braces for control-statement bodies.
	- Use one import per line and no wildcard imports; group ordinary imports separately from static imports and sort each group consistently.
	- Put spaces around binary operators and after commas; do not put spaces just inside parentheses.
- Developers format changed handwritten Java before submitting a PR. Reviewers check the diff against these rules and request changes for violations. Existing untouched files need not be reformatted.
- Do not add a formatter, plugin, dependency, or version without the applicable constraint validation and approval; the rules above apply even when no automated formatter is configured.

## Build Rules

- Read runtime, framework, Maven, database, and identity values from `.ai-sdlc/config/constraints.yaml`.
- Pin exact contract artifact versions.
- Use OpenAPI Generator Maven plugin to generate API interfaces and DTOs.
- Commit controllers and handwritten source only; not generated API sources.

## Logging and Correlation

### Correlation Fields

Every HTTP request must carry:

- `request-id`: generate a UUID if `X-Request-ID` is absent.
- `user-id`: authenticated subject ID, otherwise `anonymous`.
- `trace-id` and `span-id`: from OpenTelemetry when tracing is enabled.
- `service`: `gx-api-<name>`.
- `method`, `path`, `status`, and `duration-ms`.

Use SLF4J MDC for `request-id`, `user-id`, `trace-id`, and `span-id`. Return `X-Request-ID` in success and error responses. Forward the same request ID to downstream HTTP calls.

### Structured Log Format

```text
timestamp=<ISO-8601> level=<LEVEL> service=<service> request-id=<id> user-id=<id|anonymous> trace-id=<id> span-id=<id> method=<method> path=<path> status=<status> duration-ms=<duration> event=<event> message="<sanitized message>"
```

Example:

```text
level=INFO service=gx-api-account request-id=550e8400 user-id=anonymous method=GET path=/api/public/dashboard-message status=200 duration-ms=12 event=dashboard_message_loaded
```

### Log Levels

- `TRACE`: framework/protocol internals and high-volume diagnostic detail. Avoid normal application events.
- `DEBUG`: sanitized request metadata, route/configuration decisions, contract generation, cache decisions, and diagnostic timing.
- `INFO`: startup/shutdown, health transitions, successful business operations, contract version loaded, and significant request completion.
- `WARN`: retries, slow dependencies, timeouts, repeated 4xx responses, fallback behavior, or degraded configuration.
- `ERROR`: HTTP 5xx, unhandled exceptions, contract mismatch, downstream failure, telemetry/export failure, or operation cannot complete.

Log one request completion event rather than duplicate start/end logs when possible.

### Troubleshooting

Include `request-id`, `trace-id`, `span-id`, service name, method, path, status, duration, stable error code, contract artifact version, and exception class. Include downstream dependency and operation name for failures.

Never log bearer tokens, passwords, secrets, cookies, authorization headers, full request/response bodies, or personal data. Add `request-id` to user-facing recovery messages when support lookup is required.

## Local Docker Deployment

For a BE ticket, follow rule `GX-LRT-001` (location: `.github/copilot-instructions.md#GX-LRT-001`) and `.ai-sdlc/config/development.yaml`.

The BE developer must:
- Add or update a reproducible backend Dockerfile when the repository does not already provide one.
- Build the active backend image only at the required post-merge verification stage.
- Verify the approved health endpoint and the Ticket `Endpoint Curl Verification` section.
- Record build, health, endpoint, and cleanup evidence.
- Stop the active container after evidence is recorded unless the active local workflow requires it for another blocked Ticket.
- Leave Compose topology and shared service orchestration to the INFRA Ticket and `gx-infra` repository.
