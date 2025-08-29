let data = [];
let instance;
export class dataStore {
  constructor() {
    console.log(instance);
    if (instance) return instance;

    instance = this;
  }
  getData() {
    return data;
  }

  getInstance() {
    return this;
  }

  addData(newData) {
    data.push(newData);
  }
}
