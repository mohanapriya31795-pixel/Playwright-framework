import {test , expect} from "@playwright/test";
import path from "path";
import { uploadsinglefile } from "../DDT/pageobjectmodel/Utilities/Playwrtutility/playwrightutility";

let singlefilepath = path.join(__dirname ,"../upload_files/file1.txt") ;


test.only("upload a single file", async({page})=>{


 await page.goto("https://testautomationpractice.blogspot.com/")

    const inputlocaotor = await page.locator("#singleFileInput");
    await uploadsinglefile(inputlocaotor ,singlefilepath);


}) 