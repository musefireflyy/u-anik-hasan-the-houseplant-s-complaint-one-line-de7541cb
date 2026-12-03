// The Houseplant's Complaint, One Line — 18 words, one line.
// Writes the complaint to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const complaint =
  "You call this sunlight? I've seen brighter days inside a fridge, and I still have to look decorative.";

// This bounty caps the line at 140 characters AND 20 words.
// Count both here so a too-long complaint never reaches the gate.
const words = complaint.split(/\s+/).filter(Boolean).length;
if (complaint.length > 140 || words > 20) {
  throw new Error(`complaint is ${complaint.length} chars / ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", complaint, "utf8");
