//OOPS CONCEPT -Inheritance

const Person = require("./Basics7");

class Pet extends Person          //after Person click control+space to import 
{
    get location()
    {
        return "USA"
    }
    constructor(firstname,lastname)
    {
        super (firstname,lastname)
    }
}
let pet = new Pet("Sam","San")
console.log(pet.fullname())
console.log(pet.location)
