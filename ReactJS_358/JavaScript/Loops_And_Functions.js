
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

console.log("\n *** Print Numbers *** \n");
PrintNumbers(12);

console.log("\n *** Sum of N Natural Numbers *** \n");
let a = SumofNatNums(69)
console.log(a);

console.log("\n ***Multiplication Table *** \n");
MultiplicationTable(69);

console.log("\n *** Factorial of a Number *** \n");
let f = Factorial(50)
console.log(f);