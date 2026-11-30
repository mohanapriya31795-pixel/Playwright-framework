import {test} from "@playwright/test"

import excel from "exceljs"

import path from "path"    

// test("Reading single data from excel",async()=>{

// let book= new excel.Workbook();

// await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"));

// let sheet= await book.getWorksheet("Sheet1");

// // ! --> non undefined operator

// let data = await sheet!.getRow(1).getCell(1).toString();
// let data1 = await sheet!.getRow(2).getCell(1).toString();

// console.log(data);
// console.log(data1);

// })      

//output 
// Hello
// bye
//   1 passed (3.9s)

test("reading multiple data",async()=>{

let book= new excel.Workbook();

await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx.xlsx"));

let sheet = await book.getWorksheet("Sheet2");

for(let row=1;row<= sheet!.actualRowCount;row++){

for(let col=1;col<= sheet!.actualColumnCount;col++){

let data= await sheet!.getRow(row).getCell(col).toString();
console.log(data);  

}



}


})
//output

// a1
// a2
// a3
// b1
// b2
// b3
// c1
// c2
// c3
