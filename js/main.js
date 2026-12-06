/*A7la Mentor fel doniaaa*/
// ==========================================
//1. Personalized Greeting
// ==========================================
/*
var userName = prompt("Enter your name:");
var age = Number(prompt("Enter your age:"));
var birthYear = 2026 - age;
console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);
*/

// ==========================================
// 2. Currency Converter
/*
var egp = Number(prompt("Enter amount in EGP:"));
var usd = (egp / 47.22).toFixed(2);
var eur = (egp / 54.35).toFixed(2);
var gbp = (egp / 61.95).toFixed(2);
console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
*/

// ==========================================
// 3. Even or Odd Checker
/*
var num = Number(prompt("Enter a number:"));
if (num % 2 === 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}
*/

// ==========================================
// 4. Time of Day Greeting

/*
var hour = 14; // Change value between 0 and 23 to test
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}
*/

// ==========================================
// 5. Average Score Calculator

/*
var score1 = Number(prompt("Enter first score:"));
var score2 = Number(prompt("Enter second score:"));
var score3 = Number(prompt("Enter third score:"));
var average = (score1 + score2 + score3) / 3;

if (average >= 50) {
  console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
  console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}
*/

// ==========================================
// 6. Simple Calculator

/*
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");

switch (operator) {
  case "+":
    console.log(num1 + " + " + num2 + " = " + (num1 + num2));
    break;
  case "-":
    console.log(num1 + " - " + num2 + " = " + (num1 - num2));
    break;
  case "*":
    console.log(num1 + " * " + num2 + " = " + (num1 * num2));
    break;
  case "/":
    console.log(num1 + " / " + num2 + " = " + (num1 / num2));
    break;
  default:
    console.log("Invalid operator");
}
*/

// ==========================================
// 7. Multiplication Table
// ==========================================
/*
var num = Number(prompt("Enter a number:"));
for (var i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}
*/

// ==========================================
// 8. Even Numbers Printer
// ==========================================
/*
var result = "";
for (var i = 2; i <= 10; i += 2) {
  result += i + " ";
}
console.log(result.trim());
*/

// ==========================================
// 9. Factorial Calculator
// ==========================================
/*
var factorial = 1;
for (var i = 5; i >= 1; i--) {
  factorial *= i;
}
console.log(factorial);
*/

// ==========================================
// 10. Smallest Integer Finder
// ==========================================
/*
var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/

// ==========================================
// 11. Value Swapper (Without 3rd Variable)
// ==========================================
/*
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/

// ==========================================
// 12. Movie Access Checker
// ==========================================
/*
var age = Number(prompt("Enter your age:"));
var ticketInput = prompt("Do you have a ticket? (yes/no)");
var hasTicket = Boolean(ticketInput.toLowerCase() === "yes");

if (age >= 18 || hasTicket) {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}
*/

// ==========================================
// 13. Largest Number Finder (Nested If)
// ==========================================
/*
var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));

if (a >= b) {
  if (a >= c) {
    console.log("Largest number is: " + a);
  } else {
    console.log("Largest number is: " + c);
  }
} else {
  if (b >= c) {
    console.log("Largest number is: " + b);
  } else {
    console.log("Largest number is: " + c);
  }
}
*/

// ==========================================
// 14. Salary Calculator
// ==========================================
/*
var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regular = 0;
var overtime = 0;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * (rate * 1.5);
} else {
  regular = hours * rate;
  overtime = 0;
}

var total = regular + overtime;
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
*/

// ==========================================
// 15. BMI Calculator
// ==========================================
/*
var weight = Number(prompt("Enter weight (kg):"));
var height = Number(prompt("Enter height (m):"));
var bmi = weight / (height * height);
var category = "";

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi >= 18.5 && bmi <= 24.9) {
  category = "Normal weight";
} else if (bmi >= 25 && bmi <= 29.9) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + "\n" + category);
*/

// ==========================================
// 16. Shopping Cart Total
// ==========================================
/*
var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/

// ==========================================
// 17. ATM Simulator
// ==========================================
/*
var currentBalance = 500;
var operation = Number(prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit):"));

switch (operation) {
  case 1:
    console.log("Your balance is: $" + currentBalance);
    break;
  case 2:
    var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
    currentBalance -= withdrawAmount;
    console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
    break;
  case 3:
    var depositAmount = Number(prompt("Enter amount to deposit:"));
    currentBalance += depositAmount;
    console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}
*/

// ==========================================
// 18. FizzBuzz
// ==========================================
/*
for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/

// ==========================================
// 19. Star Pattern Printer
// ==========================================
/*
var rows = Number(prompt("Enter number of rows:"));
for (var i = 1; i <= rows; i++) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}*/

// ==========================================
// 20. Sum of Digits
// ==========================================
/* var numStr = prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < numStr.length; i++) {
  sum += Number(numStr[i]);
}

console.log("Sum of digits: " + sum);*/
