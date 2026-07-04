/* The arrays Reduce function reduces the elements of an array to a single value */
/* Can be used to get the Total from the array or the Minimum or Maximum values from an array */

let varGrades=[75,65,90,85,57,91];

function funcGetMaxValue(previous,next){
    return Math.max(previous,next);
}//end function

let varMaxValue=varGrades.reduce(funcGetMaxValue);

console.log(`The Maximum value is ${varMaxValue}.`);

function funcGetMinValue(previous,next){
    return Math.min(previous,next);
}//end function

let varMinValue=varGrades.reduce(funcGetMinValue);

console.log(`The Minimum value is ${varMinValue}.`);
