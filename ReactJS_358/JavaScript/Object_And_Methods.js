
//Create and Access an Object
function CreateAndAccessObject()
{
    let person = new Object({
        name : "Maara", age: 26, city: "Madurai"
    })

    console.log(person.name)
    console.log(person.age)
    console.log(person.city)
}

//Add and Update Properties
function AddAndUpdateProperties()
{
    let car = new Object({
        brand : "Toyota", model: "Fortuner"
    })

    car.year = 2024
    car.model = "Innova"

    console.log(car)
}

//Object.keys()
function KeysTest()
{
    let student = new Object({
        name : "Maara",
        age : 26,
        city : "blr"
    })

    let a = Object.keys(student)
    let b = Object.values(student)
    let c = Object.entries(student)

    console.log(a)
    console.log(b)
    console.log(c)
}

//Add a Property
function AddProperty()
{
    let laptop = new Object({
        brand : "lenevo",
        ram : 16
    })

    laptop.processor = "Ryzen 5"

    console.log(laptop)

    let employee = {
        name: "Arun",
        salary: 30000,
        department: "HR"
    };

    employee.salary = 40000
    employee.department = "IT"

    console.log(employee)

    let mobile = {
        brand: "Samsung",
        model: "S24",
        price: 75000
    };

    delete mobile.price
    console.log(mobile)

    let book = {
        title: "Atomic Habits",
        author: "James Clear",
        price: 500
    };

    console.log("author" in book)

    let product = {
        name: "Keyboard",
        price: 1500,
        category: "Electronics"
    };

    console.log(product["price"])
}

//Object.
function ObjectMethods()
{
    let personalDetails = {
        name: "Arun",
        age: 25
    };

    let professionalDetails = {
        role: "Developer",
        salary: 40000
    };

    let employees = Object.assign(personalDetails,professionalDetails)
    console.log(employees)

    let car = {
        brand: "Toyota",
        model: "Fortuner",
        year: 2024
    };

    const a = Object.hasOwn(car,"brand")
    const b = Object.hasOwn(car,"price")
  
    console.log(a)
    console.log(b)
}

//Iterate Using for...in
function ObjectIteration()
{
    let person = {
        name: "Maara",
        age: 26,
        city: "Madurai"
    };

    for(keys in person)
    {
        console.log(keys)
    }

    for(let key in person)
    {
        console.log(`${key} : ${person[key]}`)
    }

    let marks = {
        maths: 80,
        science: 90,
        english: 70
    };

    let totalMarks = 0
    for(let key in marks)
    {
        totalMarks = totalMarks + marks[key] 
    }

    console.log(totalMarks)

    let employee = {
        name: "Arun",
        age: 25,
        department: "IT",
        salary: 40000
    };

    let count = 0
    for(let key in employee)
    {
        count++
    }

    console.log(count)

    let product = {
        name: "Laptop",
        brand: "Lenovo",
        category: "Electronics",
        price: 55000
    };

    for(let key in product)
    {
        if(product[key] === "Lenovo")
        {
            console.log(true)
            return
        }
           
    }

    
}

//Access Object Inside an Array
function ObjectInArray()
{
    let students = [
        { name: "Arun", age: 22 },
        { name: "Kumar", age: 24 },
        { name: "Ravi", age: 21 }
    ];

    console.log(students[1].name)

    for(let i=0; i<students.length;i++)
    {
        console.log(students[i].name)
    }

    let employees = [
        { name: "Arun", salary: 30000 },
        { name: "Kumar", salary: 40000 },
        { name: "Ravi", salary: 35000 }
    ];

    let totalSalary = 0
    for(let i=0; i<employees.length;i++)
    {
        totalSalary = totalSalary + employees[i].salary
    }

    console.log(totalSalary)

    let totalSalary1 = employees.reduce((acc,emp)=> acc+emp.salary,0)
    console.log(totalSalary1)

    for(let i=0; i<employees.length;i++)
    {
        if(employees[i].name == "Kumar")
        {
            console.log(employees[i])
            break
        }
    }

    let products = [
        { name: "Laptop", price: 55000 },
        { name: "Mouse", price: 500 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 12000 }
    ];

    let newProd = products.filter(prod => prod.price > 10000)
    console.log(newProd)
}

CreateAndAccessObject()
AddAndUpdateProperties()
KeysTest()
AddProperty()
ObjectMethods()
ObjectIteration()
ObjectInArray()