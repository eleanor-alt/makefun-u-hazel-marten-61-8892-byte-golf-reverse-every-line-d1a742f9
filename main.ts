import fs from "node:fs";
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const [file] = fs.readdirSync(input);
let text = fs.readFileSync(`${input}/${file}`, "utf8");
if (text && !text.endsWith("\n")) text += "\n";
const answer = text.split("\n").map(line => [...line].reverse().join("")).join("\n");
fs.writeFileSync(`${output}/${file.slice(0, -2)}out`, answer);
