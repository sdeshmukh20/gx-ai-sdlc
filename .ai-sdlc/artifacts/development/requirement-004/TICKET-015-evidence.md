# TICKET-015 Development Evidence

- Requirement: requirement-004
- Architecture: architecture-v1
- TDD: TDD-002
- Ticket: TICKET-015
- Specialist: BE_API_SPEC
- Repository: gx-lib-api-account
- Story branch: story/TICKET-015-gx-account-beneficiary-contract
- Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Status: DEPLOYED
- Recorded at: 2026-12-20T10:55:25Z
- Commit: fdf601167d09a4d7198e24fd446d7bdcb692d215
- Evidence Commit: 151765eda2729a36e0807935d9dde977b1dde6e8
- Pull request: https://github.com/sdeshmukh20/gx-lib-api-account/pull/2
- Pull request number: 2
- Pull request state: MERGED
- Merge commit: c617ec2da0716d26fc979b31023466e4e9dda2bd
- Source branch: story/TICKET-015-gx-account-beneficiary-contract
- Target Epic branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Merge timestamp: 2026-12-20T11:05:32Z
- Lifecycle: DEV_DONE -> DEPLOYED
- Deployment confirmation: owner-confirmed contract artifact availability

## Contract Artifact

- Maven coordinates: com.gx:gx-lib-api-account:1.0.0
- Contract resource: openapi/gx-api-account.yaml
- JAR: target/gx-lib-api-account-1.0.0.jar
- JAR resource: openapi/gx-api-account.yaml
- JAR example resources: openapi/examples/account.json and openapi/examples/beneficiary.json were confirmed in the Maven JAR listing
- Local Maven install: artifact was installed with `mvn clean install`
- Remote Maven publication: not performed

## Exact Toolchain Evidence

- Java: 17.0.17 Zulu
- Maven: 3.8.8
- Spring Boot dependency management: 3.5.7
- OpenAPI Generator Java: 7.16.0

## Build and Test Evidence

- `mvn clean test`: passed; 3 tests run, 0 failures, 0 errors, 0 skipped
- `mvn clean install`: passed and packaged the contract JAR
- JAR resource listing confirmed `openapi/gx-api-account.yaml`
- Generated Java output was created under `target/generated-java`
- Generated Java sources and a temporary consumer were compiled and executed successfully
- The consumer validation referenced `ApiApi.PATH_CREATE_ACCOUNT`, account, beneficiary, create-request, and error-response generated types
- No generated outputs are staged or committed

## Contract Verification

- Exact operations present: `createAccount`, `getCustomerAccounts`, `addBeneficiary`, `getCustomerBeneficiaries`
- Exact methods and paths are limited to `POST /api/accounts`, `GET /api/accounts`, `POST /api/beneficiaries`, and `GET /api/beneficiaries`
- Reusable schemas present: `Account`, `Beneficiary`, `ErrorResponse`
- Stable status mappings present: 400, 422, 401, 403, 404, 409, and 500
- `X-Request-ID` behavior is documented in the contract
- Negative scope assertions passed for absent edit/delete, transfer, and external-beneficiary operations

## Scope and Repository State

- Implementation and contract verification are complete on the assigned Story branch.
- The implementation is committed and merged through Story PR #2 into the Epic feature branch.
- The Epic branch contains merge commit `c617ec2da0716d26fc979b31023466e4e9dda2bd`.
- TICKET-015 is `DEPLOYED` for contract artifact availability.
- The contract coordinate `com.gx:gx-lib-api-account:1.0.0` is build-ready locally; remote Maven publication was not performed.
- No backend, Gateway, frontend, infrastructure, Docker runtime activation, QA, Ticket closure, or release work is included.
