//String functions

let day="tuesday"
console.log(day.length)  //It finds the length of the string "tuesday"


let subday=day.slice(0,4)  //from 0th index(T) to 4th index, exculding the 4th index
console.log(subday)


//dividing the day into 2 arrays
let splitday=day.split("s")
console.log(splitday[0])
console.log(splitday[1])

//To find the difference of 2 values
let date='23'
let nextdate='27'
let diff=parseInt(nextdate)-parseInt(date)
console.log(diff)


let newQuote=day+" is funday"
console.log(newQuote)


//To find the index of 'day' in 'Tuesday is funday'
let val=newQuote.indexOf("day")
console.log(val)
let value=newQuote.indexOf("day",5)     //it will search after 4th index if there is any 'day'
console.log(value)


//To find the count of 'day' in the quote 'Tuesday is funday'
let count=0
while(val !==-1)
{
    count++
    val=newQuote.indexOf("day",val+1)
}
console.log(count)