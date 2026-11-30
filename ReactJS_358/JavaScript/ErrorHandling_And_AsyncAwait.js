
function DivideNumbers(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    console.log(`Result: ${a / b}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
  } finally {
    console.log("Operation completed");
  }
}

DivideNumbers(10, 2);
DivideNumbers(10, 0);

console.log("Start");

setTimeout(() => {
  console.log("Middle");
}, 1000);

console.log("After setTimeout");
console.log("End");

function GreetUser(name, callback) {
  console.log("Hello, " + name);
  callback();
}

function WelcomeMessage() {
  console.log("Welcome to JavaScript!");
}


GreetUser("Maara", WelcomeMessage);


GreetUser("Mara", () => {
  console.log("Welcome to JavaScript!");
});

function CheckAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("Eligible");
    } else {
      reject("Not Eligible");
    }
  });
}

CheckAge(22)
  .then((status) => {
    console.log(status); 
    return "Proceeding to next step...";
  })
  .then((message) => {
    console.log(message); 
  })
  .catch((error) => {
    console.error(error);
  });


CheckAge(15)
  .then((status) => console.log(status))
  .catch((error) => console.error(error));

function GetUser()
{
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isSuccess = true; // Change to false to test the catch block

      if (isSuccess) {
        resolve("User data received");
      } else {
        reject(new Error("Failed to fetch user data"));
      }
    }, 2000);
  });
}

async function DisplayUser() {
  try {
    console.log("Fetching user...");
    const result = await GetUser();
    console.log(result);
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

DisplayUser();