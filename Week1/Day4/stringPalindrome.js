
//Function to reverse String and check if the string is Palindrome
function isStringPalindrome(inputString){     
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

    if(inputString.toLowerCase() === reversedString.toLowerCase()){
        console.log('The string ', inputString, 'is a Palindrom')
    }
    else
    {
        console.log('The string ', inputString, 'is Not a Palindrom')
    }
}

isStringPalindrome("level")
isStringPalindrome("Radar")
isStringPalindrome('TestLeaf')