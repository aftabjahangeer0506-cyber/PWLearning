//Function to check if the browser is Chrome or Otherwise
function launchBrowser(browserName){
    if(browserName=='Chrome')
        console.log('The browser is Chrome');
    else
        console.log('The browser is Not Chrome')           
}
// function to output TestType
function runTests(testType){
    switch(testType){
        case 'Smoke': console.log('Test Type is Smoke Test')
            break;
        case 'Sanity': console.log('Test Type is Sanity Test');
            break;
        case 'Regression': console.log('Test Type is Regression Test');
            break;
        default: console.log('Test Type is Smoke Test')        
            break;
    }
}
let browser ='firefox'
let tType ='performance'
launchBrowser(browser)
runTests(tType)
