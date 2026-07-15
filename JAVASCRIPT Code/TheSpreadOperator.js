/* The SPREAD OPERATOR denoted by 3 preceeding dots ALLOWS an iterable such as an ARRAY or STRING to be EXPANDED INTO SEPARATE ELEMENTS , ie it UNPACKS THE ITEMS IN THE ARRAY or STRING INTO INDIVIDUAL ELEMENTS THEREBY ALLOWING FURTHER PROCESSES IF NEEDED*/

/* Example of the spread operator in Numbers */
let arrNumbers=[1,2,3,4,5,6];

/* To get the MAXIMUM number from the above using the Math.max function, one would do as below; */
let varMaxNum=(Math.max(...arrNumbers));

console.log(`The MAXIMUM value in the array is ${varMaxNum}`);

/* To get the MINIMUM number from the above using the Math.min function, one would do as below; */
let varMinNum=(Math.min(...arrNumbers));

console.log(`The MINIMUM value in the array is ${varMinNum}`);

/* Example001 of the spread operator in Strings */
let arrMonthNames=['January','February','March','July','June'];

/* To get Individualised Month names , see the below; */
console.log(...arrMonthNames);

/* Example002 of the spread operator in Strings */
let varUserName='Kennedy';

/* To get Individualised letters of the username variable , see the below; */
console.log(...varUserName);

/* To ADD hyphens to the letters of the username variable using the join method, see the below; */
let varLetters=[...varUserName].join('-');
console.log(varLetters);

/* ARRAYS CAN ALSO BE COMBINED USING THE SPREAD OPERATOR AS BELOW; */
let arrFruits=['Mango','Banana','Orange','Apple'];
let arrVegies=['Potatoes','Kales','Onions'];

/* To combine BOTH ARRAYS USING THE SPREAD OPERATOR, do as below; Note the COMMA */
let arrCombinedFoods=[...arrFruits,...arrVegies];

console.log(`The combined array is as follows; ${arrCombinedFoods}`);

/* NOTE: One can also ADD Values to the combined array as below; */
let arrCombinedFoods001=[...arrFruits,...arrVegies, 'eggs', 'unga'];

console.log(`The combined array with ADDED ITEMS is as follows; ${arrCombinedFoods001}`);