// -- No. 1 and 2 Alert

alert ("I'm Wajid Hussain");

let uname = "wajid";
let greet = "Hi " + uname;
alert (greet);

var userName = "Wajid Hussain";
var cityName = "Karachi";
alert (userName + " Welcome to " + cityName);

// -- No. 3 and 4 working with numbers and basic arithmetic

var age = 35;

var num1 = 25;
var num2 = 10;
var sum = num1 + num2;
console.log("The sum is: " + sum)

var difference = num1 - num2;
console.log("The difference is: " + difference)

var multiply = num1 * num2;
console.log("The multiply is: " + multiply)

var x = 10;
var y = 5;

var subtract = x - y;
console.log("The subtraction is: " + subtract)

var multiply = x * y;
console.log("The multiplication is: " + multiply)

var divide = x / y;
console.log("The division is: " + divide)

var recentage =  x % y;
console.log("The remainder is: " + recentage)

// -- No. 5 User Input Conditional Logic

var name = prompt("What is your name?");
alert("Hello, " + name + "! Nice to meet you.");

var age = prompt("How old are you?");
alert("You are " + age + " years old.");

var number = prompt("Enter a number:");
var doubled = number * 2;
alert("Double of " + number + " is " + doubled + ".");

var color = prompt("What is your favourite colour?");
alert("Wow! I like " + color + " too!");

var city = prompt("Which city are you from?");
alert("You are from " + city + ".");

// -- No. 6 If Statement and Comparison

var age = prompt("Enter your age:");

if (age < 30) {
  alert("You're still young man!");
} else {
  alert("You’re experienced and wise!");
}

var num = prompt("Enter a number:");

if (num % 2 === 0) {
  alert("Even number");
} else {
  alert("Odd number");
}

var a = prompt("Enter first number:");
var b = prompt("Enter second number:");

if (a > b) {
  alert(a + " is greater than " + b);
} else if (a < b) {
  alert(b + " is greater than " + a);
} else {
  alert("Both numbers are equal");
}

var password = prompt("Enter your password:");
var correctPassword = "12345";

if (password === correctPassword) {
  alert("Access granted");
} else {
  alert("Access denied");
}

var x = "10";
var y = 10;

console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x !== y);

// -- loops -- table of 2

    for (var i = 1 ; i < 11 ; i++){
        console.log("2 " + "x " + i + "= " + (i * 2));
    }

for (var i = 10; i > 0; i--) {
  console.log("2 " + "x " + i + " = " + (i * 2));
}

// -- for loop with alteration

var arr = ["wajid", "hussain", 20, "developer"]
console.log(arr.length)
console.log(arr.length-1);
console.log(arr[1])
console.log("array last element",arr[arr.length-1]);
