function rotateArray(arr, k) {
    return arr.slice(-k).concat(arr.slice(0, arr.length-k))
}
let arr=[1,2,3,4,5,6,7] 
let k = 3
console.log(rotateArray(arr, k))