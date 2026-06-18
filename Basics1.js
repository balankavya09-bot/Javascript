console.log("Hello world")

var a=4
console.log(a)  // values
console.log(typeof (a)) //data type of element

let b=22.5
console.log(typeof (b)) 

//difference between var & let
var c=a+b
console.log(c)
var c="kavya"
console.log(c)


let d=a+b
console.log(d)
//let d="kavya"    //redeclaring a variable not allowed using let
//console.log(d)                   
d="kavya"         //but value can be reassigned using let
console.log(d)
console.log(typeof (d))


let required=true
console.log(typeof (required)) 

const pi=3.14
console.log(pi)
//pi=22/7              //cannot reassign value to a variable declared using const keyword.
//console.log(pi)



