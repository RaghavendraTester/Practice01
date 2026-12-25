import test from "@playwright/test"
test("interact with PDP window",async ({page,context}) => {
    await page.goto("https://www.myntra.com/")
    await page.waitForTimeout(3000)

    const search=await page.getByPlaceholder("Search for products, brands and more",{exact:true})
    await page.waitForTimeout(3000)
    await search.fill("Men Dress")
    await page.waitForTimeout(3000)
    await search.press("Enter")
    await page.waitForTimeout(3000)
    const [childPage]=await Promise.all([context.waitForEvent("page"),page.locator(`//img[@title="Anouk Rustic Men Sold Kurta"]`).click()])

    //Search for products, brands and more
    //img[@title="Anouk Rustic Men Sold Kurta"]

    await page.waitForTimeout(3000)

    console.log(await childPage.title());
    await childPage.locator(`//div[text()="ADD TO BAG"]`).click()
    await page.waitForTimeout(3000)
    await page.bringToFront();
    await page.waitForTimeout(3000)
    console.log(await page.title());
    // await page.waitForTimeout(3000)
     await childPage.bringToFront()
     await page.waitForTimeout(3000)
    
    
    
    
    
})