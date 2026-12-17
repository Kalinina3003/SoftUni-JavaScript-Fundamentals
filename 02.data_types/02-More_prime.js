// Task: Prime Number Checker
// Description: Check if a number is prime and return true or false.

function primeNumberChecker(number) {
    if (number < 2) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}
console.log(primeNumberChecker(7));
// true;

console.log(primeNumberChecker(8));
// false;

console.log(primeNumberChecker(81));
// false;

/*
function solve(num) {
    let isPrime = true;

    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    return isPrime;
}
*/
