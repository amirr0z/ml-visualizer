// eslint-disable-next-line @typescript-eslint/no-require-imports
const { spawnSync } = require("node:child_process");

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["next", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
  },
});

if (result.error) {
  console.error("Failed to start the GitHub Pages build:", result.error);
  process.exit(1);
}

process.exit(result.status ?? 1);
