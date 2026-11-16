
//Variables To Store Personal Info
function DisplayPersonalInfo()
{
    let name = "Maara";
    let age = "26";
    let height = "5'9";
    let city = "Madurai";
    let employed = false;

    console.log(name);
    console.log(age);
    console.log(height);
    console.log(city);
    console.log(employed);
}

function DisplayFavorites()
{
    let favouriteMovie = "Interstellar";
    let favouriteActor = "Vijay";
    let favouriteGame = "Mass Effect Trilogy";
    let favouriteFood = "Shawarma";
    let favouriteColor = "Cyan";

    console.log("Favourite Movie : " + favouriteMovie);
    console.log("Favourite Actor : " + favouriteActor);
    console.log("Favourite Game : " + favouriteGame);
    console.log("Favourite Food : " + favouriteFood);
    console.log("Favourite Color : " + favouriteColor);
}

function UseTypeOf()
{
    let a = "JavaScript"
    let b = 100
    let c = -1121.5080808080808
    let d = true
    let e = false
    let f = undefined
    let g = null
    let h = 'e'

    console.log(typeof(a));
    console.log(typeof(b));
    console.log(typeof(c));
    console.log(typeof(d));
    console.log(typeof(e));
    console.log(typeof(f));
    console.log(typeof(g));
    console.log(typeof(h));
}

function VariableDeclaration()
{
    let a = 1;
    const b = 2;
    var c = 3;

    a= 4;
    //b = 5;
    c = 6;

    var c = 7;

    console.log(a);
    console.log(b);
    console.log(c);
}

function NullAndUndefined()
{
    let a 
    let b = null
   

    console.log(typeof(a));
    console.log(typeof(b));
    
}

console.log("*** PERSONAL INFO *** \n");
DisplayPersonalInfo();

console.log("\n*** FAVOURITES *** \n");
DisplayFavorites();

console.log("\n*** TYPE OF Data *** \n");;
UseTypeOf();

console.log("\n*** VARIABLE DECLARATION *** \n");;
VariableDeclaration();

console.log("\n*** NULL AND UNDEFINED *** \n");;
NullAndUndefined();