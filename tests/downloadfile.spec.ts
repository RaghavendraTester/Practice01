/// <reference types="node"/>
import test from "@playwright/test"
import path from "path"

test("downloaa a file",async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/download")
   await page.waitForTimeout(3000)
    const [download]=await Promise.all([page.waitForEvent("download"),page.locator(`//a[text()="sku1_original.png"]`).click()])
     await page.waitForTimeout(3000)
    await download.saveAs(path.join(__dirname,"../Data/luminoscreen.png"))
    await page.waitForTimeout(3000)
})
test("Learn to upload a file",async ({page}) => {
    await page.goto(`https://the-internet.herokuapp.com/upload`)
    await page.waitForTimeout(3000)
    const [uploadfile]=await Promise.all([page.waitForEvent("filechooser"),page.locator(`//input[@name="file"]`).click()])
    await page.waitForTimeout(2000)
    uploadfile.setFiles(path.join(__dirname,"../Data/luminoscreen.png"))
    await page.waitForTimeout(5000)
})