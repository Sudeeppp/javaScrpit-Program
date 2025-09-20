// fact
function factorial(num) {
    if (num === 0 || num === 1) {
        return 1;
    }
    return num * factorial(num - 1);
}


//strong
function isStrongNumber(num, originalNum = num, sum = 0) {
    if (num === 0) {
        return sum === originalNum;
    }  

    const digit = num % 10;
    sum += factorial(digit);
    return isStrongNumber(Math.floor(num / 10), originalNum, sum);
}

console.log(isStrongNumber(145));