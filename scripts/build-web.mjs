import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));

// A deploy build must never depend on a live CMS. The committed JSON fixtures
// in data/mock are the reviewed snapshot; Strapi is read only after deploy.
const child = spawn(process.execPath, [nextCli, "build"], {
  env: {
    ...process.env,
    CONTENT_SOURCE: "mock",
    NACENCOMM_BUILD: "1",
  },
  stdio: "inherit",
});

child.once("error", (error) => {
  console.error(`Could not start Next.js build: ${error.message}`);
  process.exitCode = 1;
});

child.once("exit", (code, signal) => {
  if (signal) {
    console.error(`Next.js build terminated by ${signal}.`);
    process.exitCode = 1;
    return;
  }
  process.exitCode = code ?? 1;
});
