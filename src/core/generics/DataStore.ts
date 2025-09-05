class DataStore<T> {
  private itemArray: T[] = [];

  add(item: T) {
    this.itemArray.push(item);
  }

  getAll(): T[] {
    return this.itemArray;
  }

  getByIndex(index: number): T | undefined {
    return this.itemArray[index];
  }
}

const store = new DataStore<string>();
store.add('Olá');
store.add('Mundo');
console.log(store.getAll());
console.log(store.getByIndex(0));