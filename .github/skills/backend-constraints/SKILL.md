---
name: backend-constraints
description: "Apply Java and Spring backend constraints. Use for backend architecture, service design, Maven dependencies, OIDC bearer security, MySQL ownership, REST APIs, and Spring implementation."
user-invocable: false
disable-model-invocation: false
---

# Backend Constraints

- Read `.ai-sdlc/config/constraints.yaml` before backend decisions.
- The approved Java runtime is defined only in the constraint catalog.

## Required Constraints

- Read backend runtime and framework values from `.ai-sdlc/config/constraints.yaml`.
- Spring Cloud Gateway.
- OIDC bearer-token authentication.
- REST/JSON APIs.
- REST API-only microservices.
- Each service owns an independent database.
- No direct cross-service database access.

## Validation

- Validate Spring Boot and Spring Cloud compatibility before dependency generation.
- Report incompatible or substituted versions rather than silently changing them.
- Do not add dependencies or infrastructure without architectural approval.
