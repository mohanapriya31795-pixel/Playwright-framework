
import {test} from "@playwright/test";
import { handledialogs } from "../DDT/pageobjectmodel/Utilities/Playwrtutility/playwrightutility";


test("handle all types of dialogs" , async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");

handledialogs(page);
await page.getByRole("button" , {name:"Simple Alert" , exact:true}).click();

handledialogs(page,"accept");
await page.getByRole("button" ,{name:"Confirmation Alert", exact:true}).click();


handledialogs(page , "dismiss")
await page.getByRole("button" ,{name:"Confirmation Alert", exact:true}).click();


handledialogs(page , "accept" , "Dnyanesh");
await page.getByRole("button", {name:"Prompt Alert",exact:true}).click()

await page.waitForTimeout(4000);
}) 

//output

// alert I am an alert box!
// confirm Press a button!
// confirm Press a button!
// prompt Please enter your name: