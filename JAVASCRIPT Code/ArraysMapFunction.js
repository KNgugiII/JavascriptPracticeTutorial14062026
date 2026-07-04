/* .map() - accepts a call back and applies that function to each element of an array 
Its very similar to the ForEach method of an array with the ONLY DIFFERENCE BEING that this RETURNS A NEW ARRAY

IMPORTANT: BY RETURNING A NEW ARRAY, Its PRESERVES THE ORIGINAL FROM BEING EDITED
*/

/* Example001 Map on Strings*/

/* The Constant has been used deliberately to show that the values don't change */
const Students=['Spongebob','Squidward','Sandy','Patrick']; 

function funcUpperCase(element){
    return element.toUpperCase();
}

const studentsUpper=Students.map(funcUpperCase);    /* Capitalizes each element of the array */

console.log(studentsUpper);

/* Example001 Map on Dates*/

const NewDates=['2026/7/4','2025/10/3','1999/12/31']

function funcDates(element) {
    const parts=element.split('/');     /* This implies where the dates are being separated by */
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

const updatedDates=NewDates.map(funcDates);

console.log(updatedDates);
