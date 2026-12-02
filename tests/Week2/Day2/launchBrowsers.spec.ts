/* testcase to launch two separate browser instances 
Load Red Bus in an Edge browser instance and Flipkart in a 
Webkit browser and verify the page title and URL */
//Not using page fixtures.

import { chromium, webkit, test } from "@playwright/test"

test('launch red bus and flipkart', async () => {

    //launch browser MSEdge
    let browserEdge = await chromium.launch({ headless: false, channel: "msedge" })
    //create browser context
    let contextEdge = await browserEdge.newContext()
    //create a  new tab/page
    let pageEdge = await contextEdge.newPage()
    //navigate to URL
    await pageEdge.goto("https://www.redbus.in")
    //Extract title and URL and print to console.
    console.log(`Edge Page Title - ${await pageEdge.title()}`)
    console.log(`Edge Page URL - ${pageEdge.url()}`)
    //close the browser.
    await browserEdge.close()

    //Launch browser Webkit
    let browserWebkit = await webkit.launch({ headless: false })
    //create browser context for webkit/safar
    let contextWebkit = await browserWebkit.newContext()
    // create page for webkit
    let pageWebkit = await contextWebkit.newPage()
    // launch the website flipkart
    await pageWebkit.goto("https://www.flipkart.com")
    //extract url and title and print
    console.log(`Webkit Page Title - ${await pageWebkit.title()}`)
    console.log(`Webkit Page URL - ${pageWebkit.url()}`)
    //close the browser.
    await browserWebkit.close()

})

