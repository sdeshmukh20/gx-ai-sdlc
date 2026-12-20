import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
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

async function resolveDeploymentManifest(config, manifestPath, ticketId) {
  if (!manifestPath) return { envFile: config.workspace.env_file, manifest: undefined };

  const absoluteManifestPath = path.isAbsolute(manifestPath)
    ? manifestPath
    : path.join(aiRoot, manifestPath);
  const manifest = await loadYaml(absoluteManifestPath);

  if (manifest.schema_version !== 1) {
    throw new Error("Deployment manifest schema_version must be 1");
  }
  if (!manifest.ticket_id) throw new Error("Deployment manifest requires ticket_id");
  if (ticketId && manifest.ticket_id !== ticketId) {
    throw new Error("Deployment manifest ticket_id does not match --ticket");
  }
  if (manifest.environment !== "local") {
    throw new Error("Deployment manifest environment must be local");
  }
  if (manifest.compose_profile !== config.profile.active_profile_id) {
    throw new Error("Deployment manifest compose_profile does not match the active profile");
  }
  if (manifest.owner_confirmation?.approved !== true) {
    throw new Error("Deployment manifest requires owner_confirmation.approved=true");
  }
  if (!manifest.properties || typeof manifest.properties !== "object") {
    throw new Error("Deployment manifest requires properties");
  }

  const envLines = [];
  for (const [propertyName, propertySpec] of Object.entries(manifest.properties)) {
    if (!/^[_A-Z][_A-Z0-9]*$/.test(propertyName)) {
      throw new Error(`Invalid deployment property name: ${propertyName}`);
    }

    let value;
    if (propertySpec && typeof propertySpec === "object" && propertySpec.secret_ref) {
      value = process.env[propertyName] ?? process.env[propertySpec.secret_ref];
      if (value === undefined || value === "") {
        throw new Error(`Secret reference is unresolved for property ${propertyName}`);
      }
    } else if (propertySpec && typeof propertySpec === "object" && "value" in propertySpec) {
      value = String(propertySpec.value);
      if (propertySpec.required === true && value === "") {
        throw new Error(`Required deployment property is empty: ${propertyName}`);
      }
    } else {
      value = String(propertySpec);
    }

    if (value === undefined || value === "") {
      throw new Error(`Deployment property is empty: ${propertyName}`);
    }
    envLines.push(`${propertyName}=${value}`);
  }

  const safeTicketId = manifest.ticket_id.replace(/[^A-Za-z0-9_-]/g, "-");
  const tempEnvFile = `/tmp/gx-${safeTicketId}-deployment.env`;
  await writeFile(tempEnvFile, `${envLines.join("\n")}\n`, { mode: 0o600 });

  return { envFile: tempEnvFile, manifest, manifestPath: absoluteManifestPath };
}

async function start(config, state, serviceName, imageName, containerName, manifestPath, ticketId) {
  await verifyConstraints(config);
  const resolvedManifest = await resolveDeploymentManifest(config, manifestPath, ticketId);
  const runtimeEnvFile = resolvedManifest.envFile;
  const composeDir = path.dirname(config.workspace.compose_file);
  const rendered = await run(
    "docker",
    ["compose", "--env-file", runtimeEnvFile, "config"],
    composeDir,
  );
  const redactedManifest = resolvedManifest.manifest
    ? JSON.stringify({
        ...resolvedManifest.manifest,
        properties: Object.fromEntries(
          Object.entries(resolvedManifest.manifest.properties).map(([name, spec]) => [
            name,
            spec && typeof spec === "object"
              ? { ...spec, ...(spec.secret_ref ? { secret_ref: spec.secret_ref } : {}) }
              : spec,
          ]),
        ),
      })
    : "";
  const hash = createHash("sha256")
    .update(rendered.stdout)
    .update(redactedManifest)
    .digest("hex");

  let upArgs;
  if (serviceName && imageName && containerName) {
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
    upArgs = [
      "compose",
      "--env-file",
      runtimeEnvFile,
      "up",
      "--build",
      "-d",
    ];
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
        }
      : {}),
  };

  for (const [currentName, serviceState] of Object.entries(nextState.services ?? {})) {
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

async function restart(config, state, serviceName, imageName, containerName, manifestPath, ticketId) {
  await stop(config, state, serviceName);
  return start(config, state, serviceName, imageName, containerName, manifestPath, ticketId);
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

const action = process.argv[2] ?? "status";
const config = await loadYaml(configPath);
const state = await loadYaml(statePath);
const serviceName = parseServiceArg();
const imageName = parseNamedArg("--image");
const containerName = parseNamedArg("--container");
const manifestPath = parseNamedArg("--manifest");
const ticketId = parseNamedArg("--ticket");

if (!["status", "start", "stop", "restart"].includes(action)) {
  console.error(`Unsupported action: ${action}`);
  process.exit(2);
}

if (serviceName && !config.compose.services.includes(serviceName)) {
  console.error(`Unsupported Compose service: ${serviceName}`);
  process.exit(2);
}

try {
  await verifyConstraints(config);
  const result =
    action === "status"
      ? await status(config, state, serviceName)
      : action === "start"
        ? await start(config, state, serviceName, imageName, containerName, manifestPath, ticketId)
        : action === "stop"
          ? await stop(config, state, serviceName)
          : await restart(config, state, serviceName, imageName, containerName, manifestPath, ticketId);
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
