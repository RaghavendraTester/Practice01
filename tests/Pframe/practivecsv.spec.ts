import test from "@playwright/test"
import {parse} from "csv-parse/sync"
import { readFileSync } from "fs"

const data:any[]=parse(readFileSync("constants//propertie01.csv"),{columns:true})
//console.log(data);

for(let index=0;index<data.length;index++){

test(`learn to extract data from csv file:${data[index].Tcaseid}`,async ({page}) => {
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.locator(`#username`).fill(data[index].Username)
    await page.locator(`#password`).fill(data[index].Password)
    await page.locator(`.decorativeSubmit`).click()
    await page.waitForTimeout(2000)
})

}