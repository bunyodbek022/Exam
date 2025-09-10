function findCommonElements(arr1, arr2) {
    let set = new Set(arr2)
    return arr1.filter(item => set.has(item))
}
let arr1 = [1, 2, 3]
let arr2 = [2, 3, 4]

console.log(findCommonElements(arr1, arr2))