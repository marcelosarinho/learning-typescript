export default function mergeObjects<A, B>(arg1: A, arg2: B): A & B {
  return { ...arg1, ...arg2 };
}

const merged = mergeObjects({ id: 1 }, { name: 'Teste' });
console.log(merged);