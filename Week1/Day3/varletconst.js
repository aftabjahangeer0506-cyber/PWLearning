/*Demonstrates the scope of let and var. prints `Chrome`. 
This correctly shows that the inner `let browserVersion` only lives inside the `if` block. */
const browserVersion="Chrome"

function getBrowserVersion()
{
  if(browserVersion =='Chrome'){
    let browserVersion ='Edge'
  }
  console.log(browserVersion);
  
}
getBrowserVersion()