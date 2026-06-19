class Observer {
  constructor(name) {
    this.namePick = name;
  }

  updateStatus(color) {
    this.showToHelp(color);
  }

  showToHelp(color) {
    console.log(`${this.namePick}:::PING:::${color}`);
  }
}

class Subject {
  constructor() {
    this.observerList = [];
  }

  addObserver(observer) {
    this.observerList.push(observer);
  }

  notify(color) {
    this.observerList.forEach((observer) => observer.updateStatus(color));
  }
}

const subject = new Subject();
const anh = new Observer("Anh");
subject.addObserver(anh);
const thuy = new Observer("Thuy");
subject.addObserver(thuy);

subject.notify("yellow");
