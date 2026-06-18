//Classess in JavaScript

module.exports=class Person
{
    constructor(firstname,lastname)
    {
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname()
    {
        console.log(this.firstname+this.lastname)
    }
    age=25
    get location()       
    {
        return 'canada'
    }
}
/*let person=new Person()
console.log(person.age)
console.log(person.location)

//creating another object
let person1=new Person("Tim","Joseph")  //we are calling the parameterized constructor
console.log(person1.fullname())
let person2=new Person("chris","Jhons")
console.log(person2.fullname()) */