// ==================================================
// 1. Personalized Greeting
// ==================================================
/*
var name = window.prompt('Enter your name:');
var age = +window.prompt('Enter your age:');

function getBirthYear(x) {
    var year = 2026 - x;
    return year;
}

var birthYear = getBirthYear(age);

console.log(
    'Hello ' + name + '! You are ' + age +
    ' years old and you were born around ' + birthYear
);
*/

// ==================================================
// 2. Currency Converter
// ==================================================
/*
var egp = +window.prompt('Enter amount in EGP:');

function convertToUSD(x) {
    return x / 47.22;
}
function convertToEUR(x) {
    return x / 54.35;
}
function convertToGBP(x) {
    return x / 61.95;
}

var usd = convertToUSD(egp);
var eur = convertToEUR(egp);
var gbp = convertToGBP(egp);

console.log(
    egp + ' EGP = $' + usd.toFixed(2) +
    ' USD, €' + eur.toFixed(2) +
    ' EUR, £' + gbp.toFixed(2) + ' GBP'
);
*/

// ==================================================
// 3. Even or Odd Checker
// ==================================================
/*
var num = +window.prompt('Enter a number:');

if (num % 2 == 0) {
    console.log(num + ' is an even number');
} else {
    console.log(num + ' is an odd number');
}
*/

// ==================================================
// 4. Time of Day Greeting
// ==================================================
/*
var hour = 14;

if (hour >= 0 && hour <= 11) {
    console.log('Good morning!');
} else if (hour >= 12 && hour <= 17) {
    console.log('Good afternoon!');
} else if (hour >= 18 && hour <= 23) {
    console.log('Good evening!');
} else {
    console.log('Invalid hour');
}
*/

// ==================================================
// 5. Average Score Calculator
// ==================================================
/*
var score1 = +window.prompt('Enter the first score:');
var score2 = +window.prompt('Enter the second score:');
var score3 = +window.prompt('Enter the third score:');

function getAverage(x, y, z) {
    return (x + y + z) / 3;
}

var average = getAverage(score1, score2, score3);
var status;

if (average >= 50) {
    status = 'Pass';
} else {
    status = 'Fail';
}

console.log('Average: ' + average.toFixed(2) + ', Status: ' + status);
*/

// ==================================================
// 6. Simple Calculator
// ==================================================
/*
var num1 = +window.prompt('Enter the first number:');
var num2 = +window.prompt('Enter the second number:');
var operator = window.prompt('Enter an operator (+, -, *, /):');

var result;

switch (operator) {
    case '+':
        result = num1 + num2;
        break;
    case '-':
        result = num1 - num2;
        break;
    case '*':
        result = num1 * num2;
        break;
    case '/':
        if (num2 != 0) {
            result = num1 / num2;
        } else {
            console.log('Cannot divide by zero');
        }
        break;
    default:
        console.log('Invalid operator');
}

if (operator == '+' || operator == '-' || operator == '*' || (operator == '/' && num2 != 0)) {
    console.log(num1 + ' ' + operator + ' ' + num2 + ' = ' + result);
}
*/

// ==================================================
// 7. Multiplication Table
// ==================================================
/*
var num = +window.prompt('Enter a number:');

for (var i = 1; i <= 10; i++) {
    console.log(num + ' x ' + i + ' = ' + (num * i));
}
*/

// ==================================================
// 8. Even Numbers Printer
// ==================================================
/*
for (var i = 2; i <= 10; i += 2) {
    console.log(i);
}
*/

// ==================================================
// 9. Factorial Calculator
// ==================================================
/*
var factorial = 1;

for (var i = 1; i <= 5; i++) {
    factorial *= i;
}

console.log(factorial);
*/

// ==================================================
// 10. Smallest Integer Finder
// ==================================================
/*
var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);
*/

// ==================================================
// 11. Value Swapper (without a third variable)
// ==================================================
/*
var num1 = +window.prompt('Enter the first number:');
var num2 = +window.prompt('Enter the second number:');

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log('After Swapping: num1=' + num1 + ', num2=' + num2);
*/

