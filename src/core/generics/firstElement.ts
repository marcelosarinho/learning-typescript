export default function firstElement<T>(arg: T[]): T | undefined {
  return arg.length > 0 ? arg[0] : undefined;
}

console.log(firstElement(['a', 'b', 'c']));
console.log(firstElement([1, 2, 3]));
console.log(firstElement([]));