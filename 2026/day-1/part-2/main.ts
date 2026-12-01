import fs from "node:fs";

let result: any;

const lines = fs
  .readFileSync("2026/day-1/part-1/input.txt", "utf-8")
  .trim()
  .split("\n");

const numbers: Map<number, number> = new Map();

lines.forEach((line) => {
  const nOnLine = parseInt(line);
  const a = numbers.get(nOnLine) ?? 0;
  numbers.set(nOnLine, a + 1);
});

result = Array.from(numbers.entries())
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3)
  .map((x) => x[0])
  .reduce((acc, cur) => acc * cur, 1);

console.log(result);
