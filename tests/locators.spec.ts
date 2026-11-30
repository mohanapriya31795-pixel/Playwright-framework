// import{test} from "@playwright/test"

// test("locators",async({page})=>{
//      await page.goto("https://practicetestautomation.com/practice-test-login/");
//      await page.locator('input#username').fill("student");

//      await page.locator('input#password').fill("Password123");
        

//     //await page.locator('button#submit').click();
//     // await page.locator('.btn').click();
//     //    await page.locator('#submit').click();
//         await page.locator('button.btn').click();
//  });


// import{test} from "@playwright/test"

// test("locators",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/login");
//    await page.locator('input#email').fill("abc@123gmail.com");
    //await page.locator('input#password').fill("Password123");
    // await page.locator('[type="submit"]').click();
    // await page.locator('button[type="submit"]').click();
    
// });

import{test} from "@playwright/test"

test("locators",async({page})=>{
     await page.goto("https://demoqa.com/automation-practice-form");
     // await page.locator('#firstName').fill("Mohana");
     // await page.locator('#lastName').fill("Rajendran");
     // await page.locator('#userEmail').fill("mohanapriya31795@gmail.com");
     // await page.locator('#userNumber').fill("7358405473");
     // await page.locator('#dateOfBirthInput').fill("02 Oct 2026");
     // //await page.locator('."subjects-auto-complete__input-container.css-19bb58m"').fill("");
     // await page.locator('[placeholder="Current Address"]').fill("18,MGR StorageEvent,Mahatma Gandhi Navigator,Taramani");
     // await page.locator('[value="Female"]').click();
     //await page.locator('[value="3"]').click();
     //await page.locator('#uploadPicture').click();
     await page.locator('.css-19bb58m').click();
});