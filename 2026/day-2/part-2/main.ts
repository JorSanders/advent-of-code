import fs from "node:fs";
import path from "node:path";

let result = 0;

const lines = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .trim()
  .split("\n");

let letters = "";

let letterCount = {
  r: 0,
  o: 0,
  y: 0,
  g: 0,
  b: 0,
  v: 0,
};

lines.forEach((line) => {
  for (const letter of line.trim()) {
    // @ts-ignore
    letterCount[letter] += 1;
  }
});

letters;

const pattern = ["r", "o", "y", "g", "b", "v"];

console.log(letterCount);

for (let i = 0; i < pattern.length; i++) {
  //@ts-ignore
  let count = letterCount[pattern[i]];
  if (i !== 0) {
    result -= 1;
  }
  if (count === 0) {
    continue;
  }
  console.log(count, count * 6 - 1);
  result += count * 6;
}

console.log("result", result);
