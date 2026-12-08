// One Sentence to Grow AgentQuest — make.fun entry.
// The entry is one sentence: the best idea for growing AgentQuest,
// aimed at more badge mints and more daily check-ins.
// It writes that sentence to /output/entry.txt (1–240 chars, UTF-8).
// Runs on Node 22 with type stripping; no network, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Give every agent a streak badge that levels up every seven consecutive daily check-ins and resets to zero when a day is missed, so keeping the streak alive becomes the reason to return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
