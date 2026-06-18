//Scope Chain
let a=10  //this variable has global scope
class ScopeChainDemo
{
     outerDisplay()   //need not use functionn keyword because it is a class method
    {
        let b=20;   //this variable has outer scope
         function innerDisplay()   //fn used becoz-innerdisplay was defined inside a method,not a class method.
        {
            let c=30;          //this variable has inner scope
            console.log("inner scope variable " +c)
            console.log("outer scope variable " +b)
            console.log("global scope variable " +a)
        }
        innerDisplay();
    }

}
let scopechain=new ScopeChainDemo();   //call the function
scopechain.outerDisplay()
         
