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

async function status(config, state) {
  await verifyConstraints(config);
  const composeDir = path.dirname(config.workspace.compose_file);
  const { stdout: ps } = await run(
    "docker",
    [
      "compose",
      "--env-file",
      config.workspace.env_file,
      "ps",
      "--format",
      "json",
    ],
    composeDir,
  );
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

  for (const [serviceName, serviceState] of Object.entries(nextState.services ?? {})) {
    const containerName = serviceState.container;
    const container = containers.find((item) => item.Name === containerName);
    nextState.services[serviceName] = {
      ...serviceState,
      status: container ? (container.State === "running" ? "running" : "stopped") : "stopped",
    };
  }
  await writeYaml(statePath, nextState);
  return { ok: true, status: nextState.status, containers };
}

async function start(config, state) {
  await verifyConstraints(config);
  const composeDir = path.dirname(config.workspace.compose_file);
  const rendered = await run(
    "docker",
    ["compose", "--env-file", config.workspace.env_file, "config"],
    composeDir,
  );
  const hash = createHash("sha256").update(rendered.stdout).digest("hex");
  await run(
    "docker",
    ["compose", "--env-file", config.workspace.env_file, "up", "--build", "-d"],
    composeDir,
  );

  const now = new Date().toISOString();
  const nextState = {
    ...state,
    status: "running",
    active_profile: config.profile.active_profile_id,
    configuration_hash: hash,
    last_action: "started",
    last_action_at: now,
  };

  for (const [serviceName, serviceState] of Object.entries(nextState.services ?? {})) {
    nextState.services[serviceName] = { ...serviceState, status: "running" };
  }
  await writeYaml(statePath, nextState);
  return { ok: true, action: "started", configurationHash: hash };
}

async function stop(config, state) {
  await verifyConstraints(config);
  const composeDir = path.dirname(config.workspace.compose_file);
  await run(
    "docker",
    ["compose", "--env-file", config.workspace.env_file, "stop"],
    composeDir,
  );

  const now = new Date().toISOString();
  const nextState = {
    ...state,
    status: "stopped",
    last_action: "stopped",
    last_action_at: now,
  };

  for (const [serviceName, serviceState] of Object.entries(nextState.services ?? {})) {
    nextState.services[serviceName] = { ...serviceState, status: "stopped" };
  }
  await writeYaml(statePath, nextState);
  return { ok: true, action: "stopped" };
}

async function restart(config, state) {
  await stop(config, state);
  return start(config, state);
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

if (!["status", "start", "stop", "restart"].includes(action)) {
  console.error(`Unsupported action: ${action}`);
  process.exit(2);
}

try {
  await verifyConstraints(config);
  const result =
    action === "status"
      ? await status(config, state)
      : action === "start"
        ? await start(config, state)
        : action === "stop"
          ? await stop(config, state)
          : await restart(config, state);
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
