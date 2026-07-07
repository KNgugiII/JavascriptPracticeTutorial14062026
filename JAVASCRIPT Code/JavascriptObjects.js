/* An object is a COLLECTION OF RELATED PROPERTIES OR METHODS that can REPRESENT REAL WORLD OBJECTS like people, places, products etc
Properties are things that an object has such as a name, age, height, color while the method refers to a function of the said object, ie what it does - for instance, applyborder , double values , capitalize strings etc

Format of creating an object is as below;

object={
    key:value ,
    function()
}
 */

/* Example001 */
const Person001={
    fName:'Clark',
    lName:'Kent',
    Age:19,
    IsStudent:true,
    SayHello:function(){console.log('Hi, I am Clark Kent')},    /* The SayHello method has been written as an arrow function */
    Eating:() => console.log('I am eating Yams'),     /* The eating method has been written as an arrow function */
}

/*To get the values, do as below; */
console.log(Person001.fName)
console.log(Person001.lName)
console.log(Person001.Age)
console.log(Person001.IsStudent)
Person001.Eating()      /* This is how the Eating method has been INVOKED */
Person001.SayHello()      /* This is how the Say Hello method has been INVOKED */

                            /* WHAT IS THIS IN RELATION TO JAVASCRIPT OBJECTS */
/* This is a key word that can be used to refer to the IMMEDIATE object. 
Can be interchanged with the object name. 
For instance, Persona001.fName can be REWRITTEN AS this.fName */

const myComputer={
    name:'Home Computer',
    processor:'i5',
    RAM:12,
    storage:932,
    Greeting:function(){console.log(`This computer name is ${this.name}`)} /* <------this has been used in the contect of myComputer */

    /* NOTE:Another way the Greeting function could have been WRITTEN is as below; */
    /* Greeting:function(){console.log(`This computer name is ${myComputer.name}`)} */
}

/* To invoke the Greeting, do as below; */
myComputer.Greeting();


/* Note: If you use this outside the context of an Object, you'll return the Window object. For instance,
 */


console.log(this);      /* Goes to show that we are in the window object - hence be CONTEXT SPECIFIC */

/* Also Note: When using 'this' keyword, it CANNOT BE USED IN ARROW EXPRESSIONS as it'll still imply the Window object. For instance; */

const myComputer001={
    name:'Home Computer',
    processor:'i5',
    RAM:12,
    storage:932,
    Greeting:() => {console.log(`The computer processor is ${this.processor}`)}  /* Output: undefined - this is because the window object doesn't have a processor property */
}

myComputer001.Greeting();


                                    /* CONSTRUCTORS */
/* Constructors refer to the SPECIAL METHOD FOR DEFINING THE PROPERTIES AND METHODS OF OBJECTS. 
We can use constructors to CREATE MANY OBJECTS INSTEAD OF TYPING THEM MANUALLY
The method involves PASSING SOME UNIQUE DATA to the constructor to construct the objects */

function VehicleInfo(make,model,year,color){
    this.make=make,
    this.model=model,
    this.year=year,
    this.color=color,
    this.drive=function(){console.log(`You drive a ${this.make}`)}
}

/* To create the objects, we need to instantiate them USING THE NEW KEYWORD */
const car1= new VehicleInfo('Chevrolet','Impala',2010,'blue');

console.log(car1.make);
console.log(car1.model);
car1.drive();

/* Creating another object using the above constructor should be quick as shown below; */
const car2=new VehicleInfo('Ford','Ranger',2024,'Red');

console.log(car2.make);
console.log(car2.model);
car2.drive();

                                        /* CLASSES
Classes are an ES6 feature that provides a more STRUCTURED AND CLEANER WAY TO WORK WITH OBJECTS COMPARED TO TRADITIONAL CONSTRUCTOR FUNCTIONS 
Easiest way to remember, a class is just THE CONSTRUCTOR KEYWORD INSIDE A CLASS
NOTE: INSIDE A CLASS, you do not need to use the FUNCTION KEYWORD
*/

/* Step001-Start of like a constructor */
function Shopping(itemname,itemprice){
    this.itemname=itemname,
    this.itemprice=itemprice,

    this.DisplayPriceInfo=function(){
        console.log(this.itemname);
        console.log(this.itemprice);
    }
}

const Purchase001=new Shopping('Shirt',19.99);

Purchase001.DisplayPriceInfo();


/* Step002
Wrap the constructor in a class. Remember to substitute the MAIN function key word with the Constructor keyword
Also - in Classes, its not necessary to use the function keyword, ie the displayproductinfo function */

class Product {

    constructor(itemname,itemprice){
        this.itemname=itemname;
        this.itemprice=itemprice;
    }

    DisplayProductInfo(){
        console.log(`You bought a ${this.itemname}`);
        console.log(`It cost you $${this.itemprice.toFixed(2)}`);
    }

}

const Purchase002=new Product('Trousers',300.75)
const Purchase003=new Product('Shirt',30)
const Purchase004=new Product('Blouse',36.5)

Purchase002.DisplayProductInfo()
Purchase003.DisplayProductInfo()
Purchase004.DisplayProductInfo()

                                            /* STATIC KEYWORD */
/* The STATIC KEYWORD defines the properties or methods that belong to a class itself rather than the objects created from that class (The class owns anything static, not the object).  */

