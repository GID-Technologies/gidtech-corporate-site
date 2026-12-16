
import { execFileSync, execSync } from "node:child_process";

const command = process.argv[2] || "status";

function git(args, cwd = process.cwd()) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 10 * 1024 * 1024,
  }).trim();
}

function runGit(args) {
  execFileSync("git", args, {
    stdio: "inherit",
  });
}

function run(command) {
  execSync(command, {
    stdio: "inherit",
  });
}

function heading(title) {
  console.log("\n========================================");
  console.log(" GID TECHNOLOGIES | RELEASE ENGINEERING");
  console.log(` ${title}`);
  console.log("========================================\n");
}

function workingChanges(cwd = process.cwd()) {
  const output = git(
    ["status", "--porcelain=v1", "--untracked-files=all"],
    cwd,
  );

  return output
    .split(/\r?\n/)
    .filter(Boolean)
    .filter((line) => line !== "?? tsconfig.tsbuildinfo");
}

function currentBranch() {
  const branch = git(["branch", "--show-current"]);

  if (!branch) {
    throw new Error("Detached HEAD. Select a workstream branch.");
  }

  return branch;
}

function requireWorkstream() {
  const branch = currentBranch();

  if (branch === "main") {
    throw new Error(
      "This operation must run inside a workstream, not main.",
    );
  }

  return branch;
}

function requireClean() {
  const changes = workingChanges();

  if (changes.length) {
    console.log(changes.join("\n"));

    throw new Error(
      "Uncommitted work detected. Commit your work before syncing.",
    );
  }
}

function fetchProduction() {
  console.log("Fetching latest production references...");
  runGit(["fetch", "origin"]);
}

function comparison(cwd = process.cwd()) {
  const output = git(
    ["rev-list", "--left-right", "--count", "origin/main...HEAD"],
    cwd,
  );

  const [behind, ahead] = output.split(/\s+/).map(Number);

  return { behind, ahead };
}

function productionCommit() {
  return git(["rev-parse", "--short", "origin/main"]);
}

function getWorktrees() {
  const output = git(["worktree", "list", "--porcelain"]);

  return output
    .split(/\r?\n\r?\n/)
    .filter(Boolean)
    .map((block) => {
      const lines = block.split(/\r?\n/);

      return {
        path: lines
          .find((line) => line.startsWith("worktree "))
          ?.slice(9),

        head: lines
          .find((line) => line.startsWith("HEAD "))
          ?.slice(5, 12),

        branch:
          lines
            .find((line) => line.startsWith("branch "))
            ?.slice(7)
            .replace("refs/heads/", "") || "detached",
      };
    });
}

function status() {
  heading("WORKSTREAM STATUS");

  fetchProduction();

  console.log(`Production: ${productionCommit()}\n`);

  const worktrees = getWorktrees();

  for (const workspace of worktrees) {
    console.log("----------------------------------------");
    console.log(`Workspace: ${workspace.path}`);
    console.log(`Branch:    ${workspace.branch}`);
    console.log(`Commit:    ${workspace.head}`);

    try {
      const { behind, ahead } = comparison(workspace.path);
      const changes = workingChanges(workspace.path);

      console.log(`Behind production: ${behind}`);
      console.log(`Ahead of production: ${ahead}`);
      console.log(`Local changes: ${changes.length}`);

      if (behind > 0) {
        console.log("State: SYNC AVAILABLE");
      } else {
        console.log("State: PRODUCTION BASE INCLUDED");
      }

      if (changes.length > 0) {
        console.log("Workspace: ACTIVE LOCAL WORK");
      } else {
        console.log("Workspace: CLEAN");
      }
    } catch {
      console.log("State: INSPECTION UNAVAILABLE");
    }
  }

  console.log("\nNo application source files modified.");
}

function sync() {
  heading("SAFE WORKSTREAM SYNCHRONIZATION");

  const branch = requireWorkstream();

  requireClean();
  fetchProduction();

  const before = comparison();

  console.log(`Workspace: ${branch}`);
  console.log(`Production: ${productionCommit()}`);
  console.log(`Behind: ${before.behind}`);
  console.log(`Ahead: ${before.ahead}\n`);

  if (before.behind === 0) {
    console.log("PASS: Latest production base already included.");
    return;
  }

  console.log("Integrating production into current workstream...");

  try {
    runGit([
      "merge",
      "--no-edit",
      "--no-autostash",
      "origin/main",
    ]);
  } catch {
    throw new Error(
      "Integration stopped. Inspect git status. " +
        "No automatic conflict resolution was attempted.",
    );
  }

  const after = comparison();

  if (after.behind !== 0) {
    throw new Error("Production synchronization is incomplete.");
  }

  console.log("\nPASS: Workstream synchronized.");
  console.log(`Behind production: ${after.behind}`);
  console.log(`Ahead of production: ${after.ahead}`);
  console.log("Other worktrees were not modified.");
}

function verify() {
  heading("RELEASE VERIFICATION");

  requireWorkstream();
  fetchProduction();

  const { behind } = comparison();

  if (behind > 0) {
    throw new Error(
      `Workstream is ${behind} commit(s) behind production. ` +
        "Synchronize before verification.",
    );
  }

  const changes = workingChanges();

  if (changes.length) {
    console.log(
      "NOTICE: Testing local working changes, not a committed release.",
    );
  }

  const checkedProduction = git(["rev-parse", "origin/main"]);

  console.log("\n[1/3] Installing locked dependencies...");
  run("npm ci");

  console.log("\n[2/3] Production build...");
  run("npm run build");

  console.log("\n[3/3] TypeScript verification...");
  run("npx --no-install tsc --noEmit");

  fetchProduction();

  if (git(["rev-parse", "origin/main"]) !== checkedProduction) {
    throw new Error(
      "Production changed during verification. Synchronize and verify again.",
    );
  }

  console.log("\n========================================");
  console.log(" PASS: LOCAL RELEASE VERIFICATION");
  console.log("========================================");
  console.log(`Production base: ${productionCommit()}`);
  console.log("Dependencies: PASS");
  console.log("Production build: PASS");
  console.log("TypeScript: PASS");
  console.log("Automatic deployment: NOT PERFORMED");
  console.log("GitHub integration checks still required.");
}

try {
  git(["rev-parse", "--is-inside-work-tree"]);

  switch (command) {
    case "status":
      status();
      break;

    case "sync":
      sync();
      break;

    case "verify":
      verify();
      break;

    default:
      throw new Error(`Unknown command: ${command}`);
  }
} catch (error) {
  console.error("\nGID RELEASE GUARD: STOPPED");
  console.error(error.message);
  process.exitCode = 1;
}
