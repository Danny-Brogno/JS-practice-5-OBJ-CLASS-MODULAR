export class BankAccount  {
  constructor(accountNumber, sortCode, accountHolder, balance) {
    this.accountNumber = accountNumber;
    this.sortCode = sortCode;
    this.accountHolder = accountHolder;
    this.balance = balance;
  }
  
  // 1) Deposit Method START
  deposit(amount) {
    if (amount > 0) {
      this.balance += amount; 
      console.log(`Deposited: £${amount}. New balance: £${this.balance}`);
      return true;
    } else {
      console.log("Deposit amount must be positive.");
      return false;
    }
  }
  // 1) Deposit Method END
  
  // 2) Withdraw Method START
  withdraw(amount) {
    if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
      return false;
    }
    
    if (this.balance >= amount) {
      this.balance -= amount; 
      console.log(`Withdrew: $${amount}. New balance: £${this.balance}`);
      return true;
    } else {
      console.log(`Insufficient funds. Current balance: £${this.balance}`);
      return false;
    }
  }
  // 2) Withdraw Method END
  
  // 3) Check Balance Method START
  checkBalance() {
    console.log(`The current balance for account ${this.accountNumber} of ${this.accountHolder} is: £${this.balance}`);
    return this.balance;
  }
  // 3) Check Balance Method END
  
}

// ----------------------------

/* INIT */
function init () {
};

$(document).ready(init);