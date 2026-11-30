import {test} from "@playwright/test"

test("hard_coded_test",async({page})=>{
    await page.goto("https://www.google.com");
    console.log("Google page Opened");

    await page.waitForTimeout(5000);

    console.log("wait completed");
})