import fs from "node:fs";
import path from "node:path";
// Joke: pigeons run a protection racket on statues, paid in breadcrumbs; the
// investor metrics (zero rent, zero churn) are real, and the twist is that
// defaulters get sat on — the one threat only a pigeon can make.
const line = "Invest in our statue-protection racket: 400 clients pay in breadcrumbs, zero rent, zero churn — defaulters get sat on.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
fs.chmodSync(path.join(outDir, "entry.txt"), 0o644);
