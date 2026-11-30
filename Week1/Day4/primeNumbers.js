//print all prime numbers between 1-100
let isPrime = false
for(let i=2;i<=100;i++){
    let isPrime = true
    for(factor=2;factor<=i-1;factor++){         
        if(i%factor===0){
           isPrime = false
           break
        }        
    }
    if(isPrime==true)
        console.log(i)
}