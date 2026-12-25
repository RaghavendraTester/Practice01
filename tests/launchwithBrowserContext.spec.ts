import test from "@playwright/test"
test("Launch browser with browser context",async ({browser}) => {
    const context=await browser.newContext()
   
    const page=await context.newPage()
    await page.goto("https://in.puma.com/in/en")
    await page.waitForTimeout(3000)
     const name=browser.browserType().name();
     console.log(name);
     

    
})