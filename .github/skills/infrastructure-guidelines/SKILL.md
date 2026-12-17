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

## Runtime and Ports

- Read runtime, Docker image, database, and tool values from `.ai-sdlc/config/constraints.yaml`.
- Read requirement-specific host ports and service topology from the approved architecture.
- Do not duplicate runtime or port values in this guideline.

## Java Runtime

- Read `.ai-sdlc/config/constraints.yaml` for the approved Java runtime and Docker base image.
- The constraint catalog is the only authority for runtime and Docker base image values.

## Configuration

- Commit `.env.example`.
- Never commit `.env`, secrets, private keys, or credentials.
- Use environment variables for ports and service URLs.
- Implement only properties defined by an approved architecture/TDD configuration contract.
- Validate property type, required state, and range before deployment.
- Store secret values outside Git and reference secrets only by approved secret reference.

### Property-Binding Boundary

INFRA may add and render a Compose or environment binding for an approved property, but it must not start or restart a consumer application container merely to activate that property.

INFRA deployment records:

- Approved property name.
- Compose binding.
- Redacted/effective configuration hash.
- Merged INFRA commit.
- Owner confirmation.

The owning BE/FE/Gateway deployment manifest and component deployment activate the property in the application image. INFRA verifies infrastructure scope; the owning component deployment verifies application consumption and downstream connectivity.

## Observability

- Read approved architecture scope for observability decisions.
- Do not enable blocked or unapproved container components without explicit approval.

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

## Docker Context

- Docker operations must use the approved `docker_context` from the constraint catalog.
- The Colima context uses Engine `27.4.0`; Docker Desktop contexts or other engines are not substitutes.

## Deployment Manifest Ownership

- Each deployable INFRA Ticket must include the fixed `<repository>/deployment-manifest.yaml` in the INFRA PR.
- The INFRA manifest owns infrastructure services, topology, infrastructure properties, and infrastructure secret references.
- The INFRA manifest must not build or activate application images owned by BE, FE, or Gateway repositories.
- The INFRA PR deploys its own infrastructure manifest only; component manifests are deployed by their respective component Tickets.
- The INFRA repository must contain exactly one `deployment-manifest.yaml` at its root.
