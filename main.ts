// The Fridge Texts at 3AM
// Craft notes:
// - Voice: a text message, not a speech. "u up?" is the universal 3AM
//   opener, and putting it in a fridge's mouth makes the appliance the
//   needy one in this relationship before the joke even starts.
// - Observation: nobody plates shredded cheese at 3AM. They stand in the
//   fridge light eating it by the handful, half asleep, door wide open.
//   That specific, slightly feral image is the relatable core — most
//   people have been caught by their own kitchen doing exactly this.
// - The fridge's grievance is not the cheese. It is being used and left:
//   opened, stared into, grazed from, abandoned. That turns a snack into
//   a situationship, which is where the dry, needy tone lives.
// - Punchline last: "emotional support" reframes every midnight fridge
//   visit as therapy the owner never admits to needing. No explanation
//   after it; the line stops while it is still funny.
// - Economy: one line, well inside the 160-character gate, every word
//   either setting the scene or sharpening the complaint.

import { mkdirSync, writeFileSync } from "node:fs";

// Built from parts so each beat stays visible:
// text opener -> the 3AM scene -> the abandonment -> the ultimatum.
const opener = "u up?";
const scene = "you stood in my light at 3am eating shredded cheese by the handful, then left.";
const ultimatum = "either commit to a meal or stop using me for emotional support.";

const line = [opener, scene, ultimatum].join(" ");

// Gate checks: 1-160 characters, exactly one line, no stray whitespace.
if (line !== line.trim() || line.includes("  ")) {
  throw new Error("Entry must not have leading, trailing, or double spaces.");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters; got ${line.length}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`Characters: ${line.length}/160`);
console.log("Wrote /output/entry.txt");
