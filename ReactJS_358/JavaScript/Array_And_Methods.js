
//Find the Second Largest Number
function FindSecondLargestNumber(arr)
{
    let max = -Infinity
    let secondToMax = -Infinity

    for(let i = 0; i < arr.length; i++)
    {
        if(arr[i] > max)
        {
            secondToMax = max
            max = arr[i]
        }
        else if(arr[i] < max && arr[i] > secondToMax)
            secondToMax = arr[i]

    }

    console.log(secondToMax)
}

//Remove Duplicates from an Array
function RemoveDuplicates(arr)
{
    let set = new Set()
    let res = new Array()

    for(let i = 0; i < arr.length; i++)
    {
        if(!set.has(arr[i]))
        {
            res.push(arr[i])
            set.add(arr[i])
        }
    }


    for(let i = 0; i < res.length; i++)
    {
        console.log(res[i] + ", ")
    }

    
}

//Double the Numbers
function DoubleTheNumbers(a)
{
    const newArr = a.map(num => num * 2)

    console.log(newArr);
}

//Get Numbers Greater Than 10
function GetNumsGreaterThanTen(arr)
{
    const newArr = arr.filter(num => num > 10)

    console.log(newArr);
}

//Calculate the Total
function CalculateTotal(arr)
{
    const newArr = arr.reduce((acc,num)=> acc + num,0)
    const newArr1 = arr.reduce((acc,num)=> acc * num,1)

    console.log(newArr);
    console.log(newArr1);
}

//Extract Employee Names
function ExtractEmployeeNames()
{
    let employees = [
        { name: "Arun", age: 25 },
        { name: "Bala", age: 28 },
        { name: "Kumar", age: 30 },
        { name: "Ravi", age: 24 }
    ];

    const names = employees.map(emp => emp.name)

    console.log(names)
}

//Calculate Total Product Price
function CalculateTotalProductPrice()
{
    let products = [
        { name: "Laptop", price: 50000 },
        { name: "Mobile", price: 20000 },
        { name: "Mouse", price: 1000 },
        { name: "Keyboard", price: 2000 }
    ];

    const total = products.reduce((acc,product)=> product.price + acc,0)

    console.log(total)

}

//Convert Numbers to Squares
function ConvertNumsToSquares()
{
    let numbers = [2, 3, 4, 5, 6];
    let squares = numbers.map(num => num * num)

    console.log(squares)
}

//Find Adult Users
function FindAdultUsers()
{
    let users = [
        { name: "Arun", age: 17 },
        { name: "Bala", age: 25 },
        { name: "Kumar", age: 16 },
        { name: "Ravi", age: 30 }
    ];

    let adults = users.filter(user => user.age >= 18)

    console.log(adults)
}

//Count the Total Number of Items
function CountItems()
{
    let items = ["Laptop", "Mobile", "Mouse", "Monitor"];

    const itemCount = items.reduce((acc,item)=> acc+1 ,0)
    console.log(itemCount)
}

//Extract Expensive Products
function ExtractExpensiveProducts()
{
    let products = [
        { name: "Laptop", price: 50000 },
        { name: "Mouse", price: 500 },
        { name: "Mobile", price: 20000 },
        { name: "Keyboard", price: 2000 },
        { name: "Monitor", price: 15000 }
    ];

    let priceyProd = products.filter(product => product.price > 10000)
    let prodNames = priceyProd.map(prod => prod.name)
    console.log(prodNames)
}

//Calculate Total Marks
function CalculateTotalMarks()
{
    let students = [
        { name: "Arun", marks: 80 },
        { name: "Bala", marks: 75 },
        { name: "Kumar", marks: 90 },
        { name: "Ravi", marks: 85 }
    ];

    let totalMarks = students.reduce((acc,student)=> student.marks + acc,0)
    console.log(totalMarks)
}

//Add 5 to Every Number
function AddFiveToNum()
{
    let numbers = [10, 20, 30, 40, 50];

    let Nums = numbers.map(num => num + 5)
    console.log(Nums)
}

//Find Students Who Passed
function FindPassedStudents()
{
    let students = [
        { name: "Arun", marks: 45 },
        { name: "Bala", marks: 75 },
        { name: "Kumar", marks: 35 },
        { name: "Ravi", marks: 90 }
    ];

    let passedStudents = students.filter(student => student.marks > 50)
    console.log(passedStudents)
}

//Find the Highest Number
function FindHighestNumber()
{
    let numbers = [15, 45, 10, 80, 30, 60];

    const maxNum = numbers.reduce((acc,num) => {
        if(num > acc)
            acc = num
        return acc
    } ,-Infinity)
    console.log(maxNum)

}

//Calculate the Average Age
function CalculateAverageAge()
{
    let users = [
        { name: "Arun", age: 20 },
        { name: "Bala", age: 30 },
        { name: "Kumar", age: 25 },
        { name: "Ravi", age: 35 }
    ];

    let count = 0
    const avg = users.reduce((acc,user) =>
        {
            acc = acc + user.age
            count++
            if(count == users.length)
            {
                acc = acc/count
            }
            return acc
        },0)

    console.log(avg)
}

//Convert Names to Uppercase
function ConvertNameToUpperCase()
{
    let names = ["arun", "bala", "kumar", "ravi"];

    const convertedNames = names.map(name => name.toUpperCase())
    console.log(convertedNames)
}

//Find Numbers Between 10 and 50
function FindNumbersBetween()
{
    let numbers = [5, 15, 25, 50, 35, 60, 8];

    let newNum = numbers.filter(num => num > 10 && num < 50)
    console.log(newNum)
}

//Count Passed Students
function CountPassedStudents()
{
    let students = [
        { name: "Arun", marks: 45 },
        { name: "Bala", marks: 75 },
        { name: "Kumar", marks: 35 },
        { name: "Ravi", marks: 90 },
        { name: "Mani", marks: 60 }
    ];

    const count = students.reduce((acc,student)=>
        {
            if(student.marks >= 50)
                acc = acc+1
            return acc
        },0)

    console.log(count)
}

//Calculate Total Cart Value
function CalculateTotalCartValue()
{
    let cart = [
        { name: "Laptop", price: 50000, quantity: 1 },
        { name: "Mouse", price: 500, quantity: 2 },
        { name: "Keyboard", price: 2000, quantity: 1 },
        { name: "Monitor", price: 10000, quantity: 2 }
    ];

    const totalVal = cart.reduce((acc,item)=>
        {
            acc = acc + (item.price * item.quantity)
            return acc
        },0)
    
    console.log(totalVal)
}

console.log("\n*** Find the Second Largest Number *** \n");;
let a = [-10, -5, -20, -8, -20, -15]
FindSecondLargestNumber(a);

console.log("\n*** Remove Duplicates from an Array *** \n");;
let b = [1,2,2,2,3,4,5,5,6]
RemoveDuplicates(b);

console.log("\n*** Double the Numbers *** \n");;
let c = [1,1,1]
DoubleTheNumbers(c);

console.log("\n*** Get Numbers Greater Than 10*** \n");;
let d = [11,12,1]
GetNumsGreaterThanTen(d);

console.log("\n***Calculate the Total *** \n");;
let e = [11,12,1]
CalculateTotal(e);

ExtractEmployeeNames();
CalculateTotalProductPrice();
ConvertNumsToSquares();
FindAdultUsers();
CountItems();
ExtractExpensiveProducts();
CalculateTotalMarks();
AddFiveToNum()
FindPassedStudents()
FindHighestNumber()
CalculateAverageAge()
ConvertNameToUpperCase()
FindNumbersBetween()
CountPassedStudents()
CalculateTotalCartValue()
