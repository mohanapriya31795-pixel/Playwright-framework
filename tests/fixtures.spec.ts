//page fixture
// import {test} from "@playwright/test"

// test("Test name",async({page})=>{
//     await page.goto("https://www.google.com")
// })

//context fixture

// import {test} from "@playwright/test"

// test("Test name",async({context})=>{
//     const page= await context.newPage();
//     await page.goto("https://www.google.com")
//     const page2= await context.newPage();
//     await page2.goto("https://www.flipkart.com/")
// })

//browser fixture

// import {test} from "@playwright/test"

// test("Test name",async ({browser})=>{
//     const context=await browser.newContext();
//     const page=await context.newPage();
//     await page.goto("https://www.google.com");

//     const con2=await browser.newContext();
//     const page1=await con2.newPage();
//     await page1.goto("https://www.flipkart.com/");
// })

//browserName fixture

import {test} from "@playwright/test"

test("test title",async ({browserName})=>{
    console.log(browserName);
})