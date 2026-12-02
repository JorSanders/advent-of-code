import fs from "node:fs";
import path from "node:path";

let result = 0;

const lines = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .trim()
  .split("\n");

let letters = "";

lines.forEach((line) => {
  letters += line.trim();
});

const pattern = ["r", "o", "y", "g", "b", "v"];

let lastIndex = 0;

for (const letter of letters) {
  const index = pattern.indexOf(letter);
  if (index === -1) {
    throw new Error("fuck");
  }

  // 1 - 0  = 1
  //  4 - 5 = -1
  // 5 - 4 = 1
  let move = (pattern.length + index - lastIndex) % pattern.length;

  console.log(move);

  if (move === 0) {
    move = pattern.length;
  }

  // console.log(move);

  lastIndex = index;
  result += move;
}

console.log(result);
