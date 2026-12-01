// declare and initialize array
let numArray = [12, 67, 34, 76, 21, 86, 56, 82]
console.log(`The given Array - ${numArray}`)
let sumOfArrayNum = 0
//Loop through the array and add all the numbers.
for (let i = 0; i < numArray.length; i++) {
    sumOfArrayNum += numArray[i]
}
console.log(`Sum of Numbers in the array - ${sumOfArrayNum}`)