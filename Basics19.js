//Async &  Await

const demo = async()=>
{
    let a=await "Hello, Welcome to obsqura"
    console.log(a)
}
console.log(1)
demo()
console.log(2)



async function fetchData()
{
    try
    {
        let response=await fakeApiCall()
        console.log("Data Received:" +response)
    }
    catch(error)
    {
        console.error("Error Happened " +error.message)
    }
}

function fakeApiCall()
{
    return new Promise((_, reject) => 
    {
        setTimeout(()=>
        {
            reject(new Error("Failed To Fetch Data" ));
        },1000)     
    })
}
fetchData()