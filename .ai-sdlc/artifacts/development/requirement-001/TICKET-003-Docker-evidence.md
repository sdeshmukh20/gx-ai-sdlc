# TICKET-003 Docker Deployment Evidence

- Ticket: TICKET-003
- Repository: gx-api-account
- Epic branch: feature/TICKET-001-dash
- Docker support branch: story/TICKET-003-dockerfile
- Docker support PR: 2
- Docker support merge commit: 69c3bb5dbd488a60987c513afdca91dd1eaef655
- Recorded at: 2026-12-15T20:33:59Z
- Status: DEV_DONE

## Build Evidence

- Maven package: mvn clean package success
- Dockerfile: repository root
- Base image: pocimg-base-java:17-jre-curl
- Docker image: gx-api-account:ticket-003
- Docker image ID: sha256:994e99462168c24308f15831d9f01c3dc0eab1c812aebe04ea1fda626521ee9c
- Executable JAR: target/gx-api-account-1.0.0.jar

## Runtime Evidence

- Java runtime: 17.0.17 Zulu
- Container name: gx-api-account-ticket-003
- Host port: 8081
- Container port: 8080
- Health endpoint: HTTP 200, {"status":"UP"}
- Dashboard endpoint: HTTP 200
- Response: {"dashboardMessage":"Hello, this is GX Bank"}
- X-Request-ID: docker-ticket-003

## Cleanup Evidence

- Temporary verification container removed.
- No active gx-api-account-ticket-003 container remains.
- No database or infrastructure dependency container was started.

## Deployment Confirmation Gate

- Docker image and container verification passed.
- Owner deployment confirmation remains required before TICKET-003 can reach DEPLOYED.
