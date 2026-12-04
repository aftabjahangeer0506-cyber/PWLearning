//Testcase to login to  salesforce and create a lead.

import{chromium,expect,test} from "@playwright/test"
test('Login to Salesforce', async({page})=>{
    await page.goto(' https://login.salesforce.com')
    //locate the email textbox and enter the emailaddress
    await page.getByPlaceholder("Enter your email address...").fill("annublossom@gmail.com")
    //locate the continue button and click
    await page.getByRole("button",{name:"Continue"}).click()
    //locate the password field using attribute locators and fill in the password
    await page.locator('//input[@id="password-14"]').fill("af@751360")
    await page.getByRole('button',{name:"Log In"}).click()
    //click on app launcher toggle button
    await page.getByRole('button',{name:"App Launcher"}).click()
    //click on the view all button on the toggle menu
    await page.getByRole('button',{name:"View All Applications"}).click()
    //click on Sales on the pop up app launcher window
    await page.locator('//one-app-launcher-app-tile[@data-name="Sales"]').click()
    //click on Lead tab on the main window.
    await page.locator('//one-app-nav-bar-item-root[@data-id="Lead"]').click()
    //click on New Lead
    await page.locator("//lightning-button[@class='middleButton']").click()
    //click on the salutation drop down
    await page.getByRole('combobox',{name:"Salutation"}).click()
    //click on the drop down item "Mrs"
    const salutation ="Mrs."
    await page.locator('//lightning-base-combobox-item[@data-value="Mrs."]').click()
    //fill in the First Name, storing them in const to use to verify later using expect.
    const firstName = "Aftab"
    const lastName ="Jahangeer"
    await page.getByRole("textbox",{name:"First Name"}).fill(firstName)
    // fill in the last name
    await page.getByRole("textbox",{name:"Last Name"}).fill(lastName)
    //fill in the company name
    await page.getByRole("textbox",{name:"Company"}).fill('Testleaf')
    //click save
    await page.locator("//button[@name='SaveEdit']").click()
    //verify the lead is created using expect.
    //await page.pause()
    await expect(page.getByText(`${salutation} ${firstName} ${lastName}`,{exact:true})).toBeVisible()
    
})
