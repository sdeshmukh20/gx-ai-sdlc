# Subject: Enforce Centralized Local Docker Testing Across All Agents

Status: IN_PROGRESS
Owner: Framework / AI-SDLC
Last updated: 2026-12-17

## To-do items

- [x] Add machine-readable fields to `.ai-sdlc/config/development.yaml` for centralized component and integration testing.
- [x] Restrict Docker integration and official deployment startup to `scripts/local-docker-runtime.mjs` with `status`, `start`, `stop`, and `restart` actions.
- [ ] Add a runtime preflight check before Maven, npm, Playwright, browser, and integration test commands.
- [ ] Add controller validation that rejects unsupported runtime actions and direct ad-hoc startup requests.
- [ ] Remove or update remaining agent/skill instructions that permit `docker run`, ad-hoc `docker compose up`, `java -jar`, or ad-hoc `npm run dev` for workflow testing.
- [x] Added the centralized runtime rule to workspace instructions and Development/QA Coordinator prompts.
- [x] Added the centralized runtime rule to BE, FE, INFRA, Gateway, QA, and PR prompts.
- [x] Required Development and QA Coordinators to verify runtime readiness before specialist assignment.
- [x] Added staged machine-readable fields for IN_PROGRESS direct testing, DEV_DONE verification, and post-merge Docker deployment.
- [x] Centralized the runtime-testing policy in workspace instructions and reduced specialist/skill sections to references.
- [x] Corrected INFRA Developer execution to avoid starting declared dependencies automatically.
- [x] Added stable rule ID `GX-LRT-001` to the central runtime policy and specialist references.
- [ ] Add tests that scan agent and skill files for prohibited startup patterns.
- [ ] Add tests for controller actions and ensure lifecycle status changes do not mutate runtime state.
- [ ] Validate YAML, run framework tests, review the diff, and commit with the required `frw` commit format.
- [ ] Apply the future INFRA policy: pause standalone INFRA Story creation and use INFRA Subtasks only for ticket-specific setup/configuration needs.
- [ ] Do not restructure or relabel existing TICKET-006/TICKET-007; apply the policy only to future Ticket sets and new work.

## Scope guard

- This is framework hardening only.
- Do not implement application code or change Ticket lifecycle statuses.
- Keep runtime state local and ignored by Git.
- Keep Docker runtime state independent of workflow and Ticket lifecycle state.
