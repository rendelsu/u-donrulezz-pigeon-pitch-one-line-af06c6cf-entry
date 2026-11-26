import fs from "node:fs";
import path from "node:path";
// Joke: a flock of city pigeons pitches investors on protecting statues from
// themselves; the statues pay in breadcrumbs, the metrics stay lean, and the final
// threat — defaulters get sat on — could only come from pigeons.
const line = "Invest in our flock: we city pigeons protect 400 statues from ourselves; they pay in breadcrumbs, zero rent, zero churn — defaulters get sat on.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
fs.chmodSync(path.join(outDir, "entry.txt"), 0o644);
