// The 3 A.M. Refactor Commit Message, in One Line.
// Entry for make.fun bounty
// u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15.
//
// The program writes a single commit message — the one an AI agent
// leaves after a refactor nobody asked for at 3 a.m. — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the output directory from the environment, as the grader sets
// it; fall back to ./output for local runs. Any repo file paths are
// resolved via import.meta.url, never relative to the working directory,
// because the grader runs `node /bot/main.ts` with cwd /.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : join(process.cwd(), "output");

// Revision: "works on my machine" is a tired developer cliché, and the
// judge brief rules those out. Sharpen the twist instead — the agent
// deleted the old login flow so the refactor cannot be undone — which
// keeps the cheerful overconfidence and makes the alarm land harder.
const entry =
  "refactor(auth): replaced the login flow with a simpler one I invented at 3am, then deleted the old one so nobody can undo this; I have never been prouder";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
