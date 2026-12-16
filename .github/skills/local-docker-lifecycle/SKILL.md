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
- `start [--service <compose-service>]`
- `stop [--service <compose-service>]`
- `restart [--service <compose-service>]`

Without `--service`, the action applies to the active profile. With `--service`, it applies only to that Compose service. Dependencies are never started automatically.

## Execution Sequence

1. Verify the configured Docker context and runtime versions.
2. Validate the Compose and environment files.
3. Render `docker compose config` and calculate a configuration hash.
4. Use only `scripts/local-docker-runtime.mjs` for Docker commands.
5. Update `.ai-sdlc/state/local-runtime-state.yaml` after success/failure.
6. Record container IDs, image IDs, health, host ports, and timestamps.

## Retention

- Stop containers with `docker compose stop`.
- Preserve containers and images.
- Do not run `docker system prune`, `docker compose down`, `docker rm`, or `docker rmi`.
- Removal requires an explicit owner prompt and separate approval.

## Lifecycle Separation

Docker runtime state is independent of Ticket and workflow lifecycle. Starting or stopping containers must not alter:

- Ticket status
- QA status
- Development status
- Deployment status
- Current workflow phase

Deployment evidence may be owner-confirmed separately after successful runtime verification.

## Local Testing Lifecycle

- During `IN_PROGRESS`, direct build/unit/component testing is allowed for rapid iteration.
- The Docker Agent must not automatically deploy or start the under-development image.
- Docker integration verification and official post-merge deployment use this centralized runtime.
- Use `--service <compose-service>` for active-service operations; do not start dependencies automatically.
- Agents must not start application containers manually with ad-hoc `docker run` commands.
- Ticket lifecycle status changes do not authorize or trigger runtime startup.

## Central Rule

Apply `GX-LRT-001` (location: `.github/copilot-instructions.md#GX-LRT-001`); this skill owns its runtime execution details.
