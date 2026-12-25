import test from "@playwright/test"
test(`WAP to interact with alert popups`,async({page})=>{

    await page.goto(`https://the-internet.herokuapp.com/javascript_alerts`)
    await page.waitForTimeout(3000)


    page.on("dialog",async(alert)=>{
       await alert.accept("My name is Raghavendra Kulkarni")
       
       //console.log(value);
       
    })
        await page.locator(`//button[text()="Click for JS Prompt"]`).click()
    await page.waitForTimeout(5000)
})