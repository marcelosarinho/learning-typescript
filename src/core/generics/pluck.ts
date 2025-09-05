export default function pluck<T, K extends keyof T>(arg1: T, arg2: K): T[K] {
  return arg1[arg2];
}

const user = { id: 1, name: 'Alice', active: true };
const name = pluck(user, 'name');
const active = pluck(user, 'active');
console.log(name, active);
// pluck(user, 'email');