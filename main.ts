import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input).find((f) => f.endsWith(".in"));
const data = fs.readFileSync(`${input}/${name}`);
data.forEach((c, i) => {
  if ((c > 64 && c < 91) || (c > 96 && c < 123)) data[i] = c ^ 32;
});
fs.writeFileSync(`${output}/${name.slice(0, -3)}.out`, data);
