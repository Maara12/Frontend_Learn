
//Destructuring Assignment
function DeconstructingObject()
{
    let student =({
        name: "Maara",
        age: 26,
        city: "Madurai"
    })

    const {name, city} = student

    console.log(name)
    console.log(city)

    let fruits1 = ["Apple", "Banana"];
    let fruits2 = ["Orange", "Mango"];

    let combo = [...fruits1,...fruits2]
    console.log(combo)

}

//Arrow Functions
const rect = (a,b) => 
{
    console.log(a*b)
}

class Car
{
    constructor(brand,model)
    {
        this.brand = brand
        this.model = model
    }

    DisplayDetails() {
        console.log(`Brand : ${this.brand}, Model: ${this.model}`)
    }
}

let carA = new Car("Maruti Suzuki", "Espresso")
let carB = new Car("Tata", "Altroz")

class Animal{
    constructor(name)
    {
        this.name = name
    }

    Eat()
    {
        console.log("Animal is Eating")
    }
}

class Dog extends Animal
{
    constructor(name)
    {
        super(name);
    }

    Bark()
    {
        console.log("Dog is Barking");
    }
}

DeconstructingObject()
rect(5,8)
carA.DisplayDetails()
carB.DisplayDetails()

let Bro = new Dog("Broski");
Bro.Eat();
Bro.Bark();

//Rest Parameters
function CalculateSum(...nums)
{
    let sum = nums.reduce((acc,num) => acc + num,0)
    console.log(sum)
}

//Template Literals
function TemplateLiterals()
{
    let name = "Maara";
    let age = 26;
    let profession = ".NET Developer";

    console.log(`My name is ${name}, I'm ${age} years old and I'm learning to become a ${profession}.`)
}

//Default Parameters
function GreetUser(name = "Guest", city = "Unknown")
{
    console.log(`Hi, ${name} from ${city}`)
}

//Getters and Setters
class BankAccount
{
    constructor(accountHolder, balance)
    {
        this.accountHolder = accountHolder
        this.balance = balance
    }

    get getBalance()
    {
        return this.balance;
    }

    set setBalance(newBalance)
    {
        this.balance = newBalance;
    }
}

let Ac = new BankAccount("Maara",10000)
console.log(Ac.getBalance)
Ac.setBalance = 5000
console.log(Ac.getBalance)

class Employee
{
    #salary
    constructor(name, salary)
    {
        this.name = name
        this.#salary = salary
    }

    get getSalary()
    {
        return this.#salary;
    }

    set setSalary(newSalary)
    {
        this.#salary = newSalary;
    }
}

let emp = new Employee("Maara",70000)
console.log(emp.getSalary)
emp.setSalary = 80000
console.log(emp.getSalary)

CalculateSum(1,2,3,4)
TemplateLiterals()
GreetUser("Maara","Madurai")
GreetUser("Vish")
GreetUser()

//1. forEach()
function ArrayMethods()
{
    let numbers = [10, 20, 30, 40, 50];

    numbers.forEach(num => {
        console.log(num * 2)
    });

    let numbersA = [1, 2, 3, 4, 5];

    let mapEg = numbersA.map(num => num * num)
    console.log(mapEg)

    let ages = [12, 18, 25, 15, 30, 16, 40];
    let adults = ages.filter(age => age >= 18)
    console.log(adults);

    let prices = [100, 200, 300, 400];
    let totalPrice = prices.reduce((acc,price) => acc + price,0)
    console.log(totalPrice)

}

class Calculator
{
    // constructor(name)
    // {
    //     this.name
    // }

    static Add(a,b)
    {
        return a + b
    }

    static Multiply(a,b)
    {
        return a * b
    }
}

ArrayMethods()
console.log(Calculator.Add(1,1))
console.log(Calculator.Multiply(1,10))

//Optional Chaining (?.)
function OptionalChaining()
{
    let user = ({
        name : "Maara",
        address : {
            city: "Madurai"
        }
    })

    console.log(user?.name)
    console.log(user?.address?.city)
    console.log(user?.contact?.phone)

    let username = null;
    let age = 0;
    let city = "Madurai";

    console.log(username??"Guest")
    console.log(age ?? "18")
    console.log(city ?? "Unknown")
}

//Promises
function FetchData()
{
    return new Promise((resolve,reject) =>
    {
        setTimeout(() => resolve("User Date Retrieved "),1000)
    });
}

//Async/Await
function GetProduct()
{
    return new Promise((resolve,reject) => 
    {
        setTimeout(() => resolve("Product Loaded Successfully"),3000)
    })
}

async function DisplayProduct() {
    
    let message = await GetProduct()
    console.log(message)
}

class Vehicle
{
    Start()
    {
        console.log("Vehicle is Starting")
    }
}

class Carr extends Vehicle
{
    Start()
    {
        console.log("Car is Starting")
    }
}

class Bike extends Vehicle
{
    Start()
    {
        console.log("Bike is Starting")
    }
}

let vehicle = new Vehicle()
let car = new Carr()
let bike = new Bike()

vehicle.Start()
car.Start()
bike.Start()

//FetchData().then((message) => console.log(message));
OptionalChaining()
//DisplayProduct()

//Object Methods



function Introduce()
{
    let person = {
        name: "Maara",
        role: "Developer"
    }

    for(let key in person)
    {
        console.log(`${key} : ${person[key]}`)
    }
}

let property = "brand";
let value = "Toyota";

let carProd = {
    [property]: value
}

console.log(carProd)

let employee = {
    name: "Maara",
    role: "Developer",
    salary: 50000
};

const {name,role} = employee
const {department = "IT"} = employee

console.log(name)
console.log(role)
console.log(department)

class Payment
{
    ProcessPayment()
    {
        throw  console.error("method must be implemented");    
    }
}

class CreditCardPayment extends Payment
{
    ProcessPayment()
    {
        console.log("Payment processed using Credit Card")   
    }
}

let pay = new CreditCardPayment()
pay.ProcessPayment();

class Empployee
{
    CalculateSalary()
    {
        return 30000
    }
}

class Manager extends Empployee
{
    CalculateSalary()
    {
        return 50000
    }
}

let e = new Empployee()
let m = new Manager()
console.log(e.CalculateSalary())
console.log(m.CalculateSalary())

Introduce()