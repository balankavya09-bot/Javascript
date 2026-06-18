//This keyword - 'This' refers to the current object(instance) of the class

class Demo
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }
    display()
    {
        console.log("name= "+this.name)
        console.log("age= "+this.age)
    }
}
let d=new Demo("Kavya",28);
d.display()