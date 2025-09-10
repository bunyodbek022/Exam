function addEvenIndexElements(arr) {
    let n = arr.length
    for(let i=0; i <n; i+=2){
        arr.push(arr[i])
        
    }
    return arr
}
let arr = [1,2,3,4]

console.log(addEvenIndexElements(arr))