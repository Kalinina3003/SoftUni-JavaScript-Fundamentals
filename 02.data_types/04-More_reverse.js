// Task: Reverse String
// Description: Receive a string, reverse it,
// and print the reversed string.

function reverseString(word) {
    word = String(word);

    let result = '';

    for (let symbol of word) {
        result = symbol + result;
    }

    console.log(result);
}
reverseString('Hello');
// olleH;

reverseString('1234');
// 4321;

/*
function solve(str) {
    let result = '';

    for (let i = str.length - 1; i >= 0; i--) {
        result += `${str[i]}`;
    }

    console.log(result);
}
*/
