---
name: contract-guidelines
description: "Apply approved GX API contract library guidelines. Use for gx-lib-api-* repositories, OpenAPI contracts, Maven artifact publishing, version compatibility, and contract generation."
user-invocable: false
disable-model-invocation: false
---

# API Contract Library Guidelines

Applies to `gx-lib-api-*` repositories.

## Repository and Artifact Names

- Repository: `gx-lib-api-<name>`.
- Maven artifact: `gx-lib-api-<name>`.
- Maven coordinates: `com.gx:gx-lib-api-<name>:<exact-version>`.
- Initial POC account contract: `com.gx:gx-lib-api-account:1.0.0`.

## Project Structure

```text
pom.xml
README.md
src/main/resources/openapi/gx-api-<name>.yaml
src/main/resources/openapi/examples/
src/test/resources/
```

## OpenAPI Standards

- OpenAPI 3.0.3 or newer.
- Use exact operation IDs.
- Define tags by domain capability.
- Define every response status used by implementation.
- Define `Content-Type: application/json` for REST JSON responses.
- Define all required and optional fields explicitly.
- Use reusable component schemas.
- Use examples for public operations and error responses.
- Use `$ref` for shared DTO schemas.
- Avoid inline undocumented schemas.

## Naming Convention

- Operation ID: lower camel case, verb-first, for example `getDashboardMessage`.
- Path: lowercase, hyphen-separated, no trailing slash.
- Schema: PascalCase, for example `DashboardMessage`.
- Property: lower camel case, for example `dashboardMessage`.
- HTTP header names: standard capitalization or framework conventions.

## JAR Packaging

- Package OpenAPI YAML and examples into the Maven JAR.
- Resource path must be stable, such as `openapi/gx-api-account.yaml`.
- Maven artifact versions must follow semantic versioning.
- Released versions must be immutable.
- Do not publish snapshots as stable contract versions.

## Publishing

- Publish to the approved Maven repository, initially GitHub Packages for POC.
- Store credentials only in environment variables or build secrets.
- Never commit Maven credentials.

## Validation

- Validate OpenAPI syntax before Maven packaging.
- Test backend and frontend code generation against the same artifact version.
- Fail builds when the contract is invalid or unresolved.

## Compatibility

- Additive changes use a new minor or patch version according to impact.
- Breaking changes require a new major version and migration plan.
- Contract changes must update backend and frontend ticket scope.