class clsUser {

    static UserCount=0;

    constructor(userName) {
        this.userName=userName;

        clsUser.UserCount++;
    }
}

const User1=new clsUser('Spongebob');
console.log(User1.userName)     /* This will return Spongebob */

console.log(User1.UserCount)            /* WILL RETURN UNDEFINED as the UserCount property belongs to clsUser and not User1 */

/* The correct way to get the count would be as below; */

console.log(clsUser.UserCount)   

                                    /* INHERITANCE */
/* INHERITANCE allows a new class to inherit the properties and methods of the parent class
In such a scenario, the parent class has MOST OF THE PROPERTIES AND METHODS the children classes will need. For instance with an animal parent class, sleeping, eating are some of the base properties and methods, they could hold */

/* ALWAYS REMEMBER THE DRY PRINCIPLE - DO NOT REPEAT YOURSELF */

class Animal{

    eat(){
        console.log(`${this.animalName} is eating.`);   
    }

    sleep(){
        console.log(`${this.animalName} is sleeping.`);   
    }

}

class Cat extends Animal{

    animalName='Whiskers';

    Sound(){
        console.log(`This cat ${this.animalName} makes a purring sound.`);   
    }

}

class Dog extends Animal{
    
    animalName='Bruno';

    Sound(){
        console.log(`This dog ${this.animalName} makes a barking sound.`);   
    }

}

const myCat=new Cat;
const myDog=new Dog;

myCat.eat();
myCat.sleep()
myCat.Sound();

myDog.eat();
myDog.sleep()
myDog.Sound();


/*                                              THE SUPER KEYWORD
The super keyword is used in classes to call the constructor or access the properties and methods of a parent class which is also known as Superclass */

/* In the parent class, code that will be synonimous with the other classes can be moved there with the necessary parameters being shared in the constructor arguments lists */

/* Also , with the Super Key word , you can extend a method found in the parent class that'll be shared by the children classes */


class parentAnimal{

    constructor(name,age){
        this.name=name,
        this.age=age
    }

    move(varSpeed){
        console.log(`${this.name} can move at a speed of ${varSpeed}km/hr.`);     
    }

}

class childCat extends parentAnimal{

    constructor(name,age,runspeed){
        super(name,age);
        this.runspeed=runspeed
    }


    run(){
        super.move(this.runspeed)   /* This is how to extend the run method of the parent*/
    }


}

class childFish extends parentAnimal{
    
    constructor(name,age,swimspeed){
        super(name,age);
        this.swimspeed=swimspeed
    }

    swim(){
        super.move(this.swimspeed)   /* This is how to extend the run method of the parent*/
    }

}

class childHawk extends parentAnimal{
    
    constructor(name,age,flyspeed){
        super(name,age);
        this.flyspeed=flyspeed
    }

    fly(){
        super.move(this.flyspeed)   /* This is how to extend the run method of the parent*/
    }

}

const clsCAT001=new childCat('Tom',3,5);
const clsFish001=new childFish('Jerry',2,18);
const clsHawk001=new childHawk('BugsBunny',5,50);

clsCAT001.run();
clsFish001.swim();
clsHawk001.fly();

                                    /* GETTERS AND SETTERS */
/* Getter - A special method that makes a property Readable.
Setter - A special method that makes a property Writeable. 
Both of these can be used TO VALIDATE USER INPUT AND ENSURE ONLY DESIRABLE DATA IS INPUT
*/

/* Example001 */

class clsRectangle{

    constructor(userWidth,userHeight){
        console.log(`The Width and Height is ${userWidth} & ${userHeight} respectively.`);
    }
    

}

/* Imagine if a user input the below entries - It'd be disastrous*/
const myRectange=new clsRectangle(-10000,'pizza')

/* To rectify, add Getters and Setters as shown below; */

class clsRectangle001{

    constructor(userWidth,userHeight){

        this.userWidth=userWidth;
        this.userHeight=userHeight;
        
    }

    set userWidth(newWidth){
        if (newWidth>0)
            this._userWidth=newWidth;   /* Using an Underscore prefix tells other developers that this is a private property that shouldn't be tampered with. */
        else
            console.error(`The Width MUST BE A POSITIVE NUMBER!`);
    }

    set userHeight(newHeight){
        if (newHeight>0)
            this._userHeight=newHeight;   /* Using an Underscore prefix tells other developers that this is a private property that shouldn't be tampered with. */
        else
            console.error(`The Height MUST BE A POSITIVE NUMBER!`);
    }
    /* The above set methods show how to WRITE DESIRED VALUES INTO YOUR CLASS BY VALIDATING WHAT IS ENTERED - NOTE - If you STOP HERE, you won't be able to read from the parameters*/

    get userWidth(){
        return this._userWidth;
    }

    get userHeight(){
        return this._userHeight;
    }

    /* NOTE: With get , we can access a property not listed using the dot notation. see below; */
    get recArea(){
        console.log(`The area of the rectangel is ${(this.userWidth * this.userHeight)}cm2`);
    }

}

const myRectange001=new clsRectangle001(60,30)

console.log(myRectange001.userWidth);
console.log(myRectange001.userHeight);
console.log(myRectange001.recArea);