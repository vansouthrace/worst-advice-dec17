// The Noise Fixed Itself
//
// Joke structure, in three beats:
//   1. Setup: familiar parental car advice, quoted so the bad idea has a
//      clear source and the narrator clearly followed it by doing nothing.
//   2. Reversal: "so my car did" pretends the advice worked, which makes
//      the reader lean in for the catch.
//   3. Cost and punchline: a specific $2,400 transmission bill proves the
//      damage, then the last word, "quiet," resolves the opening noise in
//      the worst way possible. The driveway is silent because the car is
//      effectively parked for good.
//
// Why it competes: concrete advice, concrete money, no vague sentiment,
// and the laugh is timed to the final syllable rather than spent early.

import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "'That noise will fix itself,' Dad said, so my car did: a $2,400 transmission later, my driveway is finally quiet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
