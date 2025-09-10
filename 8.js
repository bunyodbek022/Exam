function isValidEmail(email) {
    let arr = email.split("")
    if(arr[0]== "@" || arr[0] == "."){
        return false
    }
    for(let i=1; i<arr.length; i++){
        if(arr[i]=="@"){
            for(let j=i+1; j<arr.length; j++){
                if(arr[j] == "."){
                    return true
                }
            }
            return false
        }
        return false
    }
}

console.log(isValidEmail("hellolorem.ipsum"))