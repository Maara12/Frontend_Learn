
//Display Current Date and Time
function DisplayDateAndTime()
{
    const now = new Date()

    const day = now.getDate()
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const monthName = now.toLocaleString("en-US" ,{month : "long"})

    const hours24 = now.getHours()
    const minutes = now.getMinutes()
    const seconds = now.getSeconds()

    const hours12 = String(hours24 % 12 || 12).padStart(2, "0")
    const mins = String(minutes).padStart(2,"0")
    const ampm = hours24 >= 12 ? "P.M" : "A.M"

    console.log(`Current Date : ${day} ${monthName} ${year}`)
    console.log(`Current Time : ${hours12} ${mins} ${ampm}`)
    console.log(`Current Year : ${year}`)
    console.log(`Current Month : ${month}`)
    console.log(`Current Day : ${day}`)
}

//Calculate Age from Date of Birth
function CalculateAge(d)
{

    const dateGiven = new Date(d)
    const now = new Date()

    let age = now.getFullYear() - dateGiven.getFullYear()

    let isBirthdayPassed = false

    if(now.getMonth() > dateGiven.getMonth())
    {
        isBirthdayPassed = true
    }
    else if(now.getMonth() < dateGiven.getMonth())
    {
        isBirthdayPassed = false
    }
    else if(now.getMonth() === dateGiven.getMonth())
    {
        if(now.getDate() > dateGiven.getDate())
        {
            isBirthdayPassed = true
        }
        else if(now.getDate() < dateGiven.getDate())
        {
            isBirthdayPassed = false
        }
        else if(now.getDate() === dateGiven.getDate())
        {
            isBirthdayPassed = true
        }
    }

    if(!isBirthdayPassed)
        age--

    console.log(age)

}

//Calculate Difference Between Two Dates
function CalculateDateDifference(d,e)
{

    const date1 = new Date(d)
    const date2 = new Date(e)

    let dayInMs= 1000*60*60*24
    
    let diffInMs = (date1 - date2)
    diffInMs = Math.abs(diffInMs)

    let dateDiff = (diffInMs/dayInMs)
    dateDiff = Math.round(dateDiff)

    console.log(dateDiff + " days")

}

//Check Whether a Date Is a Weekend or Weekday
function IsWeekend(e)
{

    const dateGiven = new Date(e)

    let day = dateGiven.getDay()

    if(day === 0 || day === 6)
    {
        console.log("Weekend")
    }
    else
    {
        console.log("Weekday")
    }

}

//Calculate Employee Working Duration
function CalculateWorkDuration(n,m)
{
    const date1 = new Date(n)
    const date2 = new Date(m)

    let dateDiff = date2.getDate() - date1.getDate()
    if(dateDiff >= 1 || dateDiff < 0)
    {
        console.log("Invalid Entry")
        return
    }
        
    let totalHours = date2.getHours() - date1.getHours()
    let totalmins = date2.getMinutes() + date1.getMinutes()

    if(totalmins > 0)
        totalHours--

    console.log("Working Hours : " + totalHours)
    console.log("Working Minutes : " + totalmins)
    console.log(`Total Working Duration : ${totalHours} Hours ${totalmins} Minutes`)


}

console.log("\n *** Display Current Date and Time *** \n");
DisplayDateAndTime();

console.log("\n *** Calculate Age from Date of Birth *** \n");
CalculateAge("1974-10-30")

console.log("\n *** Calculate Difference Between Two Dates *** \n");
CalculateDateDifference("2026-11-26", "2026-11-27")

console.log("\n *** Check Whether a Date Is a Weekend or Weekday *** \n");
IsWeekend("2027-01-12")

console.log("\n *** Calculate Employee Working Duration *** \n");
CalculateWorkDuration("2026-11-28T09:20:00",
    "2026-11-29T18:20:00")