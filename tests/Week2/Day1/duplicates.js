// Finding duplicates in an array and printing them to the console.
let numArray = [56, 78, 90, 23, 78, 43, 56,78]
let dupArray = []
for (let i = 0; i < numArray.length; i++) {
    for (let j = i + 1; j < numArray.length; j++) {
        if (numArray[i] === numArray[j] && !dupArray.includes(numArray[i])) {
            dupArray.push(numArray[i])
        }
    }
}
console.log(`The original input array - ${numArray}`)
console.log(`The duplicate values from the original array- ${dupArray}`)
