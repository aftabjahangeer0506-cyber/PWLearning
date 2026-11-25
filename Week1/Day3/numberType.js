//function to check if a number is >0,<0,==0
function numberType(numtype){
    if(numtype>0)
        console.log('The number ',numtype,'is greater than 0');
    else if(numtype <0)
        console.log('The number ',numtype,'is less than 0');
    else
        console.log('The number ',numtype,'is equal to 0');        
}   
let checkNumType = 0
numberType(checkNumType)