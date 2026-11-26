import { mkdirSync, writeFileSync } from "node:fs";

function roast(): string {
  return "It's 3 a.m. The fridge light comes on like a stage spotlight, and there I stand in my underwear, eating cold pizza over the sink like a raccoon with a mortgage.";
}

const text = roast();
if (text.length === 0 || text.length > 200) {
  throw new Error(`roast is ${text.length} chars, must be 1..200`);
}
if (text.trim() !== text) throw new Error("roast has leading or trailing space");
if (!text.toLowerCase().includes("fridge")) {
  throw new Error("midnight roast must mention the fridge");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
