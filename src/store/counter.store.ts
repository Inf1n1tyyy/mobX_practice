import { makeAutoObservable } from "mobx";

class CounterStore {
  constructor() {
    makeAutoObservable(this);
  }

  private _count = 0;
  savedCount: null | number = null;

  get count() {
    return this._count;
  }

  get total() {
    return this.count * 3;
  }

  set count(value: number) {
    if (value < 0) {
      this._count = 0;
    } else if (value > 20) {
      this._count = 20;
    } else {
      this._count = value;
    }
  }

  increment = (value: number) => {
    this.count = this.count + value;
  };

  decrement = (value: number) => {
    this.count = this.count - value;
  };

  saveCount = () => {
    this.savedCount = this.count;
  };

  removeSaveCount = () => {
    this.savedCount = null;
  };
}

export default new CounterStore();
