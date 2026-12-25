import test from "@playwright/test"

test("Work with dropdown",async ({page}) => {

    await page.goto("https://leafground.com/select.xhtml")
    await page.locator(`//span[@class="ui-button-text"]`).click()
    await page.waitForTimeout(3000)

    const count=await page.locator(`//span[@id="j_idt87:auto-complete_panel"]/ul/li`).count()
    await page.waitForTimeout(3000)
    console.log(count);
    ////span//ul/li
    //span[@id="j_idt87:auto-complete_panel"]/ul/li
    //span[contains(@id,'auto-complete_panel')]/ul/li
    for(let index=1;index<=count;index++){
        const getInnerText=await page.locator(`//span[@id="j_idt87:auto-complete_panel"]/ul/li[${index}]`).innerText()
        console.log(getInnerText);
        
    }

     await page.waitForTimeout(3000)

   
       
})