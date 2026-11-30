import {test,expect} from "@playwright/test"

import path from "path"
import fs from "fs"//to read the file file system(fs)

test("handling downloaded files",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");

    await page.getByPlaceholder('Enter text here',{exact:true}).fill("my download file");

    await page.locator("#fileName").fill("newdatafile.txt");

    let [downloadfile]= await Promise.all([
        page.waitForEvent("download"),      
        page.locator('#downloadButton').click()

         

    ])
//console.log(await downloadfile.path());

await downloadfile.saveAs(path.join("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/tests/downloadfolder","newdatafile.txt"))


let downloadfolder="C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/tests/downloadfolder";

let filename=downloadfile.suggestedFilename();

await downloadfile.saveAs(path.join(downloadfolder,filename));

let filepath=path.join(downloadfolder,filename)

let data=fs.readFileSync(filepath,"utf-8")//unicode transformation format

await expect(data).toContain("my download file")




})
   
   