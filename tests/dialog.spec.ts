import {test} from "@playwright/test"

test.only("dialogs",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");
//! event listener
// await page.getByRole("button",{name:"Simple Alert"}).click();
// await page.waitForTimeout(5000);

// await page.getByRole("button",{name:"Confirmation Alert"}).click();

// await page.waitForTimeout(5000);

// await page.getByRole("button",{name:"Prompt Alert"}).click();
// await page.waitForTimeout(5000);

//output by default its autodismissed dialogs

//! event listener

// page.once("dialog",async(dialog)=>{

//  if(dialog.type()=="alert")   {

//     await dialog.accept();
//  }
//  else if(dialog.type()=="confirm"){

//     await dialog.accept();
//     console.log(await dialog.message());
//  }
//   else if(dialog.type()=="prompt"){

//     console.log(await dialog.defaultValue());
//     await dialog.accept("Tommy");
//   }
//   await page.click('#alertBtn');
// })




//Simple Alert
    await page.getByRole("button",{name:"Simple Alert",exact:true}).click()

    page.on("dialog",async(dialog)=>{

if(dialog.type()=="alert"){

    await dialog.accept()
}
else if(dialog.type()=="confirm"){

    await dialog.accept()

    console.log(await dialog.message());
}
else if(dialog.type()=="prompt"){

    console.log(await dialog.defaultValue());
    await dialog.accept("Tommy")
}
    })

    await page.getByRole("button",{name:"Confirmation Alert",exact:true}).click()

    page.once("dialog",async(dialog)=>{

if(dialog.type()=="alert"){

    await dialog.accept()
}
else if(dialog.type()=="confirm"){
    await dialog.accept()
    console.log(await dialog.message());
}
else if(dialog.type()=="prompt"){
  console.log(await dialog.defaultValue());
  //await dialog.accept("Tommy")

}
    })
await page.getByRole("button",{name:"Prompt Alert",exact:true}).click()
    })
//output
// Press a button!
// Harry Potter
// Harry Potter

/** 
 *1-page.on -->handle all the dialogs in the test block

 * 2-page.once -->it will only handle the first occurence

*/

//Practice Code



// import { test } from "@playwright/test";

// test("dialogs", async ({ page }) => {

//     await page.goto("https://testautomationpractice.blogspot.com/");

//     // Simple Alert
//     page.once("dialog", async (dialog) => {
//         console.log("Simple Alert:", dialog.message());
//         await dialog.accept();
//     });

//     await page.getByRole("button", {
//         name: "Simple Alert",
//         exact: true
//     }).click();



//     // Confirmation Alert
//     page.once("dialog", async (dialog) => {
//         console.log("Confirmation:", dialog.message());
//         await dialog.accept();
//     });

//     await page.getByRole("button", {
//         name: "Confirmation Alert",
//         exact: true
//     }).click();


//     // Prompt Alert
//     page.once("dialog", async (dialog) => {
//         console.log("Prompt:", dialog.message());
//         console.log("Default value:", dialog.defaultValue());

//         await dialog.accept("Tommy");
//     });

//     await page.getByRole("button", {
//         name: "Prompt Alert",
//         exact: true
//     }).click();

// });
//output

// Simple Alert: I am an alert box!
// Confirmation: Press a button!
// Prompt: Please enter your name:
// Default value: Harry Potter
//   1 passed (33.0s)