import test, { chromium, firefox, webkit } from "@playwright/test"

test("Launch a browser",async()=>{
    const browser=await firefox.launch();

    const context=await browser.newContext()
    const page=await context.newPage();
    await page.goto("https://in.puma.com/in/en")
    await page.waitForTimeout(3000)

})