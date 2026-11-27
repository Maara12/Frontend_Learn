
//Round A Decimal Number
function RoundANumber(n,o)
{
    if(o===1)
        n = Math.round(n)
    else if(o===2)
        n = Math.floor(n)
    else if(o===3)
        n = Math.trunc(n)
    else if(o===4)
        n = Math.ceil(n)
    
    console.log(n)
}

//Find Max and Min number
function FindMaxAndMin(m,n,o)
{
    console.log("Maximum : " + Math.max(m,n,o))
    console.log("Minimum : " + Math.min(m,n,o))
}

//Calculate SquareROot
function FindSquareRoot(n)
{
    console.log("Square Root : " + Math.sqrt(n))
}

//Calculate Power
function FindPower(n,m)
{
    console.log("Power : " + Math.pow(n,m))
}

//Gernerate Random number
function GenerateRandomNumber(n,m)
{
    let r = Math.random()
    r = r * (m - n + 1)
    r = r * 100000
    r = r + n
    r = Math.floor(r)
    console.log("Random Num : " + r)
}

//Calculate Distance Between Two Points
function DistanceBetweenTwoPoints(a,b,c,d)
{
    let r = Math.pow((c-a),2)
    let s = Math.pow((d-b),2)
    let t = r + s
    let dis = Math.sqrt(t)
    console.log(dis)
}

console.log("\n*** Round A Decimal Number *** \n");;
RoundANumber("59.85",1);

console.log("\n*** Find Max and Min number *** \n");;
FindMaxAndMin(1,1,1);

console.log("\n*** Calculate SquareROot *** \n");;
FindSquareRoot(36);

console.log("\n*** Calculate Power *** \n");;
FindPower(2,3);

console.log("\n*** Generate Random number *** \n");;
GenerateRandomNumber(1,9);

console.log("\n*** Calculate Distance Between Two Points *** \n");;
DistanceBetweenTwoPoints(20,40,100,50);