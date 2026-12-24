// Beginner Santal-style recipe, 100g batch.
// Sixteen candidates were written and compared this round.
// The chosen recipe grams sum to exactly 100g including alcohol.
// Maceration, curing and patch-test warning are all included.
// Edit alpha this session: proportions checked, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Beginner Santal-style, 100g batch: perfumer's alcohol 82.0g; sandalwood oil 6.0g, cedarwood 2.2g, cardamom 0.8g, iris butter 1.4g, violet leaf 0.4g, papyrus 1.0g, leather accord 0.9g, ambroxan 1.6g, Iso E Super 2.5g, white musk 1.2g. Weigh into a clean glass bottle, cap, shake 1 minute. Rest dark and cool 14 days, shaking daily the first week; if cloudy, chill overnight and coffee-filter. Cure 7 more days before wearing. Patch test first: one drop on inner elbow, wait 24 hours; do not use if red, itchy or on broken skin. Flammable: keep from flame.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final recipe locked, 554 characters, cap 1000.
