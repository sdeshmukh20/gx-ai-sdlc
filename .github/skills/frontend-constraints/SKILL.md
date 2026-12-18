---
name: frontend-constraints
description: "Apply browser frontend constraints. Use for React, Vite, TypeScript, Playwright, Node.js, npm, PKCE, and Gateway browser integration."
user-invocable: false
disable-model-invocation: false
---

# Frontend Constraints

Read `.ai-sdlc/config/constraints.yaml` before frontend decisions.

## Required Constraints

- Read frontend runtime and package-manager values from `.ai-sdlc/config/constraints.yaml`.
- TypeScript.
- React.
- Vite.
- Playwright.
- Browser-only application.
- OIDC Authorization Code Flow with PKCE.
- REST/JSON communication through Spring Cloud Gateway.
- Tailwind CSS `3.4.17` for React/Vite styling.

## Validation

- Preserve exact runtime and package-manager versions.
- Do not generate application dependencies before architecture compatibility is approved.
- Browser authentication must integrate with Keycloak and PKCE.
