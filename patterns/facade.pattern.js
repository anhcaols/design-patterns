class Discount {
  static RATE = 0.1; // giảm 10%

  calc(value) {
    return value * (1 - Discount.RATE);
  }
}

class Shipping {
  calc() {
    return 5;
  }
}

class Fees {
  static VAT_RATE = 0.05;

  calc(value) {
    return value * (1 + Fees.VAT_RATE);
  }
}

class ShoppingFacadePatern {
  constructor() {
    this.discound = new Discount();
    this.shipping = new Shipping();
    this.fees = new Fees();
  }

  calc(price) {
    price = this.discound.calc(price);
    console.log(`Discount::${price}`);
    price = this.fees.calc(price);
    console.log(`Fees::${price}`);
    price += this.shipping.calc();

    return price;
  }
}

function buy(price) {
  const shoppeFacadePattern = new ShoppingFacadePatern();
  console.log(`Price::${shoppeFacadePattern.calc(price)}`);
}

buy(120000);
