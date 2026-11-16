
function OddOrEven(num) 
{
    if(num % 2 == 0)
        console.log(num + " is Even")
    else
        console.log(num + " is Odd")
}

function FindLargestOfThreeNumbers(a,b,c) 
{
   if(a>b && a>c)
   {
    console.log(a + " is Largest");
   }
   else if(b>a && b>c)
   {
    console.log(b + " is Largest");
   }
   else if(c>a && c>b)
   {
    console.log(c + " is Largest");
   }
   else if(a == b || a == c)
   {
    console.log(a + " is Largest");
   }
   else if(b == a || b == c)
   {
    console.log(b + " is Largest");
   }
   
    // if (a >= b && a >= c)
    // console.log(a + " is Largest");
    // else if (b >= a && b >= c)
    //     console.log(b + " is Largest");
    // else
    //     console.log(c + " is Largest");
}

function EligibleToVote(age) 
{
    if(age >= 18)
    {
        console.log("Eligible To Vote")
    }
    else
    {
        console.log("Non Eligible To Vote")
    }
}

function GradeCalculator(marks) 
{
    if(marks >= 90 && marks <= 100)
        console.log("Grade is A")
    else if(marks >= 80 && marks < 90)
        console.log("Grade is B")
    else if(marks >= 70 && marks < 80)
        console.log("Grade is C")
    else if(marks >= 60 && marks < 70)
        console.log("Grade is D")
    else if(marks < 60 && marks >= 0)
        console.log("Grade is F")
    else
        console.log("Mark is Invalid")
}

function CaseSwitch(a,b,operator)
{
    switch(operator)
    {
        case '+':
            console.log(a + b);
            break;
        case '-':
            console.log(a - b);
            break;
        case '*':
            console.log(a*b);
            break;
        case '/':
            if(b != 0)
                console.log(a/b)
            else
                console.log("Can't Divide By Zero")
            break;
        default:
            console.error(operator + " is Invalid Operator")
       
    }
}

function FizzBuzz(num) 
{
    if(num % 3 == 0 && num % 5 == 0)
        console.log("FizzBuzz")
    else if(num % 3 == 0)
        console.log("Fizz")
    else if(num % 5 == 0)
        console.log("Buzz")
    else
        console.log(num)
}

function LeapYear(year) 
{
    if(year % 4 === 0 || year % 400 === 0)
        console.log(year + " is Leap Year")
    else if(year % 100 === 0)
        console.log(year + " is Not a Leap Year")
    else if(year <= 0)
        console.log(year + " is Invalid")
    else
        console.log(year + " is Not a Leap Year")
}

function ElectricityBillCalculator(units) 
{
    if(units <= 100 && units > 0)
    {
        let c = units * 2
        console.log(`Total Cost for ${units} is ${c}`)
    }
    else if(units <= 200 && units > 0)
    {
        let a = 100 * 2
        let b = (units - 100) * 3
        let c = (a + b)
        console.log(`Total Cost for ${units} is ${c}`)
    }
    else if(units <= 300 && units > 0)
    {
        let a = 100 * 2
        let b = 100 * 3
        let d = (units - 200) * 5
        let c = a + b + d
        console.log(`Total Cost for ${units} is ${c}`)
    }
    else
        console.log("Invalid Units")
    
}

console.log("\n *** Odd Or Even *** \n");
OddOrEven(12);

console.log(" \n *** Largest of Three *** \n");
FindLargestOfThreeNumbers(100,100,50);

console.log(" \n *** Eligible To Vote *** \n");
EligibleToVote(15);

console.log(" \n *** Grade Calculator *** \n");
GradeCalculator(88);

console.log(" \n *** Case Switch *** \n");
CaseSwitch(88,0,"/");

console.log(" \n *** FizzBuzz *** \n");
FizzBuzz(9);

console.log(" \n *** Leap Year *** \n");
LeapYear("1994");

console.log(" \n *** Electricity Bill Calculator *** \n");
ElectricityBillCalculator(0);
