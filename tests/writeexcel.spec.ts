import {test} from "@playwright/test"

import excel from "exceljs"

import path from "path"

test.skip("write single data",async()=>{

let book=new excel.Workbook();

await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"))

let sheet=await book.getWorksheet("Sheet4");

if(!sheet)
{

sheet=await book.addWorksheet("Sheet4")

}

sheet.getRow(1).getCell(1).value ="Playwrightprac E-14";

await book.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"))//for saving the changes

})

//output Sheet4 created in excel with wording Playwrightprac E-14

test("write data from application",async({page})=>{

await page.goto("https://www.amazon.com");

await page.getByPlaceholder("Search Amazon",{exact:true}).fill("shoes");

await page.locator('//div[@class="s-suggestion-container"]').first().waitFor()

let alldata= await page.locator('//div[@class="s-suggestion-container"]').allTextContents();

console.log(alldata);

let book= new excel.Workbook();

await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"));

let sheet=await book.getWorksheet("Sheet5");

if(!sheet){

    sheet=await book.addWorksheet("Sheet5");


}


// let sheet = await book.getWorksheet("Sheet6");

// if(!sheet){

//     sheet=await book.addWorksheet("Sheet6");


// }
for(let data of alldata){


    let row= alldata.indexOf(data);

    sheet.getRow(row+1).getCell(1).value=data;

    // sheet.getRow(row+1).getCell(row+1).value=data;

    await book.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"))
}

})

