import { simplify, add, sub } from "./fractions";

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateProblem() {
  const a = { num: randInt(1, 9), den: randInt(2, 10) };
  const b = { num: randInt(1, 9), den: randInt(2, 10) };
  const type = ["add", "sub", "simplify"][Math.floor(Math.random() * 3)];

  if (type === "simplify") {
    const mult = randInt(2, 4);
    const frac = { num: a.num * mult, den: a.den * mult };
    return { type, question: frac, answer: simplify(frac) };
  }
  const answer = type === "add" ? add(a, b) : sub(a, b);
  return { type, a, b, answer };
}
