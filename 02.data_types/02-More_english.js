// Task: English Name of Last Digit
// Description: Receive a number, find its last digit,
// and print the English name of that digit.

function englishName(number) {
    let lastDigit = number % 10;

    switch (lastDigit) {
        case 0:
            return 'zero';
        case 1:
            return 'one';
        case 2:
            return 'two';
        case 3:
            return 'three';
        case 4:
            return 'four';
        case 5:
            return 'five';
        case 6:
            return 'six';
        case 7:
            return 'seven';
        case 8:
            return 'eight';
        case 9:
            return 'nine';
    }
}
console.log(englishName(512));
// two;

console.log(englishName(1));
// one;

console.log(englishName(1643));
// three;

/*
function solve(num) {
    let lastNum = 0;
    let numStr = String(num);

    for (let i = 0; i < numStr.length; i++) {
        lastNum = Number(numStr[i]);
    }

    if (lastNum === 1) {
        return 'one';
    } else if (lastNum === 2) {
        return 'two';
    } else if (lastNum === 3) {
        return 'three';
    } else if (lastNum === 4) {
        return 'four';
    } else if (lastNum === 5) {
        return 'five';
    } else if (lastNum === 6) {
        return 'six';
    } else if (lastNum === 7) {
        return 'seven';
    } else if (lastNum === 8) {
        return 'eight';
    } else if (lastNum === 9) {
        return 'nine';
    } else if (lastNum === 0) {
        return 'zero';
    }
}
*/
