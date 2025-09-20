let n = 9999;
while (n > 9) {
    let sum = 0;
    while (n > 0) {
        sum += n % 10;
        n = Math.trunc(n / 10);
    }
    n = sum;

}
console.log(n);

let obj = {
    name:"sp"
}
let obj2 = {
    name:"sp"
};
console.log(obj.name==obj2.name);
