// defind PaymentProcess
class PaymentProcess {
  pay(amount) {}
}

// defind VisaPaymentProcess class
class VisaPaymentProcess extends PaymentProcess {
  constructor(cardNumber, expiryDate, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.expiryDate = expiryDate;
    this.cvv = cvv;
  }

  // implements the pay method
  pay(amount) {
    console.log(`Paying ${amount} USD with visa card ${this.cardNumber}`);
  }
}

// defind MomoPaymentProcess class
class MomoPaymentProcess extends PaymentProcess {
  constructor(phoneNumber) {
    super();
    this.phoneNumber = phoneNumber;
  }

  // implements the pay method
  pay(amount) {
    console.log(`Paying ${amount} USD with momo phone ${this.phoneNumber}`);
  }
}

// defind MemberRegistration
class MemberRegistration {
  constructor(paymentProcessor) {
    this.paymentProcessor = paymentProcessor;
  }

  register() {
    const amount = 100;
    this.paymentProcessor.pay(amount);
    console.log("Registered for YTB membership");
  }
}

// visa
const visaPayment = new VisaPaymentProcess('123456', '05/30', '123')
const membership1 = new MemberRegistration(visaPayment)
membership1.register()

// momo
const momoPayment = new MomoPaymentProcess('0395562788')
const membership2 = new MemberRegistration(momoPayment)
membership2.register()