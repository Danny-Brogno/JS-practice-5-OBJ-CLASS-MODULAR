import { BankAccount } from "./bankAccount.js"; 

function client() {
  // ... instantiation code from above ...
  const mySavings = new BankAccount('09844390', '09-84-43', 'Danny Brogno', 10000);

  console.log("--- Initial Check ---");
  mySavings.checkBalance(); 

  // Call the deposit method, passing an argument for the 'amount' parameter
  console.log("\n--- Deposit £1000 ---");
  mySavings.deposit(1000);  

  // Call the withdraw method, passing an argument for the 'amount' parameter
  console.log("\n--- Withdraw £100 ---");
  mySavings.withdraw(100); 

  // Check the final balance
  console.log("\n--- Final Check ---");
  mySavings.checkBalance(); 
}
client();