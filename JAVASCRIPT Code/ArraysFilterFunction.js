/* The Array Filter method CREATES A NEW ARRAY BY FILTERING OUT ELEMENTS 
CAN BE USED TO CONFIRM OR NEGATE A CONDITION THEREBY FILTERING THE RESULTS FROM THE ORIGINAL DATA SET
*/

/* Example001 on Numbers */
let varAges=[14,15,18,19,13,35];

function funcGetAdults(element){
    return element>=18;
}//end function

let varTheAdults=varAges.filter(funcGetAdults);

console.log(`The adults are ${varTheAdults}`);

function funcGetChildren(element){
    return element<18;
}//end function

let varTheMinors=varAges.filter(funcGetChildren);

console.log(`The minors are ${varTheMinors}`);

/* Example001 on Strings */
let varFruit=['Pomegranate','Coconut','Apple','Pear','Mango','Berry','Orange','Banana'];

function funcShortNameFruits(element){
    return element.length<=6;
}//end function

let varShortNamedFruits=varFruit.filter(funcShortNameFruits);

console.log(`Fruits with equal to or less than 6 letters include ${varShortNamedFruits}`);

function funcLongNameFruits(element){
    return element.length>6;
}//end function

let varLongNamedFruits=varFruit.filter(funcLongNameFruits);

console.log(`Fruits with more than 6 letters include ${varLongNamedFruits}`);

