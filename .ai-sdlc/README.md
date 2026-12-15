# Lightweight AI-SDLC Framework

This workspace separates application workflow tracking from framework implementation tracking.

## Application SDLC State

- Configuration: `.ai-sdlc/config/workflow.yaml`
- Current state: `.ai-sdlc/state/workflow-state.yaml`
- Artifacts: `.ai-sdlc/artifacts/<phase>/`

The workflow progresses through:

1. Requirement
2. Solution Architecture
3. Ticket Creation
4. Development
5. Local Deployment
6. Local QA
7. Release Notes

Only one phase may be active. Completion requires owner approval and an explicit instruction to run the next phase.

## Framework Implementation State

Framework implementation progress is tracked in:

- `.ai-sdlc/state/framework-state.yaml`

This is separate from the application SDLC because framework components may be implemented before or after application phases.

## Initial State

- Application workflow: initialized, awaiting the Requirement Agent implementation
- Framework implementation: Steps 1 and 2 awaiting owner approval
- No application code exists yet

- Repository registry: `.ai-sdlc/config/repository-registry.yaml`
