"use strict";
let message1 = "hello"; //in TS datatype should be declared along 
console.log(message1);
//message1=2     
message1 = "kavya"; //Type 'number' is not assignable to type 'string' in TS
console.log(message1);
let age1 = 20;
console.log(age1);
let isinactive = false;
console.log(isinactive);
let numarray = [1, 2, 3];
console.log(numarray);
let data = "Hello"; //'any' datatype can be assigned here
console.log(data);
data = 2;
console.log(data);
function add(a, b) {
    return a + b;
}
console.log(add(3, 4));
console.log(add(3, "4"));
