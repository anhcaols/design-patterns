class Order {
  constructor(userId) {
    this.userId = userId;
    this.createdAt = Date.now();
    this.products = [];
  }
}

class OrderManager {
  constructor() {
    this.order = null;
  }

  // create order
  createOrder(userId) {
    this.order = new Order(userId);
    return this.order;
  }

  // add product
  addProduct(product) {
    this.order.products.push(product);
  }

  // get order
  getOrder() {
    return this.order;
  }

  isValid() {
    return !!this.order.products.length;
  }

  // send mail
  sendOrder() {
    if (this.isValid()) {
      this.orderSendMail = new SendMailOrder();
      return this.orderSendMail.sendMail(this.order);
    }
    return "--";
  }
}

class SendMailOrder {
  sendMail(order) {
    console.log("Send mail::", order);
    return "--";
  }
}

const orderManager = new OrderManager();
orderManager.createOrder("userId-001");
orderManager.addProduct({
  productId: 100,
  quantity: 1,
  unit: "USD",
});
orderManager.addProduct({
  productId: 101,
  quantity: 2,
  unit: "USD",
});

console.log(`Order::`, orderManager.getOrder());
console.log(`Send mail order::`, orderManager.sendOrder());