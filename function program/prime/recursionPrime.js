function isPrime(n, r = Math.trunc(n / 2)) {
     if(n < 2) return false;
    if (r == 1) return true;
    if (n % r == 0) return false;
    
    return isPrime(n, r - 1);

    
}
console.log(isPrime(5));
