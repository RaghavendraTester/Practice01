import test from "@playwright/test"
test(`learning frames`, async ({ page }) => {
    await page.goto(`https://leafground.com/frame.xhtml`)
    await page.waitForTimeout(3000)
    // const allFrames=page.frames()
    // await page.waitForTimeout(3000)
    // const countFrame=allFrames.length
    // await page.waitForTimeout(3000)
    // console.log(countFrame);

    // // print the title of the frame

    // for(let index=0;index<countFrame;index++){
    //     const title= await allFrames[index].title()
    //     console.log(title);

    // }
    const frame1 = page.frameLocator(`[src="page.xhtml"]`);
    await page.waitForTimeout(3000)
    const frame2=frame1.frameLocator(`[src="framebutton.xhtml"]`)
    await frame2.locator(`#Click`).click()
    await page.waitForTimeout(5000)
   

})