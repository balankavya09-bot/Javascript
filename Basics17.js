//callback hell -This fuction is not recommended
function getUser(callback)
{
    setTimeout(()=>
    {
        console.log("user fetched")
        callback()
    },1000)
}
function getOrders(callback)
{
    setTimeout(()=>
    {
        console.log("order fetched")
        callback()
    },1000)
}
function processPayment(callback)
{
    setTimeout(()=>
    {
        console.log("payment processed")
        callback()
    },1000)
    
}
getUser(()=>        
{
    getOrders(()=>
    {
        processPayment(()=>
        {
            console.log("order completed")
        })
    })
})
/*Callback hell is  a situation where multiple callback functions are nested inside one another,
creating deeply indented code that is difficult to read, debug and maintain.
 Thus this fuction is not recommended.*/