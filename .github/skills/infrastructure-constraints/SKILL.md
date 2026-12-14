---
name: infrastructure-constraints
description: "Apply local infrastructure constraints. Use for Docker Compose, Docker, MySQL, Keycloak, OpenTelemetry, Micrometer, and Grafana."
user-invocable: false
disable-model-invocation: false
---

# Infrastructure Constraints

Read `.ai-sdlc/config/constraints.yaml` before infrastructure decisions. The Java runtime and Java Docker base image are defined only in that catalog.

## Required Constraints

- Read Docker, database, identity, runtime, and image values from `.ai-sdlc/config/constraints.yaml`.
- Local deployment with Docker Compose.
- OpenTelemetry, Micrometer, and Grafana capabilities remain subject to approved architecture scope.

## Validation

- Use explicit reproducible image versions.
- Avoid unnecessary infrastructure and dependencies.
- Define service-owned databases and isolated networks.
- Document local startup and health-check behavior.
