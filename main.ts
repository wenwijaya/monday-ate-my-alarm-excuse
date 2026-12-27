// Monday Ate My Alarm: one funny excuse line, 160 characters or fewer.
//
// The joke, in one breath: the alarm clock did not merely fail, it left.
// It filed for divorce before seven, took the snooze button and the keys
// with it, and somehow won custody of the dignity too. Every disaster in
// the line is the alarm's fault, which is exactly where Monday blame
// belongs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE: string =
  "Sorry I'm late — my alarm filed for divorce at 6:58 a.m. and took the snooze button, my keys, and custody of my dignity.";

function outputDir(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const line: string = EXCUSE.trim();
  if (line.length === 0 || line.length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("excuse must be exactly one line");
  }
  const dir: string = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
