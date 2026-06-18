//Execution Concepts - Hoisting
let marks=100   //Hoisting-all declaration should be done on top before the fuction call.
class Display
{
    displayMarks()
    {
        //let marks=100   //can be declared here as well
        let name="kavya" //all declaration should be done on top 
        console.log(name+" has scored " + marks)
        //let mark=100
    }
}
let display=new Display();
display.displayMarks()
