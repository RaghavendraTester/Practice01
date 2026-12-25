import test from "@playwright/test"
import dotenv from "dotenv"
//const filename=process.env.envTerminalInput
dotenv.config({path:`constants/qa.env`})
console.log(process.env.SDUsername);
test("laern to fetch data from env file",async ({page}) => {
    await page.goto(process.env.BaseURL as string)
    await page.getByRole("textbox",{name:"Username"}).fill(process.env.SDUsername as string)
     await page.getByRole("textbox",{name:"Password"}).fill(process.env.SDPassword as string)
      await page.getByRole("button",{name:"Login"}).click()
    await page.waitForTimeout(4000)
})

