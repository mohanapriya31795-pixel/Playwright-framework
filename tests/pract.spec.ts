// import {test} from "@playwright/test"

// test.only("Login Test",async({page})=>{

//     console.log("Login test executed");

// });

// test.skip("Search Test",async({page})=>{

//     console.log("Search test executed");

// });
// test.fail("Payment Test",async({page})=>{

//     console.log("Payment test executed");

// });
// test.fixme("Order History Test",async({page})=>{

//     console.log("Order history executed");

// });
// test.slow("Report Generation Test",async({page})=>{

//     console.log("Report generation executed");

// });


//without validation

import {test} from "@playwright/test"

test("demo",async({page})=>{
   await page. goto("https://demoapps.qspiders.com/user-management/login ");
   await page.locator('#username').fill("demo");
   await page.locator('#password').fill("demo123");
   await page.getByRole("button",{name:"Login"}).click();
//    let value=await page.textContent('User Management');
//    if value
const title=await page.locator('#heading-home').textContent();
if title===""
})