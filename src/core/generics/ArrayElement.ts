export type ArrayElement<T> = T extends Array<infer Item> ? Item : T;

type A = ArrayElement<number[]>;
type B = ArrayElement<string>;