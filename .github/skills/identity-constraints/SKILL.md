---
name: identity-constraints
description: "Apply identity server constraints. Use for gx-identity-server custom Keycloak images, themes, realm JSON, Tailwind, MySQL persistence, and PKCE configuration."
user-invocable: false
disable-model-invocation: false
---

# Identity Server Constraints

Read `.ai-sdlc/config/constraints.yaml` before identity decisions.

## Required Constraints

- Keycloak exact version: `26.0.5`.
- MySQL exact version: `8.0.44`.
- Tailwind exact version: `3.4.17`.
- Node.js `20.11.1` and npm `10.2.4` for theme builds.
- Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`.
- OIDC Authorization Code Flow with PKCE.
- Custom identity image from the approved Keycloak base image.
- Realm JSON and theme assets are source-controlled; secrets are not.

## Validation

- Do not introduce another Keycloak major/minor version.
- Do not pull a substitute Keycloak image.
- Compile Tailwind CSS for production; do not use CDN runtime Tailwind.
- Import or reconcile realm configuration only through the approved startup mechanism.
- Verify registration, login, logout, duplicate email, PKCE, and MySQL persistence.