// ==================================================
// 12. Movie Access Checker
// ==================================================
/*
var age = +window.prompt('Enter your age:');
var ticketAnswer = window.prompt('Do you have a ticket? (yes/no)');

if (age >= 18 || ticketAnswer == 'yes') {
    console.log('Access granted: true');
} else {
    console.log('Access granted: false');
}
*/

// ==================================================
// 13. Largest Number Finder (using nested if statements)
// ==================================================
/*
var a = +window.prompt('Enter the first number:');
var b = +window.prompt('Enter the second number:');
var c = +window.prompt('Enter the third number:');

var largest;

if (a > b) {
    if (a > c) {
        largest = a;
    } else {
        largest = c;
    }
} else {
    if (b > c) {
        largest = b;
    } else {
        largest = c;
    }
}

console.log('Largest number is: ' + largest);
*/

// ==================================================
// 14. Salary Calculator
// ==================================================
/*
var hours = +window.prompt('Enter hours worked:');
var rate = +window.prompt('Enter hourly rate:');

var regularHours;
var overtimeHours;

if (hours > 40) {
    regularHours = 40;
    overtimeHours = hours - 40;
} else {
    regularHours = hours;
    overtimeHours = 0;
}

var regularPay = regularHours * rate;
var overtimePay = overtimeHours * rate * 1.5;
var total = regularPay + overtimePay;

console.log(
    'Regular: $' + regularPay +
    ', Overtime: $' + overtimePay +
    ', Total: $' + total
);
*/

// ==================================================
// 15. BMI Calculator
// ==================================================
/*
var weight = +window.prompt('Enter your weight in kg:');
var height = +window.prompt('Enter your height in meters:');

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
    category = 'Underweight';
} else if (bmi < 25) {
    category = 'Normal weight';
} else if (bmi < 30) {
    category = 'Overweight';
} else {
    category = 'Obese';
}

console.log('BMI: ' + bmi.toFixed(2) + ' - ' + category);
*/

// ==================================================
// 16. Shopping Cart Total
// ==================================================
/*
var amount = +window.prompt('Enter purchase amount:');

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log(
    'Subtotal: $' + amount +
    ', Tax: $' + tax +
    ', Discount: $' + discount +
    ', Final: $' + finalPrice
);
*/

// ==================================================
// 17. ATM Simulator
// ==================================================
/*
var operation = +window.prompt(
    'Choose operation: 1-Balance, 2-Withdraw, 3-Deposit'
);
var currentBalance = +window.prompt('Enter current balance:');
var amount;

switch (operation) {
    case 1:
        console.log('Your balance is: $' + currentBalance);
        break;

    case 2:
        amount = +window.prompt('Enter amount to withdraw:');

        if (amount > 0 && amount <= currentBalance) {
            currentBalance -= amount;
            console.log('Withdrew $' + amount +
                '. New balance: $' + currentBalance);
        } else {
            console.log('Invalid amount or insufficient balance');
        }
        break;

    case 3:
        amount = +window.prompt('Enter amount to deposit:');

        if (amount > 0) {
            currentBalance += amount;
            console.log('Deposited $' + amount +
                '. New balance: $' + currentBalance);
        } else {
            console.log('Invalid deposit amount');
        }
        break;

    default:
        console.log('Invalid operation');
}
*/

// ==================================================
// 18. FizzBuzz
// ==================================================
/*
for (var i = 1; i <= 100; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
        console.log('FizzBuzz');
    } else if (i % 3 == 0) {
        console.log('Fizz');
    } else if (i % 5 == 0) {
        console.log('Buzz');
    } else {
        console.log(i);
    }
}
*/

// ==================================================
// 19. Star Pattern Printer
// ==================================================
/*
var rows = +window.prompt('Enter number of rows:');

for (var i = 1; i <= rows; i++) {
    var line = '';

    for (var j = 1; j <= i; j++) {
        line += '*';
    }

    console.log(line);
}
*/

// ==================================================
// 20. Sum of Digits
// ==================================================
/*
var num = window.prompt('Enter a number:');
var sum = 0;

for (var i = 0; i < num.length; i++) {
    sum = sum + (+num[i]);
}

console.log('Sum of digits: ' + sum);
*/
