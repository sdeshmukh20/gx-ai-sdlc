# Approved POC Findings

- Status: approved
- Scope: requirement-001
- POC evidence: `.ai-sdlc/artifacts/poc/poc-findings.md`

## Verified Compatibility

- Spring Boot 3.5.7 built successfully.
- Spring Cloud 2025.0.1 Gateway dependency built successfully.
- OpenAPI Generator 7.16.0 generated Java interfaces and DTOs.
- OpenAPI Generator CLI 7.14.0 generated the TypeScript-Axios SDK.
- Public gateway route `GET /api/public/dashboard-message` returned HTTP 200.
- Browser integration displayed `Hello, this is GX Bank` through the Gateway.

## Approved Runtime Handling

- Java 21.0.8 remains the approved implementation runtime.
- Java 17.0.17 Zulu was verified only as a POC runtime override.
- `pocimg-base-java:17-jre-curl` is POC-only and must not become an implementation or Docker runtime substitute without explicit approval.

## Approved Architecture Decisions

- Spring Cloud Gateway owns CORS for browser traffic.
- Backend controllers must not configure duplicate CORS headers.
- Public dashboard routes remain anonymous.
- API contracts are the shared OpenAPI source of truth.
- Backend and frontend communication is REST/JSON through Gateway.
- Frontend and backend use exact contract artifact versions.

## Blocked Infrastructure Decisions

- Docker registry certificate verification blocks Prometheus and Grafana container startup.
- Prometheus and Grafana configuration remains blocked until certificate resolution and explicit approval.
- Micrometer POC endpoints are not approved architecture requirements.
- Tempo and OTLP collector container configuration remain excluded.
- Grafana dashboards and datasource provisioning are excluded from current implementation.

## Correlation and Logging

- Use `request-id` across frontend, Gateway, backend, and infrastructure troubleshooting.
- Use OpenTelemetry `trace-id` and `span-id` when tracing is enabled.
- Component-specific guidelines own structured formats, log levels, privacy, and troubleshooting details.

## Authority

These findings are approved POC evidence. Project constraints and approved architecture remain authoritative for implementation. POC code and POC-only runtime substitutions do not override them.
