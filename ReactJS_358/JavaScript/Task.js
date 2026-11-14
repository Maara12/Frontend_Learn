// Simple Interest Calculator
function simpleInterest(p, r, t) {
    let si = (p * r * t) / 100;
    console.log("Simple Interest: " + si);
}


// Compound Interest Calculator
function compoundInterest(p, r, t) {
    let ci = p * Math.pow((1 + r / 100), t) - p;
    console.log("Compound Interest: " + ci);
}


// Salary Calculator
function salaryCalculator(basicSalary, hra, da) {
    let salary = basicSalary + hra + da;
    console.log("Total Salary: " + salary);
}


// Age Calculator
function ageCalculator(birthYear, currentYear) {
    let age = currentYear - birthYear;
    console.log("Age: " + age);
}


// Celsius to Fahrenheit, Fahrenheit to Celsius
function temperatureConverter(celsius, fahrenheit) {
    let f = (celsius * 9 / 5) + 32;
    let c = (fahrenheit - 32) * 5 / 9;

    console.log("Celsius to Fahrenheit: " + f);
    console.log("Fahrenheit to Celsius: " + c);
}


// Km to Miles, Miles to Km
function distanceConverter(km, miles) {
    let m = km * 0.621371;
    let k = miles * 1.60934;

    console.log("Km to Miles: " + m);
    console.log("Miles to Km: " + k);
}


// Eligible to Vote or not
function votingEligibility(age) {
    if (age >= 18) 
    {
        console.log("Eligible to Vote");
    }
    else 
    {
        console.log("Not Eligible to Vote");
    }
}


// Check Number is Odd or Even
function oddOrEven(num){
    if (num % 2 == 0) 
    {
        console.log("Even Number");
    }
    else
    {
        console.log("Odd Number");
    }
}


// Check Year as Leap year or not
function leapYear(year) 
{
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
    {
        console.log("Leap Year");
    }
    else 
    {
        console.log("Not a Leap Year");
    }
}


// Multiply Table
function multiplicationTable(num)
{
    for (let i = 1; i <= 10; i++)
    {
        console.log(num + " x " + i + " = " + (num * i));
    }
}


// Factorial
function factorial(num) 
{
    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }

    console.log("Factorial: " + fact);
}

simpleInterest(10000, 5, 2);
compoundInterest(10000, 5, 2);
salaryCalculator(20000, 5000, 3000);
ageCalculator(2000, 2026);
temperatureConverter(37, 98.6);
distanceConverter(10, 10);
votingEligibility(20);
oddOrEven(7);
leapYear(2024);
multiplicationTable(5);
factorial(5);