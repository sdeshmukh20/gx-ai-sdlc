---
name: local-docker-lifecycle
description: "Apply the approved GX local Docker runtime lifecycle. Use for start, stop, restart, status, Compose configuration hash, Docker health, retention, and runtime evidence."
user-invocable: false
disable-model-invocation: false
---

# Local Docker Lifecycle

## Authority

Read these files before any runtime action:

- `.ai-sdlc/config/constraints.yaml`
- `.ai-sdlc/config/local-runtime.yaml`
- `.ai-sdlc/state/local-runtime-state.yaml`
- `scripts/local-docker-runtime.mjs`

Do not copy Docker versions or paths into agent prompts or UI code.

## Supported Actions

- `status [--service <compose-service>]`
- `start [--service <compose-service>] [--manifest <path>] [--ticket <ticket-id>] [--image <image>] [--container <name>]`
- `stop [--service <compose-service>]`
- `restart [--service <compose-service>] [--manifest <path>] [--ticket <ticket-id>] [--image <image>] [--container <name>]`

Without `--service`, the action applies to the active profile. With `--service`, it applies only to that Compose service. Dependencies are never started automatically.

## Deployment Manifests

- Ticket manifests use `.ai-sdlc/templates/deployment-manifest.yaml`.
- Deployment manifests are optional. If present, store them in the owning repository as the fixed `<repository>/deployment-manifest.yaml`; do not create additional manifest files.
- INFRA manifests own infrastructure services and state; component manifests own only their consumer service image and self-service configuration.
- A manifest must match `--ticket`, active Compose profile, owning repository, owner label, and consumer service.
- Component deployment requires the manifest image and must not replace or build another repository image.
- INFRA deployment may start only services declared in the INFRA manifest and must not activate application containers solely for property binding.
- Never store actual secret values in manifests or evidence.
- Resolve secret references only from approved owner/deployment process-environment inputs supplied for the runtime action.
- Record a redacted configuration hash containing redacted rendered Compose and the manifest; never hash or log secret values themselves.

## Execution Sequence

1. Verify the configured Docker context and runtime versions.
2. Validate the Compose and environment files.
3. If a manifest is supplied, validate required properties and resolve secret references without persisting resolved values.
4. Render `docker compose config` and calculate a redacted configuration hash.
5. Use only `scripts/local-docker-runtime.mjs` for Docker commands.
6. Update `.ai-sdlc/state/local-runtime-state.yaml` after success/failure.
7. Record container IDs, image IDs, health, host ports, manifest path, ticket ID, and timestamps.

## INFRA Property Boundary

INFRA deployment may render and record property bindings, but must not start or restart consumer application containers solely to activate them.

The owning BE, FE, or Gateway deployment loads the ticket manifest and starts or restarts the approved consumer image with the property. Infrastructure deployment evidence is separate from application configuration activation and component verification.

## Retention

- Stop containers with `docker compose stop`.
- Preserve containers and images.
- Do not run `docker system prune`, `docker compose down`, `docker rm`, or `docker rmi`.
- Removal requires an explicit owner prompt and separate approval.

## Lifecycle Separation

Docker runtime state is independent of Ticket and workflow lifecycle. Starting or stopping containers must not alter Ticket, QA, Development, deployment, or workflow state.

## Local Testing Lifecycle

- During `IN_PROGRESS`, direct build/unit/component testing is allowed for rapid iteration.
- Docker integration and official post-merge deployment use this centralized runtime.
- Use `--service` for active-service operations; do not start dependencies automatically.
- Agents must not start application containers manually with ad-hoc `docker run` commands.

## Startup Manifest Selection

- For `start` or `restart`, first prefer the runtime-state `deployment_manifest`.
- Otherwise discover fixed `<repository>/deployment-manifest.yaml` files matching the active Compose profile.
- Select the highest Ticket ID only from manifests with owner confirmation.
- Pass the selected manifest and Ticket ID to `scripts/local-docker-runtime.mjs` automatically.
- If no manifest exists, fall back to the active profile Compose configuration.

## Central Rule

Apply `GX-LRT-001`.
