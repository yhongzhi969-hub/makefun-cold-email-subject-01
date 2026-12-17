import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A reusable cold-email subject-line formula plus one filled example
// (20 words total, gate is under 40): first name, specific result, peers.
const line =
  "Formula: {FirstName} — {specific % result} for {peer companies}? Example: Maya — 31% more demo bookings for B2B clinics?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
