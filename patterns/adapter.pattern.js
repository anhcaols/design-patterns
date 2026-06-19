// define the VisaPaymentAdapter class

class VisaPaymentAdapter {
  constructor(momoPayment) {
    this.momoPayment = momoPayment;
  }

  // define the payWithVisa method that is required by the youtube registration process
  payWithVisa(visaPayment) {
    // convert the momo to visa
    const convertedPayment = this.convertToVisaPayment(this.momoPayment);
    // make the payment using the visa
    visaPayment.pay(convertedPayment);
  }

  // define the convertToVisaPayment method
  convertToVisaPayment(momoPayment) {
    // convert the momo to a visa
    const conversionRate = 26000; // USD to VND
    const visaAmount = momoPayment.amount / conversionRate;
    const visaPayment = {
      cardNumber: momoPayment.cardNumber,
      expiryDate: momoPayment.expiryDate,
      cvv: momoPayment.cvv,
      amount: visaAmount,
    };
    return visaPayment;
  }
}

// define the VisaPayment
class VisaPayment {
  pay(payment) {
    console.log(
      `Paying ${payment.amount} USD with Visa card ${payment.cardNumber}`,
    );
    // TODO
  }
}

// define the MomoPayment
class MomoPayment {
  constructor(cardNumber, expiryDate, cvv, visaAmount) {
    this.cardNumber = cardNumber;
    this.expiryDate = expiryDate;
    this.cvv = cvv;
    this.amount = visaAmount;
  }
}

// create a momo 
const momoPayment = new MomoPayment("123456", "05/30", "123", 26000);

// Create a momo-to-visa adapter
const visaAdapter = new VisaPaymentAdapter(momoPayment);

// create a visa payment
const visaPayment = new VisaPayment();

// Register for Youtube
visaAdapter.payWithVisa(visaPayment);
