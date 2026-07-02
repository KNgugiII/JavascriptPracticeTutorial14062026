/* Arrays are variable like structures that can hold more than 1 value.
Arrays indexes start at 0. 
An array is created by enclosing it in square brackets, ie [] and separating the values using comas
*/

/* Example of an array */
let fruits=['Mango','Banana','Pear']

/* To read all items in the Array, do as below;*/
console.log(fruits);

/* To read a value from an Array,use the index of the item as below; */
console.log(fruits[0]);         /*<-----Will print Mango */
console.log(fruits[1]);         /*<-----Will print Banana */
console.log(fruits[2]);         /*<-----Will print Pear */

/* To add an Item into the Array AS THE LAST ITEM, do as below;*/
fruits[3]='Orange';
console.log(fruits);

/* Alternatively, to add an ITEM TO THE END OF THE Array, you can use the push method as below; */
fruits.push('Tomato');
fruits.push('Apple');
console.log(fruits);

/* To REMOVE an element from the END OF AN ARRAY, use the POP method */
fruits.pop();
console.log(fruits);    /*<----The apple element will be missing from this array, ie it'll be removed */

/* To ADD an element TO THE BEGINING OF AN ARRAY, use the UNSHIFT method */
fruits.unshift('Lemon')
console.log(fruits);

/* To REMOVE an element from the BEGINING OF AN ARRAY, use the SHIFT method */
fruits.shift();
console.log(fruits);

/*To get the LENGTH of the array, use the length method as below*/
console.log(`The length of the array is ${fruits.length}`);

/* To get the Index of an element in an array PROVIDED THERE's A MATCH, use the INDEXOF method as below; */
let arrWeekDays=['Monday','Tuesday','Thursday','Sunday'];

let varIndex=arrWeekDays.indexOf('Monday');

console.log(varIndex);          /* Will return 0, ie ZERO */

let arrMonthNames=['January','March','September','December'];

let varIndex001=arrMonthNames.indexOf('December');

console.log(varIndex001);          /* Will return 3, ie THREE */

/* IF THERE's NO MATCH IN THE ARRAY, the indexof method will RETURN -1 WHICH CAN BE USED TO NOTIFY THE USER THAT VALUE DOESN'T EXIST. SEE BELOW; */

let arrEstates=['Kayole','Eastleigh','Dandora','Buruburu','Umoja','Fedha'];

let varSearchValue='Jericho';

let varIndex002=arrEstates.indexOf(varSearchValue);

if(varIndex002===-1)
    console.log(`${varSearchValue} IS NOT AVAILABLE in the array.`);
else
    console.log(`${varSearchValue} IS AVAILABLE in the array.`);
//end if
    

/* To Loop through an Array, one can use a For Loop as below; */
for(let i=0;i<arrEstates.length;i++){
    console.log(`At Index ${i} the value is ${arrEstates[i]}`);
}//end loop

/* ALTERNATIVELY, the above LOOP can be written as below; */
/* In the below instance , estate variable can be anything, even a letter like T or P . 
In this instance , the singular of the array has been utilized . */

for(let Estate of arrEstates){              
    console.log(Estate);  
}//end loop


/* To SORT an array in alphabetical ASCENDING order , use the SORT Method */
console.log(`The ASCENDING SORT IS AS FOLLOWS ${arrEstates.sort()}`);

/* To SORT an array in alphabetical DESCENDING order , use the SORT.REVERSE Method */
console.log(`The DESCENDING SORT IS AS FOLLOWS ${arrEstates.sort().reverse()}`);







