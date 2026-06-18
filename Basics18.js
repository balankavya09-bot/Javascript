//Promise method syntax
/* let promise = new Promise(function(resolve,reject)
{
})     */

//then() - Runs when promise succeeds
const mypromise = Promise.resolve("Hello welcome to Obsqura")
mypromise.then(msg=>
{
    console.log(msg)
})

//catch  - Runs when promise fails
Promise.reject("something wrong")
.catch(error=>
{
    console.log("Error",error)
})

//finally() is a method that executes code regardless of whether a Promise is fullfilled (success') or rejected (failure)
Promise.resolve("hello")
.then(result=>
{
    console.log(result)
})
.finally(()=>
{
    console.log("finally runs always")
})