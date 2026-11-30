import {test} from "@playwright/test"

import { readExcel, writeExcel } from "../DDT/pageobjectmodel/Utilities/excelutilities"

import { getRowvalues } from "../DDT/pageobjectmodel/Utilities/excelutilities"

import { getCellvalue } from "../DDT/pageobjectmodel/Utilities/excelutilities"

test("excel util",async()=>{


 let value=await (await readExcel("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/DDT/excelfile.xlsx.xlsx","Sheet2"))


console.log(value);

let value1= await getRowvalues("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/DDT/excelfile.xlsx.xlsx","Sheet3",3)

console.log(value1)

await writeExcel("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/DDT/excelfile.xlsx.xlsx","Sheet6",1,1,"Playwrong")


})

//output

// [ [ 'a1', 'a2', 'a3' ], [ 'b1', 'b2', 'b3' ], [ 'c1', 'c2', 'c3' ] ]
// [
//   'https://practicetestautomation.com/practice-test-login/',
//   'Stud',
//   'pass'
// ]
//Sheet 6 in Excel first Row updated with text Playwrong