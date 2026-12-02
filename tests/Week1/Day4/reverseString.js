function reverseString(inputString){     
    console.log('Input String - ', inputString) 
    let strArray = inputString.split("")
    let revArray = []
    let index = 0
    for(let i=strArray.length-1;i>=0;i--){
        revArray[index] = strArray[i]
        index++
    }
    let reversedString = revArray.join("")
    console.log("Reverse string - ",reversedString)    
}
reverseString("Playwright")
reverseString("TestLeaf")