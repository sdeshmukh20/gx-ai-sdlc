import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const workspaceRoot = "/Users/sdeshmukh/DEV/HEX-TASK/gx-ai-sdlc-workspace";
const aiRoot = path.join(workspaceRoot, "gx-ai-sdlc");
const configPath = path.join(aiRoot, ".ai-sdlc/config/local-runtime.yaml");
const statePath = path.join(aiRoot, ".ai-sdlc/state/local-runtime-state.yaml");
const constraintsPath = path.join(aiRoot, ".ai-sdlc/config/constraints.yaml");

async function run(command, args, cwd) {
  const { stdout, stderr } = await execFileAsync(command, args, {
    cwd,
    env: { ...process.env },
    maxBuffer: 10 * 1024 * 1024,
  });
  return { stdout: stdout.trim(), stderr: stderr.trim() };
}

async function loadYaml(filePath) {
  const { stdout } = await run("ruby", [
    "-ryaml",
    "-rjson",
    "-e",
    "puts JSON.generate(YAML.load_file(ARGV[0]))",
    filePath,
  ]);
  return JSON.parse(stdout);
}

async function writeYaml(filePath, value) {
  const { stdout } = await run(
    "ruby",
    [
      "-ryaml",
      "-rjson",
      "-e",
      "puts YAML.dump(JSON.parse(ARGV[0]))",
      JSON.stringify(value),
    ],
    aiRoot,
  );
  await writeFile(filePath, stdout);
}

function parseServiceArg() {
  const serviceIndex = process.argv.indexOf("--service");
  if (serviceIndex === -1) return undefined;
  const service = process.argv[serviceIndex + 1];
  if (!service) throw new Error("--service requires a service name");
  return service;
}

function parseNamedArg(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  if (!value) throw new Error(`${name} requires a value`);
  return value;
}

async function status(config, state, serviceName) {
  await verifyConstraints(config);
  const composeDir = path.dirname(config.workspace.compose_file);
  const psArgs = [
    "compose",
    "--env-file",
    config.workspace.env_file,
    "ps",
    "--format",
    "json",
  ];
  if (serviceName) psArgs.push(serviceName);

  const { stdout: ps } = await run("docker", psArgs, composeDir);
  const containers = ps
    ? ps
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line))
    : [];

  const nextState = {
    ...state,
    status:
      containers.length === 0
        ? "stopped"
        : containers.every((item) => item.State === "running")
          ? "running"
          : "partial",
    last_action: state.last_action ?? "status",
  };

  for (const [currentName, serviceState] of Object.entries(
    nextState.services ?? {},
  )) {
    if (serviceName && currentName !== serviceName) continue;
    const containerName = serviceState.container;
    const container = containers.find((item) => item.Name === containerName);
    nextState.services[currentName] = {
      ...serviceState,
      status: container
        ? container.State === "running"
          ? "running"
          : "stopped"
        : "stopped",
    };
  }
  await writeYaml(statePath, nextState);
  return {
    ok: true,
    status: nextState.status,
    service: serviceName,
    containers,
  };
}

