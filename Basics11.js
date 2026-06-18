//Encapsulation

class Marks
{
    #studentmark=10;
    display()
    {
        console.log("The student mark is: " + this.#studentmark)
    }
}
class kavya extends Marks
{
    display()
    {
        console.log("student mark"+ #studentmark)
    }
}

let m = new Marks();   //creating object
console.log(m.display())
let s=new kavya();
console.log(s.display())