import test from "@playwright/test";
import credentials from "../../constants/properties.json";

for (let index = 0; index < credentials.length; index++) {

test(`Learn to fetch data from json file: Testcase ${credentials[index].Testid}`, async ({ page }) => {
  // await page.setDefaultNavigationTimeout(50000)
    await page.goto(`https://www.saucedemo.com/`)
    await page.waitForTimeout(3000)
    await page.getByRole("textbox",{name:"Username"}).fill(credentials[index].Username)
    await page.waitForTimeout(2000)
    await page.getByRole("textbox",{name:"Password"}).fill(credentials[index].Password) 
    await page.waitForTimeout(2000)  
    await page.getByRole("button",{name:"Login"}).click()
    await page.waitForTimeout(4000)
})
}