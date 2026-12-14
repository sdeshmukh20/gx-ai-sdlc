---
name: infrastructure-guidelines
description: "Apply approved GX Docker Compose infrastructure guidelines. Use for gx-infra, container topology, ports, health, persistence, observability decisions, and secrets."
user-invocable: false
disable-model-invocation: false
---

# Infrastructure Developer Guidelines

Applies to `gx-infra`.

## Responsibility

- Reproducible Docker Compose local deployment.
- Container orchestration for frontend, Gateway, backend, observability, and future dependencies.
- Environment configuration and health startup behavior.
- No application business implementation.

## Project Structure

```text
docker-compose.yml
docker-compose.override.yml
.env.example
prometheus/
tempo/
grafana/
```

## Compose Rules

- Use explicit service names matching repository names.
- Publish only frontend and Gateway host ports.
- Backend ports remain internal unless debugging requires explicit approval.
- Define health checks and startup dependencies.
- Use a dedicated application network.
- Use named volumes for persistent state.

## Runtime Ports

- Frontend: 5173.
- Gateway: 8080.
- Backend: 8081 internal or approved host debugging.
- Grafana: 3000, blocked until registry certificate resolution.
- OTLP HTTP: 4318.

## Java Runtime

- Java 21.0.8 is the approved implementation runtime.
- Java 17 was verified as a POC-only runtime override.
- `pocimg-base-java:17-jre-curl` must not enter approved architecture or implementation without explicit approval.

## Configuration

- Commit `.env.example`.
- Never commit `.env`, secrets, private keys, or credentials.
- Use environment variables for ports and service URLs.

## Observability Decision

- Docker registry certificate resolution blocks Prometheus and Grafana container startup.
- Prometheus, Grafana, Tempo, and OTLP collector containers remain excluded until the infrastructure issue is resolved and explicitly approved.
- Micrometer POC endpoints are not approved architecture requirements.
- OpenTelemetry integration must not be committed as implemented until approved containers are verified.

## Persistence

- Do not provision MySQL unless an approved requirement introduces persistence.
- Each backend owns its database; no cross-service database access.

## Dockerfiles

- Use explicit, reproducible base image tags.
- Prefer multi-stage builds for frontend and Java applications.
- Copy only executable JARs or built frontend assets.
- Define health checks and non-root runtime users where practical.

## Logging and Troubleshooting

Infrastructure logs should preserve available correlation fields:

- `request-id`
- `trace-id`
- `span-id`
- `service` or Compose service name
- `container-id`
- `health-status`
- `event`
- `duration-ms` when timing is measured

Recommended format:

```text
timestamp=<ISO-8601> level=<LEVEL> service=<compose-service> container-id=<id> request-id=<id> trace-id=<trace> span-id=<span> event=<event> message="<sanitized message>"
```

- `DEBUG`: network resolution, exporter connection, Compose startup detail, health probe configuration, and container routing diagnostics.
- `INFO`: container lifecycle, health transitions, topology startup/completion, and successful observability export.
- `WARN`: slow startup, retry, degraded health, missing optional configuration, or exporter timeout.
- `ERROR`: container crash, required configuration missing, health failure, network failure, exporter failure, or persistent observability outage.

Never log `.env` values, private keys, credentials, tokens, or secrets. Grafana, Prometheus, Tempo, and OTLP troubleshooting must include service name, container state, endpoint, status, and correlation IDs where available.
