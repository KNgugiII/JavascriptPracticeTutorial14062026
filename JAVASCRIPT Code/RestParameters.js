/* Rest Parameters are the OPPOSITE of the Spread operator. 
Rest Parameters (...rest) also denoted by 3 preceeding dots ALLOWS A FUNCTION TO WORK WITH A VARIABLE NUMBER OF ARGUMENTS BY BUNDLING THEM INTO AN ARRAY */

/* Example001 on STRINGS*/
const Food1='Humberger';
const Food2='Pizza';
const Food3='Ramen';
const Food4='Noodles';

function funcTodaysMenu(...foods){
    console.log(foods);
}//end function

funcTodaysMenu(Food1,Food2,Food3,Food4);           /* Bundles a number of arguments into an array */

/* Example002 on NUMBERS */
/* A function to sum a bunch of numbers together */

function funcSumNumbers(...varsum){
    let varResult=0;

    for(let TCounter of varsum){
        varResult+=TCounter;
    }

    return `The Total is ${varResult}`;
}//end function

let varSumNum=funcSumNumbers(1,2,3,4,5);

console.log(varSumNum);


/* Example003 on NUMBERS */
/* A function to get the AVERAGE of numbers */

function funcGetAverage(...varNumbers){

    let varResult=0;

    for (let iCounter=0;iCounter<=((varNumbers.length)-1);iCounter++){
        varResult=varNumbers[iCounter] + varResult;
    }//end for

    varResult=varResult/varNumbers.length;

    return `The Average is ${varResult}`

}//end function

let varAnswer=funcGetAverage(75,100,85,90,50);

console.log(varAnswer);


/* OBSERVATION WITH REST PARAMETERS
The parameters should not be SAVED in a variable but rather should be displayed as a number of arguments that have been separated by a coma. For instance ,

let varArguments=(75,100,85,90,50);    

console.log(funcGetAverage(varArguments))    This is approach leads to wrong output


Correct Method;
console.log(funcGetAverage(75,100,85,90,50));  Display them as a number of arguments so as to get correct output
 */