//Objects

let person=
{
    firstname:'Tim',
    lastname:'Joe',
    age:24,
    fullname:function()           //To add function to the object
    {
        console.log(this.firstname+this.lastname)
    }
}

console.log(person.lastname)
console.log(person['lastname'])  //either it can be called (person.lastname)/(person['lastname'])
console.log(person.firstname)

person.firstname="Timdene"       //To change the first name externally
console.log(person.firstname)

person.gender="male"             //To add new property to the object
console.log(person)

delete person.gender             //To remove the property from the object
console.log(person)

console.log('gender' in person)  //gender in person is a false value since it was removed.

for(let key in person)           //To print enach element in the object
{ 
    console.log(person[key])  
}

console.log(person.fullname())    //calling the added function


