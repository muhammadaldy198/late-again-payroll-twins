import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One payroll incident, reported straight-faced.

const line =
  "Sorry I'm late — at 8:12 payroll paid me twice, and I spent twenty minutes proving I'm not twins.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
