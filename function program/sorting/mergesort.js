function msort(arr) {
  if (arr.length == 1) return ;
    let left = [];
    let right = [];
    let mid = Math.trunc(arr.length / 2);

    for (let i = 0; i < mid; i++) {
        left[i] = arr[i];
    }
    for (let i = 0; i < arr.length-mid; i++) {
        right[i] = arr[i+mid];
    }
    msort(left);
    msort(right);
   return merge(left, right, arr);
   // return arr; 
}

function merge(a, b, c) {
    
    let i = 0; j = 0,k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            c[k++] = a[i++];
        } else {
            c[k++] = b[j++];
        }
    }
    while (i < a.length) {
        c[k++] = a[i++];
    }
    while (j < b.length) {
        c[k++] = b[j++];
    }
    return c;

} 

let arr = [7, 3, 5, 1, 9, 4, 2]

console.log(msort(arr)); // [1, 2, 3, 4, 5, 7, 9]

console.log(msort([6, 3, 5, 1, 9, 4, 2])); // [1, 2, 3, 4, 5, 6, 9]

