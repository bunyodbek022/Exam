function countCharInArray(strArray, char) {
    let count = 0
    strArray.forEach(str => {
        str.split("").forEach(harf => {
            if(harf == char){
                count++;
            } 
        })
    });
    return count
}
let arr = ["hello", "string hello", "world is beautiful"]
console.log(countCharInArray(arr, "l"))