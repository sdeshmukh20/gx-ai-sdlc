---
name: infrastructure-constraints
description: "Apply local infrastructure constraints. Use for Docker Compose, Docker, MySQL, Keycloak, OpenTelemetry, Micrometer, and Grafana."
user-invocable: false
disable-model-invocation: false
---

# Infrastructure Constraints

Read `.ai-sdlc/config/constraints.yaml` before infrastructure decisions.

## Required Constraints

- Docker Engine 29.1.1.
- Docker CLI 29.1.1.
- Docker Compose 2.39.2.
- MySQL 8.0.44.
- Keycloak 26.0.5.
- Local deployment with Docker Compose.
- OpenTelemetry.
- Micrometer.
- Grafana is a project capability, but Prometheus/Grafana container deployment is currently blocked by Docker registry certificate resolution.

## Validation

- Use explicit reproducible image versions.
- Avoid unnecessary infrastructure and dependencies.
- Define service-owned databases and isolated networks.
- Document local startup and health-check behavior.
