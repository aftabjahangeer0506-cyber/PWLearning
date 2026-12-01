let numArray = [23, 65, "Testleaf", 34.6, "Playwright", 68]
console.log(`Original Array - ${numArray}\n`)
//Push()
numArray.push('Hello', 'World')
console.log(`Array after Push() - ${numArray}\n`)
//Pop()
numArray.pop()
console.log(`Array after Pop() - ${numArray}\n`)
//Shift()
numArray.shift()
console.log(`Array after Shift() - ${numArray}\n`)
//Unshift
numArray.unshift('Unshift')
console.log(`Array after Ushift() - ${numArray}\n`)
//Includes
console.log(`Check if the array Includes('Hello') - ${numArray.includes('Hello')}\n`)
//IndexOf()
console.log(`The IndexOf('Testleaf') - ${numArray.indexOf('Testleaf')}\n`)
//Join()
console.log(`Array after Join() - ${numArray.join()}\n`)
//reverse
console.log(`Array after Reverse() - ${numArray.reverse()}\n`)
//sort()
console.log(`Array after Sort() - ${numArray.sort()}\n`)