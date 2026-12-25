import test from "@playwright/test"
test("Launch a browser using page fixture",async ({page}) => {
    await page.goto("https://in.puma.com/in/en")
    await page.waitForLoadState();
  //  await page.getByRole("text",{name:"Babu manickam"})
    await page.getByText("Selec Country",{exact:true})

    
})