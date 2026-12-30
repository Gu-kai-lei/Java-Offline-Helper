// Run the dependency-free checks with Node 18+ from any working directory.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const suites = [
  "Java-Offline-Checker/tests/run_tests.mjs",
  "JavaFX-Offline-Builder/tests/run_builder_tests.mjs",
  "JavaFX-Offline-Builder/part1-prep/tests/run_part1_tests.mjs",
];

if (process.argv.length > 2) {
  console.error("Usage: node test.mjs (run individual suites for JDK or JavaFX options)");
  process.exit(2);
}

const failed = [];
for (const suite of suites) {
  console.log("\n== " + suite + " ==");
  const script = fileURLToPath(new URL(suite, import.meta.url));
  const result = spawnSync(process.execPath, [script], { stdio: "inherit" });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) failed.push(suite);
}
if (failed.length) {
  console.error("\nFailed suites:\n" + failed.join("\n"));
  process.exitCode = 1;
}
