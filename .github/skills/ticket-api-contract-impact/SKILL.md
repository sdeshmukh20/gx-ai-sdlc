---
name: ticket-api-contract-impact
description: "Apply API contract-impact analysis to GX tickets. Use for new or changed operations, shared OpenAPI components, affected endpoints/repositories, compatibility, and contract tickets."
user-invocable: false
disable-model-invocation: false
---

# Ticket API Contract Impact

## Canonical Source

Read the active architecture `api-contract-impact.yaml` resolved through workflow state.

## Impact Types

- `none`
- `additive`
- `breaking`
- `deprecation`

## Ticket Requirements

For every new or changed operation, record:

- Operation ID
- HTTP method and path
- Contract artifact and version
- Affected repositories
- Compatibility classification
- Required contract, backend, frontend, Gateway, validation, and documentation tickets

For every changed reusable OpenAPI component:

- Identify all consuming operation IDs.
- Identify all affected endpoints and repositories.
- Include out-of-scope reassessment tickets when shared consumers require regression testing.
- Do not limit scope to the initially reported endpoint.

## Stop Conditions

Stop ticket generation if:

- Contract impact is unknown or incomplete.
- Shared-component consumers cannot be identified.
- Ticket scope conflicts with architecture or contract authority.
- Exact operation signatures are missing from the approved contract artifact.
