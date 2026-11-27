
//Reverse a String
function ReverseString(s)
{
    let r = ""
    for(let i = s.length-1; i >= 0; i--)
    {
        r = r.concat(s[i])
    }

    console.log(r)
}

//Check Palindrome
function IsPalindrome(s)
{
    let r = ""
    for(let i = s.length-1; i >= 0; i--)
    {
        r = r.concat(s[i])
    }

    if(r === s)
        return true
    else 
        return false
}

//Count vowels in a String
function CountVowels(s)
{
    let counts = new Map(
        [
            ["a", 0],
            ["e", 0],
            ["i", 0],
            ["o", 0],
            ["u", 0],

        ]
    )
    s = s.toLowerCase()
    for(let i = 0; i < s.length; i++)
    {
        if(counts.has(s[i]))
        {
            counts.set(s[i], counts.get(s[i]) + 1)
        }
    }

    let sum = 0
    for(let value of counts.values())
    {
        sum += value
    }

    return sum
    
}

//Remove Space
function RemoveSpaces(s)
{
    s=s.trim()
    s = s.replaceAll(" ","")
    console.log(s)
}

//Character Occurence
function GetCharacterOccurence(s,c)
{
   let count = 0
   s = s.toLowerCase()
   c = c.toLowerCase()
   for(let i = 0; i < s.length; i++)
   {
        if(s[i] === c)
            count++
   }

   console.log(count)
}

console.log("\n*** REVERSE STRING *** \n");;
ReverseString("Code");

console.log("\n*** CHECK PALINDROME *** \n");;
let a = IsPalindrome("madam");
console.log(a)

console.log("\n*** COUNT VOWELS *** \n");;
let b = CountVowels("AEREA");
console.log(b)

console.log("\n*** REMOVE SPACES *** \n");;
RemoveSpaces("     Du        de      ");

console.log("\n*** Character Occurence *** \n");;
GetCharacterOccurence("OdoMetere",'O');