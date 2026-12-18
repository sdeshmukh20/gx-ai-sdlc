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
- `start [--service <compose-service>] [--image <image>] [--container <name>]`
- `stop [--service <compose-service>]`
- `restart [--service <compose-service>] [--image <image>] [--container <name>]`

Infrastructure configuration is manual and owned by `gx-infra`:

- `docker-compose.yml` defines topology.
- `docker-compose.override.yml` defines approved local overrides.
- `.env.example` documents variable names and non-secret examples.
- `.env` supplies local non-secret values and secret values outside Git.
- `.ai-sdlc/config/local-runtime.yaml` records the active profile and owner-approved runtime settings.
- `.ai-sdlc/state/local-runtime-state.yaml` records runtime evidence and configuration hash.

## Execution Sequence

1. Verify Docker context and runtime constraints.
2. Verify `gx-infra` Compose, override, and environment files.
3. Render Docker Compose using the committed topology and local `.env`.
4. Calculate a redacted configuration hash.
5. Start or restart only explicit services through `scripts/local-docker-runtime.mjs`.
6. Record container IDs, image IDs, health, host ports, source commits, and timestamps.
7. Never start unrelated application repositories or infer Ticket lifecycle state.

## INFRA Property Boundary

INFRA updates `gx-infra/docker-compose.yml`, optional override, `.env.example`, and reviewed infrastructure source. Application containers consume approved environment values only after the owning component deployment.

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

## Compose Startup Selection

- Use the active `gx-infra/docker-compose.yml` and optional override.
- Load `.env.example` as the documented template and `.env` as local runtime values.
- Start only explicitly requested services or the approved active profile.

## Deployment Configuration

- Infrastructure topology and variables are manually maintained in `gx-infra/docker-compose.yml` and optional `docker-compose.override.yml`.
- `.env.example` documents variable names and approved non-secret examples.
- `.env` supplies local values and secrets; it must remain ignored and never be committed.
- Application repositories own Dockerfiles and application configuration consumption.
- INFRA Tickets update Compose and environment templates before dependent BE/FE/Gateway work starts.
- Runtime evidence uses `.ai-sdlc/state/local-runtime-state.yaml` and Docker/Compose state only.

## Central Rule

Apply `GX-LRT-001`.
