function bubbleSort(arr) {
    for (let i = 0; i < arr.length - 1; i++){
        for (let j = 0; j < arr.length - 1 - i; j++){
            if (arr[j]>arr[j+1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                // console.log(arr);
                

            }
        }
    }
    console.log(arr);
    
}
let arr= [1, 3, 45, 13, 54, 15]
bubbleSort(arr)

