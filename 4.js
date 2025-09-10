function areIsomorphic(str1, str2) {
    let arr1 = str1.split("")
    let arr2 = str2.split("")
    let map = new Map()
    for(i=0; i< arr1.length; i++){
        map.set(arr1[i], arr2[i])
        if(new Set(...map.values()).length == new Set(...map.keys()).length){
            return true
        }else{
            return false
        }
    }   
}    
let str1 = "egg"
let str2 = "add"
console.log(areIsomorphic(str1, str2))