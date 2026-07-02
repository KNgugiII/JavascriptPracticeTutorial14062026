/* CallBack - A function that is passed as an argument in another function
This guarantees that the function passed in as an argument RUNS NEXT */

/* Call backs are used to handle asynchronous operations, ie operations that take quite some time */

/* We are not sure when these activities will complete but when they do, there are steps that need to follow next */

/* Step001 */
/* function funcHello(){
    console.log('Goodmorning');
    
} *///end function

/* Step002 */
/* funcHello(); */

/* Step003 */
/* function funcEvening(){
    console.log('Goodevening');
    
} *///end function

/* To ensure funcEvening runs right after funcHello, 2 things need to happen.
1-funcHello needs to receive the funcEvening as an argument. Note, it should be funcEvening and not funcEvening() The parenthesis will CORRUPT the follow and ensure funcEvening runs first - hence DO NOT INCLUDE THE parenthesis.
2- In the funcHello function, a parameter needs to be added and which will be called before the function ends */

/* Step001A Pass the evening function as an argument to the Hello function without the parenthesis */

funcHello(funcEvening);         

/* Step002A Add a parameter to the hello function and call it as below; */

function funcHello(callback){
    console.log('Goodmorning');
    callback()                      /* <--------At this point , the callback parameter can have () */
}//end function

function funcEvening(){
    console.log('Goodevening');
    
}//end function

/* Example002 To sum 2 values together */

funcAddMath(5,8);

function funcAddMath(x,y){
    let varResult=(x+y);

    console.log(`The Total is ${varResult}`);
    
}//end function

function funcRestOperator(...string){

    console.log(string.join('--'));

}//end function

let varFinalResult=funcRestOperator('Spongebob','Square','Pants','IV')

console.log(varFinalResult);


/* In order to call funcRestOperator from funcAddMath , the procedure is as below; */

function funcAddMath001(callback,x,y){
    let varResult=(x+y);

    console.log(`The Total is ${varResult}`);
    callback('Uhuru','Muigai','Kenyatta','Kamau')
}//end function

function funcRestOperator001(...string){

    console.log(string.join('--'));

}//end function


funcAddMath001(funcRestOperator001,9,10);