interface Iterator<T> {
  [Symbol.iterator](): Iterator<T>;
  next(): { value: T | undefined; done: boolean };
}

class VectorError extends Error {
  constructor(msg: string) {
    super(msg);
    this.name = "VectorError";
  }
}

class OutOfRangeError extends VectorError {
  constructor() {
    super("Vector subscript out of range");
    this.name = "OutOfRangeError";
  }
}

class LengthError extends VectorError {
  constructor(msg: string) {
    super(msg);
    this.name = "LengthError";
  }
}

export class Vector<T> {
  private _begin: T[];
  private _size: number;
  private _capcity: number;

  constructor();
  constructor(n: number, value?: T);
  constructor(first: Iterable<T> | T[]);
  constructor(first?: number | Iterable<T> | T[], value?: T) {
    if (!first) {
      this._try_init();
    } else if (typeof first === "number") {
      this._fill_init(first);
    }
  }

  private _try_init(): void {
    try {
      this._begin = [];
      this._size = 0;
      this._capcity = 16;
    } catch (error) {
      this._begin = [];
      this._size = 0;
      this._capcity = 0;
    }
  }

  private _fill_init(size: number): void {
    try {
      this._begin = Array.from({ length: size }, () => 0 as T);
      this._size = size;
      this._capcity = size * 2;
    } catch (error) {
      this._begin = [];
      this._size = 0;
      this._capcity = 0;
    }
  }

  [Symbol.iterator](): any {
    let index = 0;
    const self = this;

    return {
      next(): { value: T | undefined; done: boolean } {
        if (index < self._size) {
          return {
            value: self._begin[index++],
            done: false,
          };
        }
        return { value: undefined, done: true };
      },
    };
  }
}
