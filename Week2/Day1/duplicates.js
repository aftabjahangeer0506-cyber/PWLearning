let numArray =[56,78,90,23,78,43,56]
let dupArray =[]
for(let i=0;i<numArray.length;i++){
        for(let j=i+1;j<numArray.length;j++){
        if(numArray[i]==numArray[j]){
            dupArray.push(numArray[i])
        }
    }
}
    console.log(dupArray)