async function resolveDeploymentManifest(
  config,
  manifestPath,
  ticketId,
  serviceName,
  imageName,
  containerName,
) {
  if (!manifestPath)
    return { envFile: config.workspace.env_file, manifest: undefined };

  let absoluteManifestPath;
  if (path.isAbsolute(manifestPath)) {
    absoluteManifestPath = manifestPath;
  } else {
    const registryPath = path.join(
      aiRoot,
      ".ai-sdlc/config/repository-registry.yaml",
    );
    const repositoryRegistry = await loadYaml(registryPath);
    const [repositoryName, ...relativeParts] = manifestPath
      .split(/[\\/]+/)
      .filter(Boolean);
    const repositoryConfig =
      repositoryRegistry.application_repositories?.[repositoryName];
    if (!repositoryConfig?.path) {
      throw new Error(
        `Deployment manifest repository is unknown: ${repositoryName}`,
      );
    }
    absoluteManifestPath = path.join(repositoryConfig.path, ...relativeParts);
  }
  const manifest = await loadYaml(absoluteManifestPath);

  if (manifest.schema_version !== 1) {
    throw new Error("Deployment manifest schema_version must be 1");
  }
  if (!manifest.ticket_id)
    throw new Error("Deployment manifest requires ticket_id");
  if (ticketId && manifest.ticket_id !== ticketId) {
    throw new Error("Deployment manifest ticket_id does not match --ticket");
  }
  if (manifest.environment !== "local") {
    throw new Error("Deployment manifest environment must be local");
  }
  if (manifest.compose_profile !== config.profile.active_profile_id) {
    throw new Error(
      "Deployment manifest compose_profile does not match the active profile",
    );
  }
  if (manifest.owner_confirmation?.approved !== true) {
    throw new Error(
      "Deployment manifest requires owner_confirmation.approved=true",
    );
  }

  const validOwnerLabels = ["INFRA", "BE", "FE", "GATEWAY"];
  if (!validOwnerLabels.includes(manifest.owner_label)) {
    throw new Error("Deployment manifest owner_label is invalid");
  }
  if (!["infra", "component"].includes(manifest.deployment_type)) {
    throw new Error(
      "Deployment manifest deployment_type must be infra or component",
    );
  }

  const repositoryRegistry = await loadYaml(
    path.join(aiRoot, ".ai-sdlc/config/repository-registry.yaml"),
  );
  const repository = manifest.repository;
  const repositoryConfig =
    repositoryRegistry.application_repositories?.[repository];
  if (!repositoryConfig?.path) {
    throw new Error(`Deployment manifest repository is unknown: ${repository}`);
  }
  if (!absoluteManifestPath.startsWith(`${repositoryConfig.path}/`)) {
    throw new Error("Deployment manifest is outside the owning repository");
  }
  const expectedManifestPath = path.join(
    repositoryConfig.path,
    "deployment-manifest.yaml",
  );
  if (absoluteManifestPath !== expectedManifestPath) {
    throw new Error(`Deployment manifest must be at ${expectedManifestPath}`);
  }
  const expectedManifestSuffix = `/deployment-manifest.yaml`;
  if (!absoluteManifestPath.endsWith(expectedManifestSuffix)) {
    throw new Error(
      `Deployment manifest path must end with ${expectedManifestSuffix}`,
    );
  }

  const manifestText = await readFile(absoluteManifestPath, "utf8");
  const ticketComment = manifestText.match(/^# Ticket: (TICKET-[0-9]{3})\s*$/m);
  if (!ticketComment) {
    throw new Error(
      "Deployment manifest requires '# Ticket: TICKET-NNN' comment",
    );
  }
  if (ticketComment[1] !== manifest.ticket_id) {
    throw new Error(
      "Deployment manifest Ticket comment does not match ticket_id",
    );
  }

  const ownerRepositoryMatches =
    (manifest.owner_label === "INFRA" && repository === "gx-infra") ||
    (manifest.owner_label === "BE" &&
      (repository.startsWith("gx-api-") || repository === "gx-gateway")) ||
    (manifest.owner_label === "FE" && repository === "gx-bank-ui") ||
    (manifest.owner_label === "GATEWAY" && repository === "gx-gateway");
  if (!ownerRepositoryMatches) {
    throw new Error(
      "Deployment manifest owner_label and repository do not match",
    );
  }
  if (
    manifest.deployment_type !==
    (manifest.owner_label === "INFRA" ? "infra" : "component")
  ) {
    throw new Error(
      "Deployment manifest deployment_type does not match owner_label",
    );
  }

  if (!manifest.revision?.manifest_commit) {
    throw new Error("Deployment manifest requires revision.manifest_commit");
  }
  const { stdout: headCommit } = await run(
    "git",
    ["rev-parse", "HEAD"],
    repositoryConfig.path,
  );
  if (headCommit !== manifest.revision.manifest_commit) {
    throw new Error(
      "Deployment manifest commit does not match the owning repository HEAD",
    );
  }

  if (!manifest.properties || typeof manifest.properties !== "object") {
    throw new Error("Deployment manifest requires properties");
  }
  if (!manifest.secret_refs || typeof manifest.secret_refs !== "object") {
    manifest.secret_refs = {};
  }
  if (!Array.isArray(manifest.services) || manifest.services.length === 0) {
    throw new Error("Deployment manifest requires at least one service");
  }
  if (manifest.deployment_type === "component") {
    if (!manifest.consumer_service) {
      throw new Error(
        "Component deployment manifest requires consumer_service",
      );
    }
    if (
      manifest.services.length !== 1 ||
      manifest.services[0] !== manifest.consumer_service
    ) {
      throw new Error(
        "Component deployment manifest must own exactly its consumer_service",
      );
    }
    if (!manifest.image?.repository || !manifest.image?.tag) {
      throw new Error(
        "Component deployment manifest requires image repository and tag",
      );
    }
    if (serviceName && !manifest.services.includes(serviceName)) {
      throw new Error("--service is not owned by the deployment manifest");
    }
  } else if (manifest.owner_label === "INFRA" && manifest.image?.repository) {
    throw new Error("INFRA manifests must not declare an application image");
  } else if (manifest.owner_label === "INFRA") {
    const applicationServices = config.compose.services ?? [];
    const declaredApplicationServices = manifest.services.filter((item) =>
      applicationServices.includes(item),
    );
    if (declaredApplicationServices.length > 0) {
      throw new Error(
        "INFRA manifests must not declare application consumer services",
      );
    }
  }

  const envLines = [];
  const resolvedSecrets = [];
  for (const [propertyName, propertySpec] of Object.entries(
    manifest.properties,
  )) {
    if (!/^[_A-Z][_A-Z0-9]*$/.test(propertyName)) {
      throw new Error(`Invalid deployment property name: ${propertyName}`);
    }
    if (
      !propertySpec ||
      typeof propertySpec !== "object" ||
      !("value" in propertySpec)
    ) {
      throw new Error(
        `Deployment property must contain an approved value: ${propertyName}`,
      );
    }

    const value = String(propertySpec.value);
    if (propertySpec.required === true && value === "") {
      throw new Error(`Required deployment property is empty: ${propertyName}`);
    }
    if (propertySpec.classification === "secret") {
      throw new Error(
        `Secret property value must use secret_refs: ${propertyName}`,
      );
    }
    envLines.push(`${propertyName}=${value}`);
  }

  for (const [propertyName, secretSpec] of Object.entries(
    manifest.secret_refs,
  )) {
    if (!/^[_A-Z][_A-Z0-9]*$/.test(propertyName)) {
      throw new Error(
        `Invalid deployment secret property name: ${propertyName}`,
      );
    }
    if (
      !secretSpec ||
      typeof secretSpec !== "object" ||
      !secretSpec.secret_ref
    ) {
      throw new Error(`Invalid secret reference for ${propertyName}`);
    }
    if (
      Object.prototype.hasOwnProperty.call(secretSpec, "value") ||
      Object.prototype.hasOwnProperty.call(secretSpec, "password") ||
      Object.prototype.hasOwnProperty.call(secretSpec, "token") ||
      Object.prototype.hasOwnProperty.call(secretSpec, "secret_value")
    ) {
      throw new Error(
        `Secret values are forbidden in deployment manifests: ${propertyName}`,
      );
    }

    const secretRef = secretSpec.secret_ref;
    const value = process.env[propertyName] ?? process.env[secretRef];
    if (value === undefined || value === "") {
      throw new Error(
        `Secret reference is unresolved for ${propertyName}: ${secretRef}`,
      );
    }
    resolvedSecrets.push({ propertyName, secretRef, value });
    process.env[propertyName] = value;
  }

  const safeTicketId = manifest.ticket_id.replace(/[^A-Za-z0-9_-]/g, "-");
  const tempEnvFile = `/tmp/gx-${safeTicketId}-deployment.env`;
  await writeFile(tempEnvFile, `${envLines.join("\n")}\n`, { mode: 0o600 });

  return {
    envFile: tempEnvFile,
    manifest,
    manifestPath: absoluteManifestPath,
    repositoryConfig,
    resolvedSecrets,
  };
}

async function start(
  config,
  state,
  serviceName,
  imageName,
  containerName,
  manifestPath,
  ticketId,
) {
  await verifyConstraints(config);
  const resolvedManifest = await resolveDeploymentManifest(
    config,
    manifestPath,
    ticketId,
    serviceName,
    imageName,
    containerName,
  );
  const runtimeEnvFile = resolvedManifest.envFile;

  if (resolvedManifest.manifest?.deployment_type === "component") {
    const manifestImage = resolvedManifest.manifest.image;
    const manifestImageName = `${manifestImage.repository}:${manifestImage.tag}`;
    if (imageName && manifestImageName !== imageName) {
      throw new Error("--image does not match the deployment manifest image");
    }
    imageName = manifestImageName;
    if (!containerName) {
      const safeTicketId = resolvedManifest.manifest.ticket_id
        .replace(/[^A-Za-z0-9_-]/g, "-")
        .toLowerCase();
      containerName = `${resolvedManifest.manifest.consumer_service}-${safeTicketId}`;
    }
  }

  const composeDir = path.dirname(config.workspace.compose_file);
  const rendered = await run(
    "docker",
    ["compose", "--env-file", runtimeEnvFile, "config"],
    composeDir,
  );

  let redactedRendered = rendered.stdout;
  for (const secret of resolvedManifest.resolvedSecrets ?? []) {
    redactedRendered = redactedRendered
      .split(secret.value)
      .join(`[secret_ref:${secret.secretRef}]`);
  }
  const redactedManifest = resolvedManifest.manifest
    ? JSON.stringify({
        ...resolvedManifest.manifest,
        properties: resolvedManifest.manifest.properties,
        secret_refs: Object.fromEntries(
          Object.entries(resolvedManifest.manifest.secret_refs ?? {}).map(
            ([name, spec]) => [name, { secret_ref: spec.secret_ref }],
          ),
        ),
      })
    : "";
  const hash = createHash("sha256")
    .update(redactedRendered)
    .update(redactedManifest)
    .digest("hex");

  let upArgs;
  if (resolvedManifest.manifest?.deployment_type === "infra") {
    upArgs = [
      "compose",
      "--env-file",
      runtimeEnvFile,
      "up",
      "--no-deps",
      "-d",
      ...resolvedManifest.manifest.services,
    ];
  } else if (resolvedManifest.manifest?.deployment_type === "component") {
    if (!imageName || !containerName) {
      throw new Error("Component deployment requires --image and --container");
    }
    try {
      await run("docker", ["container", "inspect", containerName], composeDir);
      await run("docker", ["stop", containerName], composeDir);
      await run(
        "docker",
        ["rename", containerName, `${containerName}-preserved`],
        composeDir,
      );
    } catch {
      // Container is not present; compose will create it.
    }

    const overridePath = "/tmp/gx-local-runtime-override.yml";
    await writeFile(
      overridePath,
      `services:\n  ${serviceName}:\n    image: ${imageName}\n    container_name: ${containerName}\n`,
    );
    upArgs = [
      "compose",
      "-f",
      config.workspace.compose_file,
      "-f",
      overridePath,
      "--env-file",
      runtimeEnvFile,
      "up",
      "--no-deps",
      "-d",
      serviceName,
    ];
  } else if (serviceName && imageName && containerName) {
    try {
      await run("docker", ["container", "inspect", containerName], composeDir);
      await run("docker", ["stop", containerName], composeDir);
      await run(
        "docker",
        ["rename", containerName, `${containerName}-preserved`],
        composeDir,
      );
    } catch {
      // Container is not present; compose will create it.
    }

    const overridePath = "/tmp/gx-local-runtime-override.yml";
    await writeFile(
      overridePath,
      `services:\n  ${serviceName}:\n    image: ${imageName}\n    container_name: ${containerName}\n`,
    );
    upArgs = [
      "compose",
      "-f",
      config.workspace.compose_file,
      "-f",
      overridePath,
      "--env-file",
      runtimeEnvFile,
      "up",
      "--no-deps",
      "-d",
      serviceName,
    ];
  } else {
    upArgs = ["compose", "--env-file", runtimeEnvFile, "up", "--build", "-d"];
    if (serviceName) upArgs.push("--no-deps", serviceName);
  }
  await run("docker", upArgs, composeDir);

  if (serviceName && containerName) {
    const running = await run(
      "docker",
      [
        "ps",
        "--filter",
        `label=com.docker.compose.service=${serviceName}`,
        "--format",
        "{{.Names}}",
      ],
      composeDir,
    );
    const actualName = running.stdout.split("\n")[0];
    if (actualName && actualName !== containerName) {
      await run("docker", ["rename", actualName, containerName], composeDir);
    }
  }

  const now = new Date().toISOString();
  const nextState = {
    ...state,
    status: serviceName ? "partial" : "running",
    active_profile: config.profile.active_profile_id,
    configuration_hash: hash,
    last_action: "started",
    last_action_at: now,
    ...(resolvedManifest.manifest
      ? {
          active_ticket: resolvedManifest.manifest.ticket_id,
          deployment_manifest: resolvedManifest.manifestPath,
          manifest_commit: resolvedManifest.manifest.revision?.manifest_commit,
          manifest_owner_confirmation:
            resolvedManifest.manifest.owner_confirmation,
        }
      : {}),
  };

  for (const [currentName, serviceState] of Object.entries(
    nextState.services ?? {},
  )) {
    if (!serviceName || currentName === serviceName) {
      nextState.services[currentName] = {
        ...serviceState,
        status: "running",
        ...(containerName ? { container: containerName } : {}),
        ...(imageName ? { image: imageName } : {}),
      };
    }
  }
  await writeYaml(statePath, nextState);
  return await status(config, nextState, serviceName);
}

async function stop(config, state, serviceName) {
  await verifyConstraints(config);
  const composeDir = path.dirname(config.workspace.compose_file);
  const stopArgs = ["compose", "--env-file", config.workspace.env_file, "stop"];
  if (serviceName) stopArgs.push(serviceName);
  await run("docker", stopArgs, composeDir);

  const now = new Date().toISOString();
  const nextState = {
    ...state,
    status: serviceName ? "partial" : "stopped",
    last_action: "stopped",
    last_action_at: now,
  };

  for (const [currentName, serviceState] of Object.entries(
    nextState.services ?? {},
  )) {
    if (!serviceName || currentName === serviceName) {
      nextState.services[currentName] = { ...serviceState, status: "stopped" };
    }
  }
  await writeYaml(statePath, nextState);
  return await status(config, nextState, serviceName);
}

async function restart(
  config,
  state,
  serviceName,
  imageName,
  containerName,
  manifestPath,
  ticketId,
) {
  await stop(config, state, serviceName);
  return start(
    config,
    state,
    serviceName,
    imageName,
    containerName,
    manifestPath,
    ticketId,
  );
}

async function verifyConstraints(config) {
  const constraints = await loadYaml(constraintsPath);
  const expected = constraints.infrastructure;
  await run("docker", ["context", "use", expected.docker_context]);
  const context = (await run("docker", ["context", "show"])).stdout;
  if (context !== expected.docker_context)
    throw new Error(
      `Docker context mismatch: expected ${expected.docker_context}, got ${context}`,
    );

  const version = await run("docker", [
    "version",
    "--format",
    "Client={{.Client.Version}} Server={{.Server.Version}}",
  ]);
  if (
    !version.stdout.includes(`Client=${expected.docker_cli}`) ||
    !version.stdout.includes(`Server=${expected.docker_engine}`)
  ) {
    throw new Error(
      `Docker version mismatch: expected CLI ${expected.docker_cli} and Engine ${expected.docker_engine}; got ${version.stdout}`,
    );
  }

  const compose = await run("docker", ["compose", "version", "--short"]);
  if (compose.stdout !== expected.docker_compose) {
    throw new Error(
      `Docker Compose mismatch: expected ${expected.docker_compose}, got ${compose.stdout}`,
    );
  }
  return expected;
}

async function findLatestDeploymentManifest(config, state) {
  const registryPath = path.join(aiRoot, ".ai-sdlc/config/repository-registry.yaml");
  const registry = await loadYaml(registryPath);

  if (state.deployment_manifest) {
    const preferred = path.isAbsolute(state.deployment_manifest)
      ? state.deployment_manifest
      : path.join(workspaceRoot, state.deployment_manifest);
    try {
      await access(preferred);
      const manifest = await loadYaml(preferred);
      if (
        manifest.environment === "local" &&
        manifest.compose_profile === config.profile.active_profile_id &&
        manifest.owner_confirmation?.approved === true
      ) {
        return preferred;
      }
    } catch {
      // Continue to repository manifest discovery.
    }
  }

  const candidates = [];
  for (const [repositoryName, repositoryConfig] of Object.entries(
    registry.application_repositories ?? {},
  )) {
    const manifestPath = path.join(repositoryConfig.path, "deployment-manifest.yaml");
    try {
      await access(manifestPath);
      const manifest = await loadYaml(manifestPath);
      if (
        manifest.repository === repositoryName &&
        manifest.environment === "local" &&
        manifest.compose_profile === config.profile.active_profile_id &&
        manifest.owner_confirmation?.approved === true
      ) {
        candidates.push({ manifestPath, manifest });
      }
    } catch {
      // Optional manifest absent or unreadable.
    }
  }

  candidates.sort((left, right) => {
    const leftId = Number(String(left.manifest.ticket_id).replace(/\D/g, "")) || 0;
    const rightId = Number(String(right.manifest.ticket_id).replace(/\D/g, "")) || 0;
    return rightId - leftId;
  });

  return candidates[0]?.manifestPath;
}

const action = process.argv[2] ?? "status";
const config = await loadYaml(configPath);
const state = await loadYaml(statePath);
const serviceName = parseServiceArg();
const imageName = parseNamedArg("--image");
const containerName = parseNamedArg("--container");
let manifestPath = parseNamedArg("--manifest");
let ticketId = parseNamedArg("--ticket");

if (!["status", "start", "stop", "restart"].includes(action)) {
  console.error(`Unsupported action: ${action}`);
  process.exit(2);
}

if (serviceName && !config.compose.services.includes(serviceName)) {
  console.error(`Unsupported Compose service: ${serviceName}`);
  process.exit(2);
}

try {
  if ((action === "start" || action === "restart") && !manifestPath) {
    manifestPath = await findLatestDeploymentManifest(config, state);
  }
  if (manifestPath && !ticketId) {
    const selectedManifest = await loadYaml(
      path.isAbsolute(manifestPath)
        ? manifestPath
        : manifestPath.startsWith("gx-")
          ? path.join(workspaceRoot, manifestPath)
          : manifestPath,
    );
    ticketId = selectedManifest.ticket_id;
  }
  await verifyConstraints(config);
  const result =
    action === "status"
      ? await status(config, state, serviceName)
      : action === "start"
        ? await start(
            config,
            state,
            serviceName,
            imageName,
            containerName,
            manifestPath,
            ticketId,
          )
        : action === "stop"
          ? await stop(config, state, serviceName)
          : await restart(
              config,
              state,
              serviceName,
              imageName,
              containerName,
              manifestPath,
              ticketId,
            );
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
