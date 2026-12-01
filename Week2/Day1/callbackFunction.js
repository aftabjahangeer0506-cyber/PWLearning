//Demonstrate call back functions.
let browser = 'Chrome'
//Function accepts function name as parameter for call back
function checkBrowserVersion(callbackFun) {
    console.log('Invoking call back function...')
    setTimeout(() => {
        callbackFun(browser)
    }, 2000);
}
//callback function
function broserCallback(argBrowser) {
    console.log(`Browser version using callback ${argBrowser}`);
}
//invoking the function with the callbackfunction name as argument
checkBrowserVersion(broserCallback)