class Leader {
  receiveRequest(offer) {
    console.log(`Leader said::OK::${offer}`);
  }
}

class Secretary {
  constructor() {
    this.leader = new Leader();
  }

  receiveRequest(offer) {
    this.leader.receiveRequest(offer);
  }
}

class Developer {
  constructor(offer) {
    this.offer = offer;
  }

  applyFor(target) {
    target.receiveRequest(this.offer);
  }
}

const dev = new Developer("Anh Cao upto 1K USD");
const secretary = new Secretary();

dev.applyFor(secretary);
