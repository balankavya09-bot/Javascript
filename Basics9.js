//Polymorphism 
class Vehicle
{
    numberOfWheels()
    {
        console.log("cannot be defined")
    }
}
class Car extends Vehicle
{
    numberOfWheels()
    {
        console.log("car has four wheels")
    }
}
let v=new Vehicle()
v.numberOfWheels()
let c=new Car()
c.numberOfWheels()  //numberOfWheels overridden -same function but returning 2 different answer.


