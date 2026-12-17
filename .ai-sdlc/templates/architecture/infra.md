# Infrastructure Architecture

- Requirement ID: requirement-NNN
- Architecture Version: architecture-vN

## Scope

## Docker Compose Topology

## Networks

## Volumes

## MySQL

## Keycloak

## Observability

- OpenTelemetry
- Micrometer
- Grafana

## Health and Startup

## Configuration and Secrets

- Commit `.env.example` with property names and approved non-secret examples/placeholders only.
- Never commit `.env`, credentials, private keys, or secret values.
- Secret values must be represented by secret references in deployment manifests.
- Configuration values must have an explicit approved source and owner confirmation.

### Configuration Contract

For each infrastructure property introduced or changed:

- Property name:
- Consumer service:
- Required: yes | no
- Type:
- Classification: secret | non-secret
- Approved source:
- Validation rule:
- Default: approved | none
- INFRA activation boundary: binding-only | deployed-infrastructure
- Application activation owner: BE | FE | GATEWAY | none
- Deployment manifest template: `.env.example` and `.ai-sdlc/templates/deployment-manifest.yaml`

### INFRA Deployment Boundary

- INFRA may deploy infrastructure topology and property bindings.
- INFRA must not start or restart an application container solely to activate a property when the application image has not implemented it.
- INFRA adds and validates Compose/environment bindings for approved property contracts only; the owning BE/FE/Gateway Story activates values when deploying the consumer application image.
- Ticket-specific application values are loaded through an immutable deployment manifest after implementation and owner approval.

## Risks

## Open Questions
