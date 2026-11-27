
//Print Numbers (1 to N)
function PrintNumbers(N)
{
    let a = 0
    while(a < N)
    {
        a++;
        console.log(a)
    }
}

//Sum of N Natural Numbers
function SumofNatNums(n)
{
    let res = 0
    for(let i = 1; i <=n; i++)
    {
        res = res + i
    }
    
    return res;
}

//Multiplication Table
function MultiplicationTable(n)
{
    for(let i = 1; i <=10; i++)
    {
        let m = i * n
        console.log(`${i} * ${n} = ${m}`)
    }
}

//Factorial of a Number
function Factorial(n)
{
    if(n == 0)
        return 1
    
    let f = 1

    for(let i = n; i >= 1; i-- )
    {
        f = f*i
    }

    return f;
}

//Count the Number of Digits
function CountDigits(n)
{
    if(n === 0) return 1;
    n = Math.abs(n)
    n = Math.floor(n)
    let count = 0
    while(n > 0)
    {
        n = n/10
        n = Math.floor(n)
        count++
    }
    return count
}

//Reverse the number
function ReverseNumber(n)
{
    let reversed = 0
    n = Math.abs(n)
    while(n > 0)
    {
        let lastDigit = n % 10
        reversed = (reversed * 10) + lastDigit
        n = Math.floor(n/10)
    }

    return reversed
}

//Prime Number
function PrimeNumber(n)
{
    if(n <= 1) return false

    if(n === 2) return true

    if(n % 2 == 0) return false

    for(let i = 3; i <= Math.sqrt(n); i+= 2)
    {
        if(n % i == 0)
            return false
    }

    return true
    
}

console.log("\n *** Print Numbers *** \n");
PrintNumbers(12);

console.log("\n *** Sum of N Natural Numbers *** \n");
let a = SumofNatNums(69)
console.log(a);

console.log("\n ***Multiplication Table *** \n");
MultiplicationTable(69);

console.log("\n *** Factorial of a Number *** \n");
let f = Factorial(5)
console.log(f);

console.log("\n ***Count Digits *** \n");
let e = CountDigits(-123.54)
console.log(e);

console.log("\n ***Reverse Number *** \n");
let g = ReverseNumber(123)
console.log(g);

console.log("\n *** Prime Number *** \n");
let h = PrimeNumber(7);
console.log(h);
