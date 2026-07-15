/* Function Expressions refer to a way of DEFINING FUNCTIONS as EITHER VALUES OR VARIABLES */
/* NOTE: In Javascript, its A-OKAY to PASS FUNCTIONS AS VALUES OR ARGUMENTS*/

/* Example001 Defining a function as a variable */

const cGreetings=function(){
    let varPresentTime=12;

    if (varPresentTime<12)
        console.log('Goodmorning');
    else
        console.log('Goodafternoon'); 
    //end if

}//end function

cGreetings();

/* Example002 Defining a function as a VALUE OR ARGUMENT */

function Hello(){
    console.log('Hello');
}//end function

/* The setTimeout function accepts a callback as well as the timer duration */
/* The below function will call the above Hello function after 3 seconds */
setTimeout(Hello,3000);         

/* NOW, in Javascript, a FUNCTION CAN BE PASSED AS A VALUE OR AS AN ARGUMENT WITH THE ABOVE BEING REWRITTEN AS; */

setTimeout(function(){          /* In function expressions, FUNCTION NAMES ARE NOT NECESSARY */
    console.log('Vipi mtunguyaz');
},3000)

/* OBSERVATION: The setTimeout function has another counterpart, the setTimeout hence BE CAREFUL ABOUT THE CASE */

/* Example003 */

const cNumbers=[1,2,3,4,5,6,7,8,9,10,11];

function funcSquareNumbers(element){
    return Math.pow(element,2)      /* This function will SQUARE the values in the array */
}//end function

const sqNumbers=cNumbers.map(funcSquareNumbers);

console.log(`The squared values are as follows: ${sqNumbers}`);

/* ALTERNATIVELY, THE ABOVE FUNCTION COULD HAVE BEEN REWRITTEN AS THE BELOW FUNCTION EXPRESSION; */

const CubedNumbers001=cNumbers.map(function(element){      /* <-----Note theres no function name */
    return Math.pow(element,3)
})//end function

console.log(`The cubed values are as follows: ${CubedNumbers001}`);


/* To Get Even Numbers from the above , see below Function Expression */ 

const evenNumbers=cNumbers.filter(function(element){
    return element % 2 ===0
})//end function

console.log(`The even values are as follows: ${evenNumbers}`);


/* ARROW FUNCTIONS
These are a conscise way of writing function expressions. Their format is as below;
(parameters) => some code */

/* Example001 */
function Greetings001(){
    console.log('Hello Tuesday');
}//end function

/* The above function can be rewritten as;*/
let myGreetings=() => console.log('Hello Tuesday');

myGreetings();

/* Example002 */
const itemPrices=[10,4,3,1,10]

const TotalPrice= itemPrices.reduce((previous,next) => (previous + next));

console.log(TotalPrice);