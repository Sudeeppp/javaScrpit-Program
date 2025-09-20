function quickSort(arr,start=0,end=arr.length-1) {
    if (start >= end) return;
    let i = start;
    let j = end;
    let pivot = arr[Math.trunc((start+end)/2)];
    while (i <= j) {
        while (arr[i] < pivot) i++;
        while (arr[j] > pivot) j--;
        if (i <= j) {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            i++;
            j--;
        }
    }
    console.log(arr);
    
    quickSort(arr, start, j);
    quickSort(arr, i, end);
    return arr;
}
// let arr = [7, 3, 5, 1, 9, 4, 2]
let arr =[8,2,9,5,1,4,7]
console.log(quickSort(arr)); // [1, 2, 3, 4, 5, 7, 9]