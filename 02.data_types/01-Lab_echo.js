// Task: Echo Type
// Description: Print the type of a parameter and display its value only if it is a string or a number.

function echoType(parameter) {
    let valueParameter = typeof parameter; 
    console.log(valueParameter);

    if (valueParameter == 'string' || valueParameter == 'number') {
        console.log(parameter);
    } else {
        console.log('Parameter is not suitable for printing');
    }
}
echoType('Hello, JavaScript!');
// string
// Hello, JavaScript!

echoType(18);
// number
// 18

echoType(null);
// object
// Parameter is not suitable for printing

/*
function solve(parameter) {
    console.log(typeof(parameter));
    
    if (typeof(parameter) === 'string' || typeof(parameter) === 'number') {
        console.log(parameter);
    } else {
        console.log('Parameter is not suitable for printing');
    } 
}
*/
