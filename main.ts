// 47-tabs-one-typo — entry for make.fun's
// "47 Tabs, One Typo" bounty.
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I opened 47 tabs to fix one typo — tab 31 looked guilty, tab 7 had motive, and the rest refused to talk without a lawyer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
