/*inner() remembers the variable 'message' even after outer() has finished executing.
This is called a closure in JS. When greet() is called, it still has access to 'message', so it prints: "Hello world"*/
function outer()
{
    let message="Hello world";
    function inner()   //inner() -it is defined inside outer() and it uses the variable 'message' from outer()
    {
        console.log(message)
    }
    return inner
}
const greet = outer();
greet()