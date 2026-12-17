// Three-step rescue for a scorched pot of rice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rescueSteps: string[] = [
  "1. Off the heat: rest pot on a cold damp towel; never stir, or char and smoke spread.",
  "2. Spoon only the pale top layer into a warm bowl, stopping well above the brown crust.",
  "3. Cover 5 minutes with white bread laid on top to absorb burnt smell; discard bread, fluff.",
];

// The damp towel buys time: residual heat stops cooking the clean layer.
function assembleRescue(steps: string[]): string {
  if (steps.length !== 3) throw new Error("exactly three steps required");
  const text = steps.join("\n");
  if (text.length > 280) throw new Error(`over cap: ${text.length}`);
  return text;
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), assembleRescue(rescueSteps), "utf8");
