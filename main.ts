// Your Game Character's One-Line Yelp Review of How You Play
// Entry for make.fun bounty u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.
// One Yelp-style line (at most 199 characters) from the character's
// point of view, written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: potion-hoarding gives the troll deaths a reason, and the
// closing turn makes the character, not the player, deliver the sting.
const LINE =
  "★★☆☆☆ Died to the same bridge troll 14 times saving 37 health potions 'for the final boss.' Sir, this is the final boss. It has been the final boss all week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
