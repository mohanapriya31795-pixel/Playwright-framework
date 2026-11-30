import{test} from "@playwright/test"

import path from "path"

test("Fileupload",async({page})=>{

    //first approach

    await page.goto("https://testautomationpractice.blogspot.com/");

//     await page.locator('#singleFileInput').setInputFiles("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/upload files/file1.txt");

//     await page.getByRole("button",{name:"Upload Single File",exact:true}).click();
// //for converting backward slash to forward slash first select one backward slash and press ctrl+d upto 
// // selecting all backward slashes press backspace and update forward slash
//     await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/upload files/file1.txt","C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/upload files/file2.txt"])

//     await page.getByRole("button",{name:"Upload Multiple Files",exact:true}).click();


    //second approach (two underscore for dirname)
  //console.log(__dirname)//C:\Users\SathishPc\OneDrive\Desktop\Playwright_Eve_batchN\tests

//   await page.locator('#singleFileInput').setInputFiles([path.join(__dirname,"../upload files/file1.txt")]);

//   await page.getByRole("button",{name:"Upload Single File",exact:true}).click();

//   await page.locator('#multipleFilesInput').setInputFiles([path.join(__dirname,"../upload files/file1.txt"),
//     path.join(__dirname,"../upload files/file2.txt")

// ]);
//__dirname =tests and ../child to parent tests to Playwright_Eve_batchN and joining with filepath
//   await page.getByRole("button",{name:"Upload Multiple Files",exact:true}).click();

  //3rd approach

await page.locator("#singleFileInput").setInputFiles("C:/Users/SathishPc/OneDrive/Desktop/file-1.txt.txt");

await page.getByRole("button",{name:"Upload Single File",exact:true}).click();
//creating from desktop two text document by clicking New->Text (file-1.txt and file-2.txt)copying as path
await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/SathishPc/OneDrive/Desktop/file-1.txt.txt","C:/Users/SathishPc/OneDrive/Desktop/file-2.txt.txt"])

await page.getByRole("button",{name:"Upload Multiple Files",exact:true}).click();

})


// to remove the error from import path from "path"
// in terminal need to type npx tsc --init (tsconfig.json created in folder) 

// //Typescript: Restart ts server(ctrl+shift+P command palette type)

// tsconfig.json

// types:Node
// 38th line  verbatimModuleSyntax: false



