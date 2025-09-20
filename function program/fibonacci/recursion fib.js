// function fib(a, b, length) {
//     if (length < 1) return;
//     console.log(a);
    
//     return fib(b, a + b, length - 1);
// }

// fib(0, 1, 10);

// function fibinRange(a, b, start, end) {
//     if (a > end) return;
//     if (a >= start) console.log(a);
    
//     return fibinRange(b, a + b, start, end);
// }

// fibinRange(0, 1, 10, 100);

// function fibAlternate(a, b, flag, length) {
//     if (length < 1) return;
//     if (flag) console.log(a);
    
//     return fibAlternate(b, a + b, !flag, length - 1);
    
// }

// fibAlternate(0, 1, true, 10);


function fibAlterInRaange(a, b, flag, start, end) {
    if (a > end) return;
    if (a >= start && flag) console.log(a);
    
    return fibAlterInRaange(b, a + b, !flag, start, end);
}

fibAlterInRaange(0, 1, true, 10, 100);