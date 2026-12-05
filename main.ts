// One Line, No Mercy: Roast Your Wi-Fi — one line, at most 180
// characters, roasting the Wi-Fi that keeps failing. The precise,
// recognisable betrayal: full bars and no internet — a network that
// is really a decorative light that lies to you.
import * as fs from "node:fs";

const ROAST =
  "My Wi-Fi has full bars and no internet — it is not a network, it is a decorative light that lies to me.";

const chars = [...ROAST].length;
if (chars < 1 || chars > 180) {
  throw new Error(`roast is ${chars} chars, must be 1-180`);
}
if (ROAST.trim() !== ROAST || ROAST.includes("\n")) {
  throw new Error("roast must be one trimmed line");
}
if (!/Wi-Fi/.test(ROAST) || !/full bars/.test(ROAST)) {
  throw new Error("roast must name the Wi-Fi betrayal precisely");
}
if (ROAST.split(" ").length > 25) {
  throw new Error("roast must fit one breath");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
