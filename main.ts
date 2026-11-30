// Your Fridge's Worst Advice — make.fun entry.
// The fridge gives terrible advice in its own earnest voice: it tells its
// owner to leave raw chicken out on the counter overnight, honestly believing
// room temperature is doing the cooking — "meal prep" is its earnest rebrand
// of food poisoning. The twist is the inversion: the one appliance whose whole
// job is keeping food cold, advising against refrigeration.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Leave the chicken on the counter overnight — by morning it's halfway cooked, and honestly that's just meal prep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length}-char one-liner to /output/entry.txt`);
