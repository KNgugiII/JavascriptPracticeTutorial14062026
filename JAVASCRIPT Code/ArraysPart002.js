                                    /* DESTRUCTURING */
/* Destructuring - It allows us to EXTRACT VALUES FROM ARRAYS & OBJECTS and then ASSIGN THEM TO VARIABLES
                In a convenient way. 
                STRAIGHT BRACKETS, ie '[]' can be used to perform ARRAY DESTRUCTURING
                CURLY BRACES, ie '{}' can be used to perform OBJECT DESTRUCTURING */

/* Example 001 - SWAP 2 ELEMENTS IN AN ARRAY */
let a=1;
let b=2;

/* On the left side of the below Array, array destructuring is taking place
On the right side, creation of the array is taking place */

[a,b]=[b,a];

console.log(a);         /* Should produce 2 */
console.log(b);        /*  Should produce 1 */

/* Example 002 - SWAP 2 ELEMENTS IN AN ARRAY */
const arrColors=['red','green','blue','black','white'];

/* To swap the red and blue in the above array , do the following */
[arrColors[0],arrColors[4]]=[arrColors[4],arrColors[0]];

console.log(arrColors);         /* Should produce ['white','green','blue','black','red'] */

/* Example 003 - Assigning array elements to variables*/

const arr002Colors=['red','green','blue','black','white'];

const [firstcolor,secondcolor,thirdcolor]=arr002Colors;

console.log(firstcolor);       /* Should produce red */
console.log(secondcolor);       /* Should produce green */
console.log(thirdcolor);        /* Should produce blue */

/* Its also possible to incorporate rest parameters in array destructuring . See below; */

const arr003Colors=['red','green','blue','black','white'];

const [firstcolor003,secondcolor003,thirdcolor003,...extracolors003]=arr003Colors;
console.log('--------------------------------------------------------------')
console.log(firstcolor003);       /* Should produce red */
console.log(secondcolor003);       /* Should produce green */
console.log(thirdcolor003);        /* Should produce blue */
console.log(extracolors003);        /* Should produce an array of ['black','white'] */

/* Example 004 - Extract values from objects*/

const objPerson001={
    fName:'SpongeBob',
    lName:'Squarepants',
    age:30,
    job:'FryCook',
}

/* NOTE: Patrick doesn't HAVE A JOB - w/ Desctructuring, one can assign DEFAULT VALUES */
const objPerson002={    
    fName:'Patrick',
    lName:'Star',
    age:37,
}

/* Observation: The object properties like fName, lName should match on the left side of the Object Destructuring */
const {fName,lName,age,job='Unemployed'}=objPerson001;
console.log('--------------------------------------------------------------')

console.log(fName);
console.log(lName);
console.log(age);
console.log(job);       /* Patrick's job property will result in Unemployed while Spongebob's will show FryCook */

/* Example 005 - Destructure in Function parameters*/



                            /* NESTED OBJECTS */
/* Nested Objects are objects inside other objects. They allow the developer to represent more complex data structures. For instance, a Child Object being enclosed in a Parent Object */

/* Note: Objects can contain arrays as shown below by the hobbies . 
Note: Objects can also contain other objects as shown by the Address001 object */
const Person001={
    fName:'SpongeBob',
    lName:'Squarepants',
    age:30,
    job:'FryCook',
    hobbies:['Karate','Taekwondo','Martial Arts'],
    Address001:{
        Street:'125 Conch Street',
        City:'Bikini Bottom',
        Country:'International Water',
    }
}

console.log('----------------------NESTED-OBJECTS---------------------------------------')

console.log(Person001.fName);
console.log(Person001.lName);
console.log(Person001.age);
console.log(Person001.job);

/* Use the [x] to get the first indexed value of the array*/
console.log(Person001.hobbies[0]);

/* Use the dot operator to drill down to the child object property */
console.log(Person001.Address001.Country);


                                /* HOW TO WORK WITH AN ARRAYS OF OBJECTS */
/* Example001 */
const arrFruits=[
                {name:'apple', color:'red', calories:95},
                {name:'orange', color:'orange', calories:45},
                {name:'banana', color:'yellow', calories:105},
                {name:'coconut', color:'white', calories:159},
                {name:'pineapple', color:'yellow', calories:37},
            ];

