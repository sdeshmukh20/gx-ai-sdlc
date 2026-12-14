---
name: gateway-guidelines
description: "Apply approved GX Gateway development guidelines. Use for gx-gateway routing, CORS ownership, public and protected security, health, correlation, and logging."
user-invocable: false
disable-model-invocation: false
---

# Gateway Developer Guidelines

Applies to `gx-gateway`.

## Responsibility

- Browser-facing backend entry point.
- Route public and protected REST requests to backend services.
- Own environment-specific CORS policy.
- Do not implement application business logic.
- Do not render server-side UI or HTML.

## Project Structure

```text
src/main/java/com/gx/gateway/
├── GxGatewayApplication.java
├── config/
├── filter/
└── exception/

src/main/resources/application.yml
```

## Routing Rules

- Route public dashboard endpoints to `gx-api-account`.
- Do not expose backend service ports directly outside Compose.
- Use service names for container-to-container routing.
- Configure method predicates explicitly.

## CORS Rules

- Gateway owns CORS for browser traffic.
- Do not configure duplicate CORS annotations in backend controllers.
- Allow environment-specific frontend origins.
- Public POC allows `GET` and `OPTIONS`.

## Security

- Public routes do not require bearer authentication.
- Future protected routes integrate with Keycloak/OIDC using approved bearer validation.
- Never log authorization tokens or secrets.

## Observability and Health

- Spring Actuator health endpoint.
- Trace forwarding through approved telemetry configuration.
- Micrometer, Prometheus, Grafana, Tempo, and OTLP container configuration remain blocked until the associated infrastructure issue is resolved and explicitly approved.

## Coding Style

- Constructor or configuration-property injection.
- Small route configuration files or centralized configuration classes.
- Explicit route IDs and clear service names.

## Logging and Correlation

- Read or generate `X-Request-ID` at Gateway entry.
- Return `X-Request-ID` to the browser and forward it unchanged to backend services.
- Put `request-id`, `user-id`, `trace-id`, `span-id`, `route-id`, `method`, `path`, `status`, and `duration-ms` in structured logs.
- Use `user-id=anonymous` for public routes until authentication is implemented.

Example:

```text
level=INFO service=gx-gateway request-id=<uuid> user-id=anonymous trace-id=<trace> span-id=<span> route-id=gx-api-account method=GET path=/api/public/dashboard-message status=200 duration-ms=18 event=gateway_route_completed
```

- `DEBUG`: selected route, filter decisions, upstream target, retry decision, and sanitized routing metadata.
- `INFO`: startup, health transition, successful route completion, and selected route for significant operations.
- `WARN`: upstream retry, timeout, slow response, repeated 4xx, or degraded dependency.
- `ERROR`: route failure, no upstream, HTTP 5xx, infrastructure failure, or filter exception.

Never log bearer tokens, authorization headers, cookies, secrets, or full request/response payloads.
