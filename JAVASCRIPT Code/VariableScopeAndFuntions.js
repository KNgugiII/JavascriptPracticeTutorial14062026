/* On Functions, */
/* Example of a function WITHOUT a PARAMETER, */

function Monday (){
    console.log(`Happy Birthday Eric`);
}//end function

Monday();           /* <-----This is how a function is called */

/* Example of a function WITH a PARAMETER, */

function Monday (username){
    console.log(`Happy Birthday ${username}`);
}//end function

Monday('Eric');         /* <-----This is how a function is called with its argument*/

/* Example of a function WITH MULTIPLE PARAMETERS, */

function Monday (username,age){
    console.log(`Happy Birthday ${username}`);
}//end function

Monday('Eric',2);         /* <-----This is how a function is called with multiple arguments*/


/* NOTE: When the ORDER OF THE PARAMETERS IS CHANGED & the function is called, the output will output but not as expected . Hence, be cautious. */

/* NOTE: Plain JavaScript does not support strict static parameter type enforcement directly within the function signature. Because JavaScript is a dynamically typed language, parameters can accept any data type natively.

To strictly force parameter types when your application is actively running, you must write conditional type checks inside the body of the function using operators like typeof. */


/* On VARIABLE SCOPE, 
Variable scope refers to where a variable is recognized and accessible (Local vs Global) */

/* When a variable is OUTSIDE a function, its a GLOBAL FUNCTION. For instance, */

let x=3

function functCallX(){
    console.log(x);
}//end function

functCallX();

/* When a variable is INSIDE a function, its a LOCAL FUNCTION. For instance, */

function functCallX(){
    let x=3
    console.log(x);
}//end function

functCallX();

/* BEST PRACTICE; It's best to have variables inside functions, ie LOCALIZED */

/* NOTE: Even if a variable is outside a function, ie a GLOBAL FUNCTION, if there's a LOCAL variable inside the function, the local function takes the PRECEDENCE. For instance, */

let x=3

function functCallX(){
    let x=3
    console.log(x);
}//end function

functCallX();