console.log('----------------------ARRAYS-OF-OBJECTS---------------------------------------')

/* To get the property of any of these objects, do as below; */
console.log(arrFruits[0].name);     /* Should result in apple */
console.log(arrFruits[1].color);     /* Should result in orange */
console.log(arrFruits[4].calories);     /* Should result in 37 */

/* To add a new object to the array, use the Push method as below;*/

arrFruits.push({name:'grapes', color:'purple', calories:62});

console.log(arrFruits);

/* To remove an object from the array, use the Pop method as below;*/

arrFruits.pop();

console.log(arrFruits);

/* To remove elements AT CERTAIN INDICES, use the SPLICE method as below;*/

arrFruits.splice(1,2);

console.log(arrFruits);

/* With Array Objects, one can loop through the elements using the ForEach Method,
                    one can Map the elements,
                    one can Filter the elements,
                    one can Reduce the elements */

console.log('----------------------ARRAY-SORT-METHOD---------------------------------------')

                    /* ARRAY SORTING */
/* The sort() method is used to SORT THE ELEMENTS OF AN ARRAY IN PLACE
NOTE: It sorts elements as strings in LEXICOGRAPHIC order, NOT ALPHABETICAL
LEXICOGRAPHIC means alphabets + numbers + symbols are output as strings */

/* Example001 - Sort an array of fruits*/
const arrFruits001=['apple', 'orange', 'banana', 'coconut', 'pineapple'];

arrFruits001.sort();

console.log(arrFruits001);  /* Will result in  ['apple', 'banana', 'coconut', 'orange', 'pineapple'] */


/* Example002 - Sort an array of numbers*/
const arrNumbers=[10,1,3,2,9,8,5,4,6,7];

arrNumbers.sort();

console.log(arrNumbers); /* Will result in 1,10,2,3,4,5,6,7,8,9 AS OPPOSED TO 1,2,3,4,5,6,7,8,9,10 */

/* To get the correct ASCENDING SORT, do as below; */
arrNumbers.sort((a,b) => a-b);

console.log(`The sorted array in ASCENDING ORDER is as follows ${arrNumbers}`);

/* To get the correct DESCENDING SORT, do as below; */
arrNumbers.sort((a,b) => b-a);

console.log(`The sorted array in DESCENDING ORDER is as follows ${arrNumbers}`);

/* Example003 - Sort an array of objects*/

const arrObjCartoonCharacters=[
                                {name:'Spongebob',age:30,gpa:3.5},
                                {name:'Squidward',age:55,gpa:3.8},
                                {name:'Patrick',age:20,gpa:1.5},
                                {name:'Sandy',age:22,gpa:4.5},
                                {name:'Mr.Krab',age:68,gpa:2.5},
                                ];

/* To sort in ASCENDING ORDER BY AGE, do as below; */
arrObjCartoonCharacters.sort((a,b) =>a.age-b.age)

console.log(arrObjCartoonCharacters);

/* To sort in DESCENDING ORDER BY AGE, do as below; */
arrObjCartoonCharacters.sort((a,b) =>b.age-a.age)

console.log(arrObjCartoonCharacters);

/* IMPORTANTTo sort in ASCENDING ORDER BY name, do as below; */
arrObjCartoonCharacters.sort((a,b) =>a.name.localeCompare(b.name));

console.log(arrObjCartoonCharacters);

                                /* HOW TO SHUFFLE AN ARRAY */
/* This topic is very useful if one wants to CREATE A GAME THAT WILL REQUIRE SOME SORT OF RANDOMNESS */

const arrPlayingCards=['A',2,3,4,5,6,7,8,9,10,'J','Q','K'];

ShuffleCards(arrPlayingCards);

/* The Fisher Yates Algorithm */
function ShuffleCards(cards){

    for(let iCounter=cards.length-1;iCounter>0;iCounter--){
        const random=Math.floor(Math.random()*(iCounter +1));

        [cards[iCounter],cards[random]]=[cards[random],cards[iCounter]];


    }// loop

}//end function

console.log(arrPlayingCards);