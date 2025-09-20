function power(base, exp) {
    if (exp === 0) {
        return 1;
    }
    return base * power(base, exp - 1);
}

function isArmstrongNumber(num, length = num.toString().length, sum = 0, original = num) {
    if (num === 0) return sum === original;

    let digit = num % 10;
    sum += power(digit, length);

    return isArmstrongNumber(Math.floor(num / 10), length, sum, original);
}

console.log(isArmstrongNumber(153)); // true

