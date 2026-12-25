import test from "@playwright/test"
import { parse } from "csv-parse/sync"
import { readFileSync } from "fs"

const data:any[]=parse(readFileSync("constants/propertie01.csv"),{columns:true})
//console.log(data);
test.describe.serial("Test to be executed in serially", async()=>{
for (let index = 0; index < data.length; index++) {
test(`learn to import data from csv file:${data[index].Tcaseid}`,async ({page}) => {
await page.goto(`https://www.saucedemo.com/`)
 await page.waitForTimeout(3000)
    await page.getByRole("textbox",{name:"Username"}).fill(data[index].Username)
    await page.waitForTimeout(2000)
    await page.getByRole("textbox",{name:"Password"}).fill(data[index].Password) 
    await page.waitForTimeout(2000)  
    await page.getByRole("button",{name:"Login"}).click()
    await page.waitForTimeout(4000)

    
})}
})