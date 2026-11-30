import {test} from "@playwright/test"

import excel from "exceljs"

import path from "path"

test("Task ddt from application",async({page})=>{

await page.goto("https://www.amazon.com");

await page.getByPlaceholder("Search Amazon",{exact:true}).fill("kurta");

await page.locator('//div[@class="s-suggestion-container"]').first().waitFor()

let alldata= await page.locator('//div[@class="s-suggestion-container"]').allTextContents();

console.log(alldata);

let book= new excel.Workbook();

await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"));

let sheet = await book.getWorksheet("Sheet7");

if(!sheet){

    sheet=await book.addWorksheet("Sheet7");


}
for(let data of alldata){


    let row= alldata.indexOf(data)


    sheet.getRow(row+1).getCell(1).value=data;

    await book.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"))
}

})

//output

// [
//   'kurta men',
//   'kurta set for women',
//   'kurta',
//   'kurta set for men',
//   'kurta pajama for men',
//   'kurta women',
//   'kurta set',
//   'kurta for boys',
//   'kurta palazzo set for women',
//   'kurta tops for women'
// ]

//printed from array in excel in the table format

