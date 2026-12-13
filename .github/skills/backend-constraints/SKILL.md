---
name: backend-constraints
description: "Apply Java and Spring backend constraints. Use for backend architecture, service design, Maven dependencies, OIDC bearer security, MySQL ownership, REST APIs, and Spring implementation."
user-invocable: false
disable-model-invocation: false
---

# Backend Constraints

Read `.ai-sdlc/config/constraints.yaml` before backend decisions.

## Required Constraints

- Java 21.0.8.
- Spring Boot 3.5.x.
- Spring Cloud 2025.0.1.
- Spring Cloud Gateway.
- Apache Maven 3.8.8.
- MySQL 8.0.44.
- Keycloak 26.0.5.
- OIDC bearer-token authentication.
- REST/JSON APIs.
- REST API-only microservices.
- Each service owns an independent database.
- No direct cross-service database access.

## Validation

- Validate Spring Boot and Spring Cloud compatibility before dependency generation.
- Report incompatible or substituted versions rather than silently changing them.
- Do not add dependencies or infrastructure without architectural approval.
