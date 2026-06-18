//Typescript is type specific.datatype should be declared along

let message1:string="hello"     
console.log(message1)
//message1=2     
message1="kavya"                  //Type 'number' is not assignable to type 'string' in TS
console.log(message1)

let age1:number =20
console.log(age1)

let isinactive:boolean=false
console.log(isinactive)

let numarray:number[]=[1,2,3]
console.log(numarray)

let data:any="Hello"   //'any' datatype can be assigned here
console.log(data)
data=2
console.log(data)


function add(a:number,b:number):number   //:number at end is the return type of the function
{
    return a+b
}
console.log(add(3,4))
//console.log(add(3,"4"))



let user:
{
    name:string,
    age:number
}={
    name:"bob",
    age:24
}
//user.location:string=string:"USA"
console.log(user)
