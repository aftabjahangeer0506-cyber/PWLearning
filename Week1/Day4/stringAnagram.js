//Function to check the leght of the last word in a string
function wordLength(inputString){
console.log('Input String -',inputString);
inputString.trim()
let strArray = inputString.split(' ')
if(strArray.length>=0){
    let strLen = strArray.length-1
    console.log('The Last word is ', strArray[strLen], 'with a Length ',strArray[strLen].length)    
}
}
//function to check if two words are anagrams
function isAnagram(str1,str2){

    // remove trailing white spaces,conver to lower case,split to an array,sort the array and then join to form a string
    let inputStr1 = new String(str1)
    inputStr.trim()
    inputStr1.toLowerCase()
    sortedStr1 = inputStr1.split('').sort().join('')
    
    let inputStr2 = new String(str2)
    inputStr2.trim()
    inputStr2.toLowerCase()
    sortedStr2 = inputStr2.split('').sort().join('')

    //compare the sorted strings to check if its an Anagram
    if(sortedStr1 === sortedStr2)
        console.log('The strings ', str1, 'and',str2, 'are Anagrams')
    else
        console.log('The strings ', str1, 'and',str2, 'are NOT Anagrams')
}

//call function for word length
let inputStr ='Hello World'
wordLength(inputStr)
inputStr = 'Fly me to the moon'
wordLength(inputStr)

//call function to check if isAnagram
isAnagram('listen','silent')
isAnagram('hello','world')
