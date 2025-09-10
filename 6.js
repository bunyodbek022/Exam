function findMajorityElement(arr){
    let set = new Set(arr)
    let map = new Map()
    for(let item of set){
        map.set(item, arr.filter(son => son == item).length)
    }
    let result = []
    let arr1= [...map.entries()].sort((a, b) => a[1] - b[1])
    arr1.forEach(item => {
      result.push(Array(item[1]).fill(item[0]))
    });
    return result.join().split(",").reverse()[0]
}

let arr = [4,1,2,1,2,3,3,3]
console.log(findMajorityElement(arr))