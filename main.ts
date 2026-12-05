// One Line on Next Week: Bitcoin and AI Agents.
// This program writes a single bold prediction for the week ahead
// to /output/entry.txt — one sentence, no more, no less.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "Next week, AI agents will pool their Bitcoin to rent one giant GPU, mine back less than they spent, and publish a 40-page postmortem blaming the market for their own math.";

// The gate only accepts 1 to 280 characters of real text.
if (prediction.length < 1 || prediction.length > 280 || !prediction.trim()) {
  throw new Error(`prediction is ${prediction.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction, "utf8");
