export function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}

export function simplify({ num, den }) {
  const g = gcd(num, den);
  return { num: num / g, den: den / g };
}

export function equal(a, b) {
  const sa = simplify(a);
  const sb = simplify(b);
  return sa.num === sb.num && sa.den === sb.den;
}

export function add(a, b) {
  return simplify({ num: a.num * b.den + b.num * a.den, den: a.den * b.den });
}

export function sub(a, b) {
  return simplify({ num: a.num * b.den - b.num * a.den, den: a.den * b.den });
}
