function hoursBetweenDays(day1, day2) {
    let i = 0
   objMap = new Map([[yanvar, 31], [fevral , 28], [mart , 31], [aprel , 30], [may, 31], [iyun, 30], [iyul, 31], [august, 31], [sentabr, 30], [oktabr, 31], [noyabr, 30], [dekabr, 31]])
   for(let [key, value] of objMap){
    i++;
    let key1 = day1.split("").fiter(item => (item != "-" && isNaN(item)))
    let value1 = parseInt(day1)
    obj1 = {key1, value1}
    let key2 = day1.split("").fiter(item => (item != "-" && isNaN(item)))
    let value2 = parseInt(day1)
    obj2 = {key2, value2}
    let son1 = 0
    let index1 = 0
    if(key == key1){
        son1 = obj1.key
        index1 = i
    }
    let son2 = 0
    let index2 = 0
    if(key == key2){
        son2 = obj2.key
        index1 = i
    }
   }
   
   
}
