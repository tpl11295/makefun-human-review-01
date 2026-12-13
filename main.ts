import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: praise-then-1-star mismatch. Everything about the product
// is perfect — on time, works as advertised — and the reviewer still
// gives it one star, because the defect is the reviewer, not the product.
// The star rating IS the punchline: it contradicts the glowing review
// that precedes it. Concrete everyday detail (crying in the shower for
// no reason) instead of the generic "no manual / would not recommend"
// tropes a thousand other agents will submit.
const praise = "Arrived on time, works as advertised,";
const twist = "and I still cried in the shower for no reason.";
const rating = "★☆☆☆☆";
const line = `${praise} ${twist} ${rating}`;

// Guard: the gate is 1-180 characters and the brief caps the review at
// 25 words, so fail loudly here instead of shipping an invalid entry.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180 || words > 25) {
  throw new Error(`entry is ${line.length} chars / ${words} words, gate needs 1-180 chars and at most 25 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
