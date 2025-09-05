export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
}

type User = { 
  id: number; 
  profile: { name: string; age: number } 
};

type PartialUser = DeepPartial<User>;

const userPartial: PartialUser = {
  profile: { name: 'Alice' }
};