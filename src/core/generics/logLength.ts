interface LengthRestriction {
  length: number;
}

export default function logLength<T extends LengthRestriction>(arg1: T) {
  return arg1.length;
}

console.log(logLength('hello'));
console.log(logLength([1, 2, 3]));
console.log(logLength({ length: 10, value: 'x' }));
// console.log(logLength(5));