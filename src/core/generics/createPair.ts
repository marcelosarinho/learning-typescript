export default function createPair<A = string, B = number>(arg1?: A, arg2?: B): [A, B] {
  return [
    arg1 ?? ('default' as A),
    arg2 ?? (0 as B)
  ];
}

console.log(createPair());
console.log(createPair('x'));
console.log(createPair(true, 42));