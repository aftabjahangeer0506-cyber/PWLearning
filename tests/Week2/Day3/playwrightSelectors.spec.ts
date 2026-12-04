/* Code to demonstrate the use of different Playwright built-in locators 
to identify and interact with web elements.*/

import { chromium, test, expect } from "@playwright/test"
test('Use of Playwright locators', async ({ page }) => {
    //naviagate to the url of the parabank page
    await page.goto("https://parabank.parasoft.com/parabank/index.htm")
    //wait for the page to load by checking if the logo is visible
    await expect(page.getByAltText('Parabank')).toBeVisible()
    //Click on "Forgot login info?" using getByRole() locator
    await page.getByRole("link", { name: "Forgot login info?" }).click()
    //Click on the ParaBank logo using getByTitle() locator
    await page.getByTitle("ParaBank").click()
    //Click on "Locations" but since we have more than one identical anchor tag 
    //for location we have to use xpath locators to identify the correct tag
    await page.locator('//div[@id="headerPanel"]//a[text()="Locations"]').click()

    // for the cookie popup - not necessary (optional)
    //await page.getByRole('button', { name: 'Reject All' }).click();

    //Click on the Search icon in the navigated page using getByRole() locator
    //await page.getByRole("img",{name:"Search"}).click()
    //await page.getByRole('button', { name: 'Search' }).click();

    //await page.locator("//button[@data-toggle]//svg[contains(@class,'fill-dark300') and not(contains(@class,'hidden'))]").click()
    //Click on the Search textbox using getByPlaceholder() locator
    await page.locator("//input[@name='search']").fill('Chennai')

})