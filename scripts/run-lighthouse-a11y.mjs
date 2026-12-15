import { spawn } from "child_process";
import { readFileSync, unlinkSync, existsSync } from "fs";

(async () => {
  console.log("Starting next server on port 3099...");
  const srv = spawn("npx", ["next", "start", "-p", "3099"], { stdio: "ignore", shell: true });
  await new Promise((r) => setTimeout(r, 3500));

  const reportFile = "research/qa-reports/lh-mobile-a11y-check.json";
  if (existsSync(reportFile)) unlinkSync(reportFile);

  console.log("Running Lighthouse mobile accessibility audit...");
  const lh = spawn(
    "npx",
    [
      "lighthouse",
      "http://localhost:3099",
      "--only-categories=accessibility",
      "--output=json",
      `--output-path=${reportFile}`,
      "--chrome-flags='--headless --no-sandbox'",
      "--form-factor=mobile",
      "--screenEmulation.mobile",
      "--quiet",
    ],
    { stdio: "inherit", shell: true }
  );

  lh.on("close", (code) => {
    srv.kill();
    if (existsSync(reportFile)) {
      const data = JSON.parse(readFileSync(reportFile, "utf8"));
      const score = Math.round((data.categories.accessibility.score || 0) * 100);
      console.log(`\n================================`);
      console.log(`Lighthouse Mobile Accessibility Score: ${score}/100`);
      console.log(`================================\n`);
      if (score < 100) {
        console.error("FAIL: Accessibility score is below 100!");
        process.exitCode = 1;
      }
    } else {
      console.error("FAIL: Lighthouse report was not generated.");
      process.exitCode = 1;
    }
  });
})();
