function capitalizeEnds(word) {
    word = word.split("")
    if(word.length >= 8){
        word[0] = word[0].toUpperCase()
        word[1]= word[1].toUpperCase()
        word[word.length-1]=word[word.length-1].toUpperCase()
        word[word.length-2]=word[word.length-2].toUpperCase()
    }
    return word.join("")
}
console.log(capitalizeEnds("javascript"))