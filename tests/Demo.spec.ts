import {test} from "@playwright/test"

test.fail("annotation 1",async({page})=>{
    await page.goto("https://www.google.com/")
    //console.log("annotation 1");

});

test("annotation 2",async({page})=>{
    console.log("annotation 2");
});

test("annotation 3",async({page})=>{

    console.log("annotation 3")
});