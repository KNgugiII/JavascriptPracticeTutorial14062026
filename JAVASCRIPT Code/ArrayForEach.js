/* The For Each method is used to iterate over the elements of an array and apply a specified function(callback) to each element ,ie 

We can use the built in for each method of an array and send each element through a callback to a function

NOTE: with the built in array for each method, parameters such as element,array and index are provided for for callbacks

 */

/* Example001 ForEach on Numbers */
let arrNum=[100,200,300,400,500];

function funcMultiplyElements(element,index,array){
    
    array[index]=(element * 2);           /* Loops through each element multiplying it by 2 */
    console.log(element);
    
}//end function

arrNum.forEach(funcMultiplyElements);   /* here we pass the function as a callback */


/* Example002 ForEach on String */
let arrFruits=['apple','banana','mango','orange'];

function funcUpperCase(element,index,array){
    array[index]=element.toUpperCase();
    console.log(element);
}//end function

arrFruits.forEach(funcUpperCase);

/* OBSERVATION
I can't run the above foreach loop and get uppercase elements as their output - Don't know why! 
The console.log(element) function just outputs lower case elements.
*/

/* However, When I ran example002 as below funcUpperCase then funcDisplay, i get an UpperCase output. Bana mazee!

function funcUpperCase(element,index,array){
    array[index]=element.toUpperCase();
}//end function

function funcDisplay(element){
    console.log(element);
}//end function

arrFruits.forEach(funcUpperCase);
arrFruits.forEach(funcDisplay); */