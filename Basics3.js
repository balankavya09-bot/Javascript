//Arrays
var marks=Array(6)
var marks=new Array(20,40,35,10,27,100)
var marks=[20,40,35,10,27,100]
console.log(marks[2])
marks[3]=14 //externally you can change the value
console.log(marks)
console.log(marks.length)  //to find the length of an array


marks.push(65) //adds an element at the end of an array
console.log(marks)

marks.pop()   //remove an element at the end of an array
console.log(marks)

marks.unshift(12) //adds an element at the beginning of an array
console.log(marks)

marks.shift() //removes an element at the beginning of an array
console.log(marks)





console.log(marks.indexOf(100))  //Returns the index value

console.log(marks.includes(120))  //Determines whether an array includes a certain element, returning true or false as appropriate.

let submarks=marks.slice(2,5)  
console.log(submarks)

let sum=0                    
for(i=0;i<marks.length;i++) 
{
    console.log(marks[i])
    sum=sum+marks[i]
}
console.log(sum)


let total=marks.reduce((sum,mark)=>sum+mark,0)   
console.log(total)

let average=marks.reduce((avg,mark)=>avg+mark/marks.length,0)
console.log(average)

//To find even numbers from a list of arrays using for loop
let evenscores=[]
let scores=[12,13,14,16]
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i])
    }
}
console.log(evenscores)

//To find even numbers from a list of arrays using filter method
let newfilterevenscores=scores.filter(score=>score%2==0)
console.log(newfilterevenscores)





//map method- for mapping the elements of an array
let mappedarray = newfilterevenscores.map(score=>score*3)
console.log(mappedarray)                                   //multiplied each element [ 12, 14, 16 ] by 3 

//To find the total value of the mapped array
let totalval = mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalval)                                      //sum of [ 36, 42, 48 ]


//using single step- filtered fist , mapped & multiplied by 3 and then found the total value 
var scores1 = [12,13,14,16]
let sumvalue = scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)   
console.log(sumvalue)


let fruits = ["banana","mango","apple","guava","orange"]
console.log(fruits.sort())         //sort function used to sort it in alphabetical order                     
console.log(fruits.reverse())      //reverse function used to reverse the already sorted list


var scores2 = [12,3,19,16,14]     
console.log(scores2.sort())       //digits sorting is not done properly using sort()  -output-[ 12, 14, 16, 19, 3 ]
console.log(scores2.sort((a,b)=>a-b))    //[ 3, 12, 14, 16, 19 ]
console.log(scores2.sort((a,b)=>b-a))    //[ 19, 16, 14, 12, 3 ]